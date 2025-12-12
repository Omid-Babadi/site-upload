"use client"

import { memo } from "react"
import { Handle, Position, type NodeProps, type Node } from "@xyflow/react"
import { Terminal, Play, Square } from "lucide-react"
import { Card } from "@/components/ui/card"
import { getStatusColor } from "@/lib/node-utils"

export type TerminalNodeData = {
  status?: "idle" | "processing" | "completed" | "error"
  output?: string[]
  command?: string
}

function TerminalNode({ data = {}, selected = false }: NodeProps<Node<TerminalNodeData>>) {
  const {
    status = "idle",
    output = [],
    command = "python main.py",
  } = data

  const defaultOutput = [
    ">>> python main.py",
    "🚀 در حال پردازش...",
    "📦 وارد کردن کتابخانه ها",
    "✅ اجرای کد موفقیت آمیز بود",
    "🎉 پردازش کامل شد"
  ]

  const displayOutput = output.length > 0 ? output : defaultOutput

  return (
    <Card
    className={`min-w-[240px] max-w-[320px] border-2 bg-gradient-to-br from-gray-900 to-black transition-all ${getStatusColor(
        status === "processing" ? "running" : status,
        selected
      )}`}
      style={{
        boxShadow: "0 4px 30px rgba(34, 197, 94, 0.25)",
        fontFamily: "'Fira Code', monospace",
      }}
    >
      {/* Header */}
      <div className="flex items-center gap-3 border-b border-green-500/30 px-4 py-3 bg-gray-800/50">
        <div className="flex h-8 w-8 items-center justify-center rounded-md bg-green-600">
          <Terminal className="h-4 w-4 text-white" />
        </div>
        <div className="flex-1">
          <h3 className="text-sm font-semibold text-green-400">ترمینال</h3>
          <p className="text-xs text-green-300/80">Python Output</p>
        </div>
        <div className="flex gap-1">
          {status === "processing" ? (
            <div className="p-1 bg-yellow-600/20 rounded">
              <Square className="h-3 w-3 text-yellow-400" />
            </div>
          ) : (
            <div className="p-1 bg-green-600/20 rounded">
              <Play className="h-3 w-3 text-green-400" />
            </div>
          )}
        </div>
      </div>

      {/* Terminal Body */}
      <div className="p-3 bg-black/60 space-y-1">
        {/* Command Line */}
        <div className="flex items-center gap-2 text-xs font-mono">
          <span className="text-green-400">$</span>
          <span className="text-gray-300">{command}</span>
        </div>

        {/* Output Lines */}
        <div className="space-y-1 mt-2 max-h-48 overflow-y-auto">
          {displayOutput.map((line, index) => (
            <div 
              key={index} 
              className={`text-xs font-mono leading-relaxed ${
                line.includes(">>>") ? "text-green-400" :
                line.includes("🚀") || line.includes("📦") ? "text-blue-400" :
                line.includes("✅") || line.includes("🎉") ? "text-green-400" :
                line.includes("❌") || line.includes("💥") ? "text-red-400" :
                "text-gray-300"
              }`}
            >
              {line}
            </div>
          ))}
        </div>

        {/* Blinking Cursor */}
        {status === "processing" && (
          <div className="flex items-center gap-2 text-xs font-mono mt-2">
            <span className="text-green-400">_</span>
            <div className="h-3 w-2 bg-green-400 animate-pulse"></div>
          </div>
        )}
      </div>

      {/* Status Bar */}
      <div className="flex items-center justify-between px-3 py-2 bg-gray-800/70 border-t border-green-500/20">
        <div className="flex items-center gap-2">
          {status === "processing" ? (
            <div className="flex items-center gap-1 text-xs text-yellow-400">
              <div className="h-2 w-2 animate-pulse rounded-full bg-yellow-400" />
              در حال اجرا...
            </div>
          ) : status === "completed" ? (
            <div className="flex items-center gap-1 text-xs text-green-400">
              <div className="h-2 w-2 rounded-full bg-green-400" />
              کامل شد
            </div>
          ) : (
            <div className="flex items-center gap-1 text-xs text-gray-400">
              <div className="h-2 w-2 rounded-full bg-gray-400" />
              آماده
            </div>
          )}
        </div>
        <div className="text-xs text-green-300/70 font-mono">
          {displayOutput.length} خط
        </div>
      </div>

      {/* Handles */}
      <Handle type="target" position={Position.Left} id="input" className="!bg-green-500 border-2 border-white" />
    </Card>
  )
}

export default memo(TerminalNode)