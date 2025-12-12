"use client"

import { memo } from "react"
import {
  Handle,
  Position,
  type Node,
  type NodeProps,
} from "@xyflow/react"
import { Card } from "@/components/ui/card"

export interface CyberpunkLogoNodeData extends Record<string, unknown> {
  companyName?: string
  status?: "active" | "idle"
}

export type CyberpunkLogoNodeType = Node<CyberpunkLogoNodeData, "cyberpunkLogo">

function CyberpunkLogoNode({ data, selected }: NodeProps<CyberpunkLogoNodeType>) {
  const companyName = data?.companyName ?? "TECH CORP"
  const status = data?.status ?? "active"

  const asciiLogo = `
 █████╗ ██████╗ 
██╔══██╗██╔══██╗
███████║██║  ██║
██╔══██║██║  ██║
██║  ██║██████╔╝
╚═╝  ╚═╝╚═════╝ 
  `.trim()

  return (
    <Card
      className={`min-w-[180px] max-w-[240px] border-2 bg-gradient-to-br from-purple-900/80 to-pink-900/80 transition-all ${
        selected ? "border-cyan-400 shadow-lg shadow-cyan-500/30" : "border-purple-500/50"
      }`}
      style={{
        boxShadow: "0 0 30px rgba(192, 132, 252, 0.4), inset 0 1px 0 rgba(255, 255, 255, 0.2)",
      }}
    >
      {/* Glowing Header */}
      <div className="relative px-3 py-2 bg-gradient-to-r from-purple-600 to-pink-600 border-b border-cyan-400/30 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent animate-pulse-slow"></div>
        <h3 className="text-xs font-bold text-white text-center relative z-10 tracking-widest">
          {companyName}
        </h3>
      </div>

      {/* ASCII Art Container */}
      <div className="p-3 bg-black/40 relative">
        {/* Grid Background */}
        <div 
          className="absolute inset-0 opacity-10"
          style={{
            backgroundImage: `
              linear-gradient(90deg, #00ffff 1px, transparent 1px),
              linear-gradient(0deg, #00ffff 1px, transparent 1px)
            `,
            backgroundSize: "20px 20px",
          }}
        />
        
        {/* ASCII Logo */}
        <pre className="text-[8px] leading-3 font-mono text-cyan-300 text-center relative z-10 whitespace-pre">
          {asciiLogo}
        </pre>
        
        {/* Animated Border */}
        <div className="absolute inset-0 border border-cyan-400/30 animate-pulse"></div>
        
        {/* Scanning Line */}
        <div 
          className="absolute left-0 right-0 h-0.5 bg-gradient-to-r from-transparent via-cyan-400 to-transparent animate-scan-vertical"
          style={{ animation: 'scanVertical 3s linear infinite' }}
        />
      </div>

      {/* Status Bar */}
      <div className="flex items-center justify-between px-3 py-1 bg-black/60 border-t border-purple-500/30">
        <div className="flex items-center gap-1">
          <div className={`w-1.5 h-1.5 rounded-full ${
            status === "active" 
              ? "bg-green-400 animate-pulse" 
              : "bg-gray-400"
          }`}></div>
          <span className="text-[10px] font-mono text-cyan-300">
            {status === "active" ? "ONLINE" : "STANDBY"}
          </span>
        </div>
        <div className="text-[8px] text-pink-400 font-mono tracking-wider">
          v2.0.1
        </div>
      </div>

      {/* Cyberpunk Glow Effects */}
      <div className="absolute inset-0 rounded-lg pointer-events-none overflow-hidden">
        <div className="absolute -inset-1 bg-gradient-to-r from-cyan-400 to-purple-400 opacity-20 blur-sm animate-rotate"></div>
      </div>

      {/* Handles */}
      <Handle 
        type="source" 
        position={Position.Right} 
        id="beginner" 
        className="!bg-cyan-400 !border-2 !border-white !w-3 !h-3 top-4" 
      />
      <Handle 
        type="source" 
        position={Position.Right} 
        id="advanced" 
        className="!bg-pink-400 !border-2 !border-white !w-3 !h-3 bottom-4" 
      />
    </Card>
  )
}

export default memo(CyberpunkLogoNode)