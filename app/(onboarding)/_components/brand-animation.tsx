"use client"

import { useEffect, useState, useRef } from "react"
import { motion, useAnimation } from "framer-motion"

interface BrandAnimationProps {
  onComplete: () => void
}

export function BrandAnimation({ onComplete }: BrandAnimationProps) {
  const [particles, setParticles] = useState<
    Array<{ id: number; delay: number; duration: number; x: number; y: number; size: number }>
  >([])
  const [visibleChars, setVisibleChars] = useState(0)
  const [isDisappearing, setIsDisappearing] = useState(false)
  const [disappearIndex, setDisappearIndex] = useState(0)
  const [animationComplete, setAnimationComplete] = useState(false)
  const audioRef = useRef<HTMLAudioElement | null>(null)

  const fullText = "Dezera Academy"
  const logoControls = useAnimation()

  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.play().catch((e) => console.log("[v0] Audio play failed:", e))
    }

    const particleArray = Array.from({ length: 50 }, (_, i) => ({
      id: i,
      delay: Math.random() * 2.5,
      duration: 2.5 + Math.random() * 3,
      x: Math.random() * 100,
      y: Math.random() * 100,
      size: Math.random() * 2 + 1,
    }))
    setParticles(particleArray)

    const typewriterInterval = setInterval(() => {
      setVisibleChars((prev) => {
        if (prev < fullText.length) {
          return prev + 1
        } else {
          clearInterval(typewriterInterval)
          setTimeout(() => {
            setIsDisappearing(true)
          }, 1500)
          return prev
        }
      })
    }, 100)

    return () => clearInterval(typewriterInterval)
  }, [])

  useEffect(() => {
    if (isDisappearing) {
      const disappearInterval = setInterval(() => {
        setDisappearIndex((prev) => {
          if (prev < fullText.length) {
            return prev + 1
          } else {
            clearInterval(disappearInterval)
            setTimeout(() => {
              setAnimationComplete(true)
            }, 500)
            return prev
          }
        })
      }, 80)

      return () => clearInterval(disappearInterval)
    }
  }, [isDisappearing])

  useEffect(() => {
    if (animationComplete && onComplete) {
      onComplete()
    }
  }, [animationComplete, onComplete])

  useEffect(() => {
    const fallbackTimeout = setTimeout(() => {
      if (!animationComplete) {
        console.log("Fallback: Animation timeout reached")
        onComplete()
      }
    }, 8000)

    return () => clearTimeout(fallbackTimeout)
  }, [animationComplete, onComplete])

  return (
    <div className="fixed inset-0 bg-gradient-to-br from-white via-gray-50 to-white flex items-center justify-center overflow-hidden" lang='en' dir='ltr'>
      <audio ref={audioRef} src="/placeholder.mp3" preload="auto" />

      {/* Softer particles with reduced motion */}
      <div className="absolute inset-0">
        {particles.map((particle) => (
          <motion.div
            key={particle.id}
            className="absolute rounded-full"
            initial={{ opacity: 0, scale: 0 }}
            animate={{
              opacity: [0, 0.6, 0],
              scale: [0, 1, 0],
              x: [0, (Math.random() - 0.5) * 100], // Reduced movement range
              y: [0, (Math.random() - 0.5) * 100],
            }}
            transition={{
              duration: particle.duration,
              delay: particle.delay,
              repeat: animationComplete ? 0 : Number.POSITIVE_INFINITY,
              ease: "easeInOut",
            }}
            style={{
              left: `${particle.x}%`,
              top: `${particle.y}%`,
              width: `${particle.size}px`,
              height: `${particle.size}px`,
              background: `radial-gradient(circle, ${
                particle.id % 3 === 0 ? "rgba(6, 182, 212, 0.7)" : "rgba(0, 0, 0, 0.2)"
              }, transparent)`,
              boxShadow:
                particle.id % 3 === 0
                  ? "0 0 10px rgba(6, 182, 212, 0.4)" // Reduced shadow
                  : "0 0 5px rgba(0, 0, 0, 0.1)",
            }}
          />
        ))}
      </div>

      {/* Background circles - reduced from 5 to 4 with softer effects */}
      <div className="absolute inset-0 flex items-center justify-center" style={{ perspective: "1000px" }}>
        {[...Array(4)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute rounded-full border"
            initial={{ scale: 0, opacity: 0 }}
            animate={{
              scale: [0.6, 1.2, 0.6],
              opacity: [0, 0.4, 0],
              rotateZ: i % 2 === 0 ? 180 : -180, // Simplified rotation
            }}
            transition={{
              duration: 6 + i,
              delay: i * 0.3,
              repeat: animationComplete ? 0 : Number.POSITIVE_INFINITY,
              ease: "easeInOut",
            }}
            style={{
              width: `${180 + i * 40}px`,
              height: `${180 + i * 40}px`,
              borderColor: i % 2 === 0 ? "rgba(6, 182, 212, 0.2)" : "rgba(0, 0, 0, 0.1)",
              boxShadow: "none", // Removed inner shadow
            }}
          />
        ))}
      </div>

      {/* Soft glow - reduced intensity */}
      <motion.div
        className="absolute inset-0 flex items-center justify-center"
        animate={{
          opacity: [0.15, 0.3, 0.15],
        }}
        transition={{
          duration: 4,
          repeat: animationComplete ? 0 : Number.POSITIVE_INFINITY,
          ease: "easeInOut",
        }}
      >
        <div
          className="w-96 h-96 rounded-full"
          style={{
            background: "radial-gradient(circle, rgba(6, 182, 212, 0.1), transparent 70%)",
            filter: "blur(40px)", // Reduced blur
          }}
        />
      </motion.div>

      {/* Text animation - kept mostly original but softer */}
      <div className="relative z-10 text-center" style={{ perspective: "1000px" }}>
        <h1 className="text-7xl font-bold tracking-wider">
          {fullText.split("").map((letter, i) => {
            const isVisible = i < visibleChars
            const isDisappeared = i < disappearIndex
            const isDezera = i < 6

            return (
              <motion.span
                key={i}
                className="inline-block"
                initial={{ opacity: 0, x: 10 }} // Reduced initial movement
                animate={{
                  opacity: isDisappeared ? 0 : isVisible ? 1 : 0,
                  x: isDisappeared ? -30 : isVisible ? 0 : 10, // Reduced movement
                  filter: isDisappearing && !isDisappeared ? `blur(${Math.max(0, (disappearIndex - i))}px)` : "blur(0px)",
                }}
                transition={{
                  duration: 0.25, // Faster transition
                  ease: "easeOut",
                }}
                style={{
                  color: isDezera ? "#000000" : "#06b6d4",
                  textShadow: isDezera
                    ? "0 0 20px rgba(0, 0, 0, 0.1)"
                    : "0 0 20px rgba(6, 182, 212, 0.3)", // Reduced glow
                }}
              >
                {letter === " " ? "\u00A0" : letter}
              </motion.span>
            )
          })}
        </h1>
      </div>

      {/* Softer border animations */}
      <motion.div
        className="absolute bottom-0 left-0 right-0 h-0.5 overflow-hidden"
        initial={{ opacity: 0 }}
        animate={{ opacity: animationComplete ? 0 : 0.5 }} // Reduced opacity
        transition={{ delay: 2 }}
      >
        <motion.div
          className="h-full bg-gradient-to-r from-transparent via-cyan-400 to-transparent"
          animate={{
            x: ["-100%", "200%"],
          }}
          transition={{
            duration: 4, // Slower
            repeat: animationComplete ? 0 : Number.POSITIVE_INFINITY,
            ease: "easeInOut",
          }}
          style={{
            boxShadow: "0 0 10px rgba(6, 182, 212, 0.5)", // Reduced shadow
          }}
        />
      </motion.div>

      <motion.div
        className="absolute top-0 left-0 right-0 h-0.5 overflow-hidden"
        initial={{ opacity: 0 }}
        animate={{ opacity: animationComplete ? 0 : 0.5 }}
        transition={{ delay: 2 }}
      >
        <motion.div
          className="h-full bg-gradient-to-r from-transparent via-cyan-400 to-transparent"
          animate={{
            x: ["200%", "-100%"],
          }}
          transition={{
            duration: 4,
            repeat: animationComplete ? 0 : Number.POSITIVE_INFINITY,
            ease: "easeInOut",
          }}
          style={{
            boxShadow: "0 0 10px rgba(6, 182, 212, 0.5)",
          }}
        />
      </motion.div>
    </div>
  )
}