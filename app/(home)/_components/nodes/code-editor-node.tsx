"use client"

import { memo } from "react"
import { Handle, Position, type NodeProps, type Node } from "@xyflow/react"
import { Code, Play, Copy, Check } from "lucide-react"
import { Card } from "@/components/ui/card"
import { getStatusColor } from "@/lib/node-utils"

export type CodeEditorNodeData = {
  language?: string
  theme?: string
  codeSnippets?: string[]
  status?: "idle" | "running" | "completed" | "error"
  isRunning?: boolean
  output?: any
}

function CodeEditorNode({ data = {}, selected = false }: NodeProps<Node<CodeEditorNodeData>>) {
  const {
    language = "python",
    theme = "dark",
    codeSnippets = [],
    status = "idle",
    isRunning = false,
    output,
  } = data

  const pythonExamples = [
    `print("سلام دنیا!")\nname = "علی"\nprint(f"سلام {name}")`,
    `x = 5\ny = 3\nresult = x + y\nprint(result)`,
    `for i in range(3):\n    print("تکرار شماره", i)`
  ]

  const snippets = codeSnippets.length > 0 ? codeSnippets : pythonExamples

  return (
    <Card
      className={`min-w-[200px] max-w-[280px] border-2 bg-gradient-to-br from-gray-900 to-gray-800 transition-all ${getStatusColor(
        status,
        selected
      )}`}
      style={{
        boxShadow: "0 4px 20px rgba(34, 197, 94, 0.3)",
        fontFamily: "'Fira Code', monospace",
      }}
    >
      {/* Header */}
      <div className="flex items-center gap-2 border-b border-green-500/30 px-3 py-2 bg-gray-800/50">
        <div className="flex h-6 w-6 items-center justify-center rounded-md bg-green-600">
          <Code className="h-3 w-3 text-white" />
        </div>
        <div className="flex-1">
          <h3 className="text-xs font-semibold text-green-400">کد</h3>
          <p className="text-[10px] text-green-300/80">{language}</p>
        </div>
      </div>

      {/* Code Editor Body */}
      <div className="space-y-2 p-3 bg-gray-900/50">
        {snippets.slice(0, 2).map((code, index) => (
          <div key={index} className="relative">
            <div className="flex items-center justify-between mb-1">
              <span className="text-[10px] text-green-500/70 font-mono">ex{index + 1}</span>
            </div>
            <div className="bg-black/60 rounded p-2 border border-green-500/20">
              <pre className="text-[10px] text-green-300/90 leading-relaxed font-mono whitespace-pre-wrap" 
                   style={{ direction: 'ltr', textAlign: 'left' }}>
                {code}
              </pre>
            </div>
          </div>
        ))}
      </div>

      {/* Status Bar */}
      <div className="flex items-center justify-between px-3 py-1 bg-gray-800/70 border-t border-green-500/20">
        <div className="flex items-center gap-1">
          {isRunning ? (
            <div className="flex items-center gap-1 text-[10px] text-yellow-400">
              <div className="h-1.5 w-1.5 animate-pulse rounded-full bg-yellow-400" />
              running
            </div>
          ) : (
            <div className="flex items-center gap-1 text-[10px] text-green-400">
              <Check className="h-2.5 w-2.5" />
              ready
            </div>
          )}
        </div>
      </div>

      {/* Handles */}
      <Handle type="target" position={Position.Left} id="input" className="!bg-green-500 border-2 border-white w-2 h-2" />
      <Handle type="source" position={Position.Right} id="output" className="!bg-green-500 border-2 border-white w-2 h-2" />
    </Card>
  )
}

export default memo(CodeEditorNode)