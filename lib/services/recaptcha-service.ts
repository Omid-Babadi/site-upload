import { RateLimiterMemory } from "rate-limiter-flexible";

// Rate limiter for IP blocking
const rateLimiter = new RateLimiterMemory({
  points: 5, // 5 attempts
  duration: 300, // Per 5 minutes
});

interface RecaptchaResult {
  success: boolean;
  score: number;
  action: string;
  timestamp: string;
  hostname?: string;
}

interface VerificationResponse {
  allow: boolean;
  action: "block" | "challenge" | "throttle" | "allow";
  score?: number;
  reason?: string;
}

export class RecaptchaService {
  // Track suspicious IPs
  private static suspiciousIPs = new Map<string, { count: number; lastAttempt: Date }>();
  
  // Block IPs for 1 hour if multiple low scores
  private static blockedIPs = new Map<string, Date>();
  
  // Verify reCAPTCHA token with aggressive rules
  static async verifyToken(
    token: string, 
    clientIP: string,
    action: string = "login"
  ): Promise<VerificationResponse> {
    
    // Check if IP is blocked
    const blockedUntil = this.blockedIPs.get(clientIP);
    if (blockedUntil && blockedUntil > new Date()) {
      return {
        allow: false,
        action: "block",
        reason: "IP temporarily blocked due to suspicious activity"
      };
    }
    
    try {
      // Verify with Google
      const response = await fetch(
        "https://www.google.com/recaptcha/api/siteverify",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/x-www-form-urlencoded",
          },
          body: new URLSearchParams({
            secret: process.env.RECAPTCHA_SECRET_KEY!,
            response: token,
            remoteip: clientIP,
          }),
        }
      );

      const data: RecaptchaResult = await response.json();

      console.log(`[reCAPTCHA] IP: ${clientIP}, Score: ${data.score}, Action: ${action}`);

      // AGGRESSIVE BOT DETECTION RULES
      
      // RULE 1: Definitely a bot (score < 0.2) - BLOCK IMMEDIATELY
      if (data.score < 0.2) {
        this.blockIP(clientIP, 24 * 60 * 60 * 1000); // Block for 24 hours
        return {
          allow: false,
          action: "block",
          score: data.score,
          reason: "Bot detected (score < 0.2)"
        };
      }
      
      // RULE 2: Highly suspicious (score 0.2 - 0.3) - Block for 1 hour
      if (data.score < 0.3) {
        this.addSuspiciousIP(clientIP);
        const suspiciousCount = this.suspiciousIPs.get(clientIP)?.count || 0;
        
        if (suspiciousCount >= 2) {
          this.blockIP(clientIP, 60 * 60 * 1000); // Block for 1 hour
          return {
            allow: false,
            action: "block",
            score: data.score,
            reason: "Multiple suspicious attempts"
          };
        }
        
        return {
          allow: false,
          action: "challenge",
          score: data.score,
          reason: "Suspicious activity detected"
        };
      }
      
      // RULE 3: Suspicious (score 0.3 - 0.5) - Require additional challenge
      if (data.score < 0.5) {
        this.addSuspiciousIP(clientIP);
        
        // Apply rate limiting
        try {
          await rateLimiter.consume(clientIP);
        } catch (rlRejected) {
          return {
            allow: false,
            action: "throttle",
            score: data.score,
            reason: "Rate limit exceeded for suspicious IP"
          };
        }
        
        return {
          allow: true, // Allow but log
          action: "challenge",
          score: data.score,
          reason: "Additional verification recommended"
        };
      }
      
      // RULE 4: Probably human (score 0.5 - 0.7) - Allow but monitor
      if (data.score < 0.7) {
        return {
          allow: true,
          action: "allow",
          score: data.score,
          reason: "Moderate trust score"
        };
      }
      
      // RULE 5: Definitely human (score >= 0.7) - Full access
      return {
        allow: true,
        action: "allow",
        score: data.score,
        reason: "High trust score"
      };
      
    } catch (error) {
      console.error("[reCAPTCHA] Verification error:", error);
      return {
        allow: false,
        action: "block",
        reason: "Verification failed"
      };
    }
  }
  
  // Add IP to suspicious list
  private static addSuspiciousIP(ip: string) {
    const current = this.suspiciousIPs.get(ip) || { count: 0, lastAttempt: new Date() };
    current.count += 1;
    current.lastAttempt = new Date();
    this.suspiciousIPs.set(ip, current);
    
    // Clean up old entries (older than 1 hour)
    setTimeout(() => {
      const entry = this.suspiciousIPs.get(ip);
      if (entry && new Date().getTime() - entry.lastAttempt.getTime() > 60 * 60 * 1000) {
        this.suspiciousIPs.delete(ip);
      }
    }, 60 * 60 * 1000);
  }
  
  // Block IP for specified duration
  private static blockIP(ip: string, durationMs: number) {
    const unblockTime = new Date(Date.now() + durationMs);
    this.blockedIPs.set(ip, unblockTime);
    console.log(`[reCAPTCHA] Blocked IP ${ip} until ${unblockTime.toISOString()}`);
    
    // Auto-unblock after duration
    setTimeout(() => {
      this.blockedIPs.delete(ip);
      console.log(`[reCAPTCHA] Unblocked IP ${ip}`);
    }, durationMs);
  }
  
  // Get blocked IPs (for admin panel)
  static getBlockedIPs() {
    return Array.from(this.blockedIPs.entries()).map(([ip, until]) => ({
      ip,
      blockedUntil: until,
      timeLeft: Math.max(0, until.getTime() - Date.now())
    }));
  }
  
  // Get suspicious IPs (for admin panel)
  static getSuspiciousIPs() {
    return Array.from(this.suspiciousIPs.entries()).map(([ip, data]) => ({
      ip,
      attemptCount: data.count,
      lastAttempt: data.lastAttempt
    }));
  }
}