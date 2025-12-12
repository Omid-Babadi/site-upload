"use client"

import { useState } from "react"
import { cn } from "@/lib/utils"
import { X, ExternalLink, BookOpen, CheckCircle2 } from "lucide-react"

export interface RoadmapNode {
  id: string
  title: string
  description: string
  type: "main" | "sub" | "optional"
  level: number
  links?: { title: string; url: string }[]
  context?: string
  note?: string
  children?: string[]
}

interface RoadmapViewProps {
  nodes: RoadmapNode[]
}

function NodeModal({
  node,
  isOpen,
  onClose,
  isCompleted,
  onToggleComplete,
}: {
  node: RoadmapNode
  isOpen: boolean
  onClose: () => void
  isCompleted: boolean
  onToggleComplete: () => void
}) {
  if (!isOpen) return null

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" onClick={onClose} />
      <div className="relative bg-white border border-gray-200 rounded-2xl shadow-2xl max-w-lg w-full max-h-[85vh] overflow-hidden animate-in fade-in zoom-in-95 duration-200">
        {/* Header */}
        <div className="flex items-start justify-between p-6 border-b border-gray-200">
          <div className="flex-1">
            <div className="flex items-center gap-2 mb-2">
              <span
                className={cn(
                  "px-2 py-0.5 text-xs font-medium rounded-full",
                  node.type === "main" && "bg-black text-white",
                  node.type === "sub" && "bg-cyan-500/20 text-cyan-600",
                  node.type === "optional" && "bg-gray-100 text-gray-500",
                )}
              >
                {node.type === "main" ? "اصلی" : node.type === "sub" ? "فرعی" : "اختیاری"}
              </span>
              <span className="px-2 py-0.5 text-xs font-medium rounded-full bg-cyan-500 text-white">
                سطح {node.level}
              </span>
            </div>
            <h3 className="text-xl font-bold text-black">{node.title}</h3>
          </div>
          <button onClick={onClose} className="p-2 hover:bg-gray-100 rounded-lg transition-colors">
            <X className="w-5 h-5 text-gray-500" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 overflow-y-auto max-h-[calc(85vh-180px)] space-y-6">
          {/* Description */}
          <div>
            <h4 className="text-sm font-semibold text-black mb-2 flex items-center gap-2">
              <BookOpen className="w-4 h-4 text-cyan-500" />
              توضیحات
            </h4>
            <p className="text-sm text-gray-500 leading-relaxed text-right">{node.description}</p>
          </div>

          {/* Context - Full text about this node */}
          {node.context && (
            <div>
              <h4 className="text-sm font-semibold text-black mb-2 text-right">آنچه یاد خواهید گرفت</h4>
              <p className="text-sm text-gray-500 leading-relaxed whitespace-pre-line text-right">{node.context}</p>
            </div>
          )}

          {/* Resources/Links */}
          {node.links && node.links.length > 0 && (
            <div>
              <h4 className="text-sm font-semibold text-black mb-3 text-right">منابع</h4>
              <div className="space-y-2">
                {node.links.map((link, idx) => (
                  <a
                    key={idx}
                    href={link.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 p-3 bg-gray-100 rounded-lg hover:bg-cyan-500/10 transition-colors group justify-between"
                  >
                    <span className="text-sm text-black group-hover:text-cyan-500 transition-colors text-right">
                      {link.title}
                    </span>
                    <ExternalLink className="w-4 h-4 text-cyan-500" />
                  </a>
                ))}
              </div>
            </div>
          )}

          {/* Note */}
          {node.note && (
            <div className="p-4 bg-cyan-500/5 border border-cyan-500/20 rounded-lg">
              <h4 className="text-sm font-semibold text-cyan-600 mb-2 text-right">یادداشت</h4>
              <p className="text-sm text-gray-500 text-right">{node.note}</p>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="p-4 border-t border-gray-200 bg-gray-50">
          <button
            onClick={() => {
              onToggleComplete()
              onClose()
            }}
            className={cn(
              "w-full py-3 px-4 rounded-lg font-medium text-sm transition-all flex items-center justify-center gap-2",
              isCompleted
                ? "bg-cyan-500/20 text-cyan-600 border border-cyan-500 hover:bg-cyan-500/30"
                : "bg-black text-white hover:bg-black/90",
            )}
          >
            <CheckCircle2 className="w-4 h-4" />
            {isCompleted ? "علامت‌گذاری به عنوان ناتمام" : "علامت‌گذاری به عنوان تکمیل‌شده"}
          </button>
        </div>
      </div>
    </div>
  )
}

export function RoadmapView({ nodes }: RoadmapViewProps) {
  const [completedNodes, setCompletedNodes] = useState<Set<string>>(new Set())
  const [selectedNode, setSelectedNode] = useState<RoadmapNode | null>(null)

  const toggleNode = (id: string) => {
    setCompletedNodes((prev) => {
      const newSet = new Set(prev)
      if (newSet.has(id)) {
        newSet.delete(id)
      } else {
        newSet.add(id)
      }
      return newSet
    })
  }

  const getNodeStyle = (type: string, isCompleted: boolean) => {
    const baseStyle =
      "rounded-xl border-2 px-5 py-4 cursor-pointer transition-all duration-200 hover:shadow-lg hover:scale-[1.02]"

    if (isCompleted) {
      return cn(baseStyle, "bg-cyan-500/20 border-cyan-500 text-black")
    }

    switch (type) {
      case "main":
        return cn(baseStyle, "bg-black text-white border-black hover:bg-black/90")
      case "sub":
        return cn(baseStyle, "bg-white text-black border-gray-200 hover:border-cyan-500")
      case "optional":
        return cn(baseStyle, "bg-gray-100 text-gray-500 border-dashed border-gray-300 hover:border-cyan-500")
      default:
        return baseStyle
    }
  }

  const progress = Math.round((completedNodes.size / nodes.length) * 100)

  return (
    <div className="mb-16">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-xl font-semibold text-black">مسیر یادگیری</h2>
        <div className="flex items-center gap-3">
          <div className="text-sm text-gray-500">
            {completedNodes.size}/{nodes.length} تکمیل‌شده
          </div>
          <div className="w-32 h-2 bg-gray-200 rounded-full overflow-hidden">
            <div className="h-full bg-cyan-500 transition-all duration-300" style={{ width: `${progress}%` }} />
          </div>
        </div>
      </div>

      <div className="flex gap-4 mb-6 text-sm flex-wrap">
        <div className="flex items-center gap-2">
          <div className="w-4 h-4 bg-black rounded" />
          <span className="text-gray-500">موضوع اصلی</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-4 h-4 bg-white border border-gray-200 rounded" />
          <span className="text-gray-500">موضوع فرعی</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-4 h-4 bg-gray-100 border border-dashed border-gray-300 rounded" />
          <span className="text-gray-500">اختیاری</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-4 h-4 bg-cyan-500/20 border-2 border-cyan-500 rounded" />
          <span className="text-gray-500">تکمیل‌شده</span>
        </div>
      </div>

      <div className="relative bg-white border border-gray-200 rounded-xl p-8 overflow-x-auto">
        <div className="relative min-w-[700px]">
          {/* Center line */}
          <div className="absolute left-1/2 top-0 bottom-0 w-0.5 bg-gray-200 -translate-x-1/2" />

          {nodes.map((node, index) => {
            const isLeft = index % 2 === 0
            const isCompleted = completedNodes.has(node.id)

            return (
              <div key={node.id} className="relative">
                {/* Node row */}
                <div
                  className={cn(
                    "flex items-center gap-4 mb-4",
                    isLeft ? "justify-end pr-[calc(50%+2rem)]" : "justify-start pl-[calc(50%+2rem)]",
                  )}
                >
                  {/* Note on opposite side */}
                  {node.note && isLeft && (
                    <div className="absolute left-[calc(50%+2.5rem)] top-1/2 -translate-y-1/2 max-w-[200px]">
                      <div className="text-xs text-cyan-600 bg-cyan-500/5 border border-cyan-500/20 rounded-lg px-3 py-2 text-right">
                        {node.note}
                      </div>
                    </div>
                  )}
                  {node.note && !isLeft && (
                    <div className="absolute right-[calc(50%+2.5rem)] top-1/2 -translate-y-1/2 max-w-[200px]">
                      <div className="text-xs text-cyan-600 bg-cyan-500/5 border border-cyan-500/20 rounded-lg px-3 py-2">
                        {node.note}
                      </div>
                    </div>
                  )}

                  {/* Card */}
                  <div
                    onClick={() => setSelectedNode(node)}
                    className={cn(getNodeStyle(node.type, isCompleted), "w-[280px] relative")}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-medium text-sm text-right">{node.title}</span>
                      <span
                        className={cn(
                          "text-xs px-2 py-0.5 rounded-full shrink-0",
                          isCompleted ? "bg-cyan-500 text-white" : "bg-white/20 text-current",
                        )}
                      >
                        سطح {node.level}
                      </span>
                    </div>
                    {isCompleted && (
                      <CheckCircle2 className="absolute -top-2 -right-2 w-5 h-5 text-cyan-500 fill-white" />
                    )}
                  </div>

                  {/* Horizontal connector line */}
                  <div className={cn("absolute top-1/2 h-0.5 bg-cyan-500 w-8", isLeft ? "right-1/2" : "left-1/2")} />

                  {/* Dot on center line */}
                  <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-3 h-3 rounded-full bg-cyan-500 border-2 border-white" />
                </div>

                {/* Vertical arrow to next node */}
                {index < nodes.length - 1 && (
                  <div className="absolute left-1/2 -translate-x-1/2 top-full -mt-2">
                    <svg width="12" height="20" className="text-cyan-500">
                      <line x1="6" y1="0" x2="6" y2="14" stroke="currentColor" strokeWidth="2" />
                      <polygon points="6,20 0,12 12,12" fill="currentColor" />
                    </svg>
                  </div>
                )}
              </div>
            )
          })}
        </div>
      </div>

      <p className="text-sm text-gray-500 mt-4 text-center">برای مشاهده جزئیات و منابع روی هر موضوع کلیک کنید</p>

      {/* Modal */}
      {selectedNode && (
        <NodeModal
          node={selectedNode}
          isOpen={!!selectedNode}
          onClose={() => setSelectedNode(null)}
          isCompleted={completedNodes.has(selectedNode.id)}
          onToggleComplete={() => toggleNode(selectedNode.id)}
        />
      )}
    </div>
  )
}