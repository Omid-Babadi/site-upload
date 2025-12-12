"use client"

import type React from "react"

import { useState } from "react"
import { GripVertical } from "lucide-react"
import { CodeEditorPanel } from "./code-editor-panel"
import { ImagePanel } from "./image-panel"

export function SplitView() {
  const [splitPosition, setSplitPosition] = useState(50)
  const [isDragging, setIsDragging] = useState(false)

  const handleMouseDown = () => {
    setIsDragging(true)
  }

  const handleMouseUp = () => {
    setIsDragging(false)
  }

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!isDragging) return
    const container = e.currentTarget
    const rect = container.getBoundingClientRect()
    const x = e.clientX - rect.left
    const percentage = (x / rect.width) * 100
    setSplitPosition(Math.min(Math.max(percentage, 20), 80))
  }

  return (
    <div
      className="flex w-full h-[700px] gap-0 relative select-none"
      onMouseMove={handleMouseMove}
      onMouseUp={handleMouseUp}
      onMouseLeave={handleMouseUp}
    >

      <div
        className={`w-1 bg-[#313244] hover:bg-[#89b4fa]/50 cursor-col-resize flex items-center justify-center transition-colors relative group ${
          isDragging ? "bg-[#89b4fa]" : ""
        }`}
        onMouseDown={handleMouseDown}
      >
        <div className={`absolute inset-y-0 -inset-x-2 ${isDragging ? "cursor-col-resize" : ""}`} />
        <div
          className={`p-1 rounded-md bg-[#313244] border border-[#45475a] opacity-0 group-hover:opacity-100 transition-opacity ${
            isDragging ? "opacity-100 bg-[#89b4fa]" : ""
          }`}
        >
          <GripVertical className={`w-3 h-3 ${isDragging ? "text-[#1e1e2e]" : "text-[#6c7086]"}`} />
        </div>
      </div>

      {/* Right Panel - Code Editor */}
      <div className="h-full overflow-hidden transition-all duration-75" style={{ width: `${100 - splitPosition}%` }}>
        <CodeEditorPanel />
      </div>
    </div>
  )
}
