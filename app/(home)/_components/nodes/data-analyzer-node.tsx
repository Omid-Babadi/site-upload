"use client"

import { memo } from "react"
import {
  Handle,
  Position,
  type Node,
  type NodeProps,
} from "@xyflow/react"
import { BarChart3, Cpu, Database } from "lucide-react"
import { Card } from "@/components/ui/card"
import { getStatusColor } from "@/lib/node-utils"

export interface DataAnalyzerNodeData extends Record<string, unknown> {
  title: string
  status?: "idle" | "running" | "completed" | "error"
  analysisType?: string
  progress?: number
}

export type DataAnalyzerNodeType = Node<DataAnalyzerNodeData, "dataAnalyzer">

function DataAnalyzerNode({ data, selected }: NodeProps<DataAnalyzerNodeType>) {
  const title = data?.title ?? "Data Analysis"
  const status = data?.status ?? "running"
  const analysisType = data?.analysisType ?? "Statistical Analysis"
  const progress = data?.progress ?? 65

  return (
    <Card
      className={`min-w-[220px] max-w-[320px] border-2 bg-gradient-to-br from-gray-900 to-gray-800 transition-all ${getStatusColor(
        status,
        selected,
      )}`}
      style={{
        boxShadow: "0 4px 30px rgba(59, 130, 246, 0.3)", // Blue shadow
      }}
    >


      {/* Analysis Content */}
      <div className="p-4 space-y-3 bg-gray-900/30">
        <div className="text-center">
          <p className="text-xs text-gray-300 mb-2">{title}</p>
          
          {/* Animated Progress Bar */}
          <div className="w-full bg-gray-700 rounded-full h-2 mb-3">
            <div 
              className="bg-gradient-to-r from-blue-500 to-cyan-400 h-2 rounded-full animate-pulse"
              style={{ width: `${progress}%` }}
            ></div>
          </div>

          {/* Animated Data Points */}
          <div className="flex justify-between text-[10px] text-gray-400 mb-3">
            <span>📊 جمع آوری داده</span>
            <span>🔍 پردازش</span>
            <span>📈 تحلیل</span>
          </div>

          {/* Live Data Visualization Animation */}
          <div className="relative h-16 bg-gray-800/50 rounded-lg border border-blue-500/20 p-2">
            {/* Moving data points */}
            <div className="absolute bottom-2 left-2 w-1 h-3 bg-green-400 rounded animate-bounce" style={{ animationDelay: '0s' }}></div>
            <div className="absolute bottom-4 left-6 w-1 h-5 bg-blue-400 rounded animate-bounce" style={{ animationDelay: '0.1s' }}></div>
            <div className="absolute bottom-3 left-10 w-1 h-4 bg-cyan-400 rounded animate-bounce" style={{ animationDelay: '0.2s' }}></div>
            <div className="absolute bottom-5 left-14 w-1 h-6 bg-yellow-400 rounded animate-bounce" style={{ animationDelay: '0.3s' }}></div>
            <div className="absolute bottom-2 left-18 w-1 h-3 bg-green-400 rounded animate-bounce" style={{ animationDelay: '0.4s' }}></div>
            <div className="absolute bottom-4 left-22 w-1 h-5 bg-blue-400 rounded animate-bounce" style={{ animationDelay: '0.5s' }}></div>
            
            {/* Scanning line */}
            <div className="absolute top-0 left-0 w-full h-0.5 bg-blue-400/50 animate-scan" 
                 style={{ animation: 'scan 2s linear infinite' }}></div>
            
            {/* Floating icons */}
            <Database className="absolute top-1 right-2 h-3 w-3 text-blue-400 animate-float" />
            <Cpu className="absolute bottom-1 right-2 h-3 w-3 text-green-400 animate-float" style={{ animationDelay: '1s' }} />
          </div>

        </div>
      </div>


      <Handle type="target" position={Position.Left} id="input" className="!bg-blue-500 border-2 border-white" />
      <Handle type="source" position={Position.Right} id="output" className="!bg-blue-500 border-2 border-white" />
    </Card>
  )
}

export default memo(DataAnalyzerNode)