"use client"

import type React from "react"
import { ChevronDown, Copy, MoreHorizontal, ChevronUp } from "lucide-react"
import { useState } from "react"

interface DiffLine {
  type: "unchanged" | "added" | "removed"
  oldLine: number | null
  newLine: number | null
  content: string
}

interface DiffChunk {
  type: "context" | "expand"
  oldStart: number
  newStart: number
  lines?: DiffLine[]
  expandDirection?: "up" | "down"
  hiddenLines?: number
  expandedLines?: DiffLine[]
}

interface DiffData {
  filePath: string
  changes: DiffChunk[]
}

interface DiffPreviewProps {
  diff: DiffData
  className?: string
  onExpandUp?: (chunkIndex: number) => void
  onExpandDown?: (chunkIndex: number) => void
}

export function DiffPreview({ diff, className, onExpandUp, onExpandDown }: DiffPreviewProps) {
  const getLineNumberWidth = () => {
    const maxLineNumber = Math.max(
      ...diff.changes.flatMap(
        (chunk) => chunk.lines?.map((line) => Math.max(line.oldLine || 0, line.newLine || 0)) || [0],
      ),
      ...diff.changes.flatMap(
        (chunk) => chunk.expandedLines?.map((line) => Math.max(line.oldLine || 0, line.newLine || 0)) || [0],
      ),
    )
    return Math.max(2, maxLineNumber.toString().length)
  }

  const lineNumberWidth = getLineNumberWidth()

  const containerStyle: React.CSSProperties = {
    border: "1px solid #30363d",
    borderRadius: "8px",
    overflow: "hidden",
    backgroundColor: "#0d1117",
    color: "#ffffff",
    fontFamily: 'ui-monospace, SFMono-Regular, "SF Mono", Consolas, "Liberation Mono", Menlo, monospace',
  }

  const headerStyle: React.CSSProperties = {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    backgroundColor: "#161b22",
    padding: "8px 16px",
    borderBottom: "1px solid #30363d",
    color: "#ffffff",
  }

  const diffContentStyle: React.CSSProperties = {
    backgroundColor: "#0d1117",
    color: "#ffffff",
    fontSize: "14px",
    fontFamily: 'ui-monospace, SFMono-Regular, "SF Mono", Consolas, "Liberation Mono", Menlo, monospace',
  }

  const [expandedChunks, setExpandedChunks] = useState<Set<number>>(new Set())

  const handleExpand = (chunkIndex: number, direction: "up" | "down") => {
    setExpandedChunks((prev) => {
      const newSet = new Set(prev)
      newSet.add(chunkIndex)
      return newSet
    })

    if (direction === "up") {
      onExpandUp?.(chunkIndex)
    } else {
      onExpandDown?.(chunkIndex)
    }
  }

  return (
    <div style={containerStyle} className={className}>
      {/* File Header */}
      <div style={headerStyle}>
        <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
          <ChevronDown size={16} style={{ color: "#8b949e" }} />
          <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
            <div style={{ display: "flex", gap: "4px" }}>
              <div style={{ width: "12px", height: "12px", borderRadius: "50%", backgroundColor: "#22c55e" }}></div>
              <div style={{ width: "12px", height: "12px", borderRadius: "50%", backgroundColor: "#eab308" }}></div>
              <div style={{ width: "12px", height: "12px", borderRadius: "50%", backgroundColor: "#ef4444" }}></div>
            </div>
            <span style={{ fontSize: "14px", color: "#ffffff" }}>{diff.filePath}</span>
          </div>
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
          <button style={{ background: "none", border: "none", color: "#8b949e", cursor: "pointer", padding: "4px" }}>
            <Copy size={16} />
          </button>
          <button style={{ background: "none", border: "none", color: "#8b949e", cursor: "pointer", padding: "4px" }}>
            <MoreHorizontal size={16} />
          </button>
        </div>
      </div>

      <div style={diffContentStyle}>
        {diff.changes.map((chunk, chunkIndex) => (
          <div key={chunkIndex}>
            {chunk.type === "expand" ? (
              <div>
                {expandedChunks.has(chunkIndex) && chunk.expandedLines && (
                  <div>
                    {chunk.expandedLines.map((line, lineIndex) => {
                      const lineStyle: React.CSSProperties = {
                        display: "flex",
                        backgroundColor: "#0d1117",
                      }

                      const lineNumberStyle: React.CSSProperties = {
                        padding: "2px 8px",
                        textAlign: "right",
                        color: "#8b949e",
                        userSelect: "none",
                        width: `${lineNumberWidth * 0.6 + 1}rem`,
                        backgroundColor: "#161b22",
                      }

                      const contentStyle: React.CSSProperties = {
                        flex: 1,
                        padding: "2px 8px",
                        whiteSpace: "pre",
                        overflowX: "auto",
                        backgroundColor: "#0d1117",
                      }

                      return (
                        <div key={`expanded-${lineIndex}`} style={lineStyle}>
                          <div
                            style={{ display: "flex", borderRight: "1px solid #30363d", backgroundColor: "#161b22" }}
                          >
                            <div style={lineNumberStyle}>{line.oldLine || ""}</div>
                            <div style={lineNumberStyle}>{line.newLine || ""}</div>
                          </div>
                          <div style={{ width: "24px", backgroundColor: "#0d1117" }}></div>
                          <div style={contentStyle}>
                            <SyntaxHighlightedCode content={line.content} />
                          </div>
                        </div>
                      )
                    })}
                  </div>
                )}

                {!expandedChunks.has(chunkIndex) && (
                  <div
                    style={{
                      backgroundColor: "#1f2937",
                      display: "flex",
                      alignItems: "center",
                      borderTop: "1px solid #30363d",
                      borderBottom: "1px solid #30363d",
                    }}
                  >
                    <div style={{ display: "flex", borderRight: "1px solid #30363d", backgroundColor: "#161b22" }}>
                      <div style={{ width: `${lineNumberWidth * 0.6 + 1}rem`, padding: "8px", textAlign: "center" }}>
                        <div style={{ color: "#8b949e", fontSize: "12px" }}>...</div>
                      </div>
                      <div style={{ width: `${lineNumberWidth * 0.6 + 1}rem`, padding: "8px", textAlign: "center" }}>
                        <div style={{ color: "#8b949e", fontSize: "12px" }}>...</div>
                      </div>
                    </div>

                    <button
                      onClick={() => handleExpand(chunkIndex, chunk.expandDirection || "down")}
                      style={{
                        backgroundColor: "#1f2937",
                        border: "none",
                        color: "#ffffff",
                        padding: "8px 16px",
                        cursor: "pointer",
                        display: "flex",
                        alignItems: "center",
                        gap: "8px",
                        fontSize: "14px",
                        width: "100%",
                      }}
                    >
                      {chunk.expandDirection === "up" ? (
                        <>
                          <ChevronUp size={16} />
                          Expand Up
                        </>
                      ) : (
                        <>
                          <ChevronDown size={16} />
                          Expand Down
                        </>
                      )}
                      {chunk.hiddenLines && (
                        <span style={{ color: "#8b949e", marginLeft: "auto" }}>{chunk.hiddenLines} hidden lines</span>
                      )}
                    </button>
                  </div>
                )}
              </div>
            ) : (
              <>
                {/* Chunk Header */}
                <div
                  style={{
                    backgroundColor: "#1f2937",
                    padding: "4px 16px",
                    color: "#8b949e",
                    borderTop: "1px solid #30363d",
                    borderBottom: "1px solid #30363d",
                  }}
                >
                  @@ -{chunk.oldStart},{chunk.lines?.length || 0} +{chunk.newStart},
                  {chunk.lines?.filter((l) => l.type !== "removed").length || 0} @@
                </div>

                {/* Lines */}
                {chunk.lines?.map((line, lineIndex) => {
                  const lineStyle: React.CSSProperties = {
                    display: "flex",
                    backgroundColor: "#0d1117",
                  }

                  const lineNumberStyle: React.CSSProperties = {
                    padding: "2px 8px",
                    textAlign: "right",
                    color: "#8b949e",
                    userSelect: "none",
                    width: `${lineNumberWidth * 0.6 + 1}rem`,
                    backgroundColor: "#161b22",
                  }

                  const indicatorStyle: React.CSSProperties = {
                    width: "24px",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontSize: "12px",
                    fontWeight: "bold",
                    backgroundColor: "#0d1117",
                    color: line.type === "added" ? "#3fb950" : line.type === "removed" ? "#f85149" : "transparent",
                  }

                  const contentStyle: React.CSSProperties = {
                    flex: 1,
                    padding: "2px 8px",
                    whiteSpace: "pre",
                    overflowX: "auto",
                    backgroundColor: "#0d1117",
                  }

                  return (
                    <div key={lineIndex} style={lineStyle}>
                      {/* Line Numbers */}
                      <div style={{ display: "flex", borderRight: "1px solid #30363d", backgroundColor: "#161b22" }}>
                        <div style={lineNumberStyle}>{line.oldLine || ""}</div>
                        <div style={lineNumberStyle}>{line.newLine || ""}</div>
                      </div>

                      {/* Change Indicator */}
                      <div style={indicatorStyle}>
                        {line.type === "added" && "+"}
                        {line.type === "removed" && "-"}
                      </div>

                      {/* Code Content */}
                      <div style={contentStyle}>
                        <SyntaxHighlightedCode content={line.content} />
                      </div>
                    </div>
                  )
                })}
              </>
            )}
          </div>
        ))}
      </div>
    </div>
  )
}

interface Token {
  text: string
  color: string
}

function tokenize(content: string): Token[] {
  const tokens: Token[] = []
  let remaining = content

  // VS Code Dark+ theme colors
  const colors = {
    keyword: "#C586C0", // Pink/purple for keywords (import, export, const, etc.)
    controlFlow: "#C586C0", // Pink/purple for control flow (if, else, return, etc.)
    function: "#DCDCAA", // Yellow for function names
    type: "#4EC9B0", // Teal/cyan for types and classes
    string: "#CE9178", // Orange/brown for strings
    number: "#B5CEA8", // Light green for numbers
    comment: "#6A9955", // Green for comments
    operator: "#D4D4D4", // Light gray for operators
    punctuation: "#D4D4D4", // Light gray for brackets, etc.
    property: "#9CDCFE", // Light blue for properties
    variable: "#9CDCFE", // Light blue for variables
    parameter: "#9CDCFE", // Light blue for parameters
    default: "#D4D4D4", // Default text color
  }

  const patterns: Array<{ regex: RegExp; color: string }> = [
    // Comments (must be first to capture full line comments)
    { regex: /^(\/\/.*)/, color: colors.comment },
    { regex: /^(\/\*[\s\S]*?\*\/)/, color: colors.comment },

    // Strings (single and double quotes, template literals)
    { regex: /^("[^"\\]*(?:\\.[^"\\]*)*")/, color: colors.string },
    { regex: /^('[^'\\]*(?:\\.[^'\\]*)*')/, color: colors.string },
    { regex: /^(`[^`\\]*(?:\\.[^`\\]*)*`)/, color: colors.string },

    // Keywords
    { regex: /^(import|export|from|as|default)\b/, color: colors.keyword },
    { regex: /^(const|let|var|function|class|interface|type|enum)\b/, color: colors.keyword },
    { regex: /^(async|await|new|typeof|instanceof)\b/, color: colors.keyword },

    // Control flow
    {
      regex: /^(if|else|return|for|while|do|switch|case|break|continue|try|catch|finally|throw)\b/,
      color: colors.controlFlow,
    },

    // Boolean and null
    { regex: /^(true|false|null|undefined)\b/, color: colors.keyword },

    // Types and built-in objects
    { regex: /^(React|useState|useEffect|useCallback|useMemo|useRef|useContext)\b/, color: colors.function },
    { regex: /^(String|Number|Boolean|Array|Object|Promise|Date|RegExp|Error|Map|Set)\b/, color: colors.type },
    { regex: /^(User|Props|State|Component|Element)\b/, color: colors.type },
    { regex: /^([A-Z][a-zA-Z0-9]*)\b/, color: colors.type },

    // Numbers
    { regex: /^(\d+\.?\d*|\.\d+)/, color: colors.number },

    // Function calls (word followed by parenthesis)
    { regex: /^([a-zA-Z_$][a-zA-Z0-9_$]*)\s*(?=\()/, color: colors.function },

    // Properties after dot
    { regex: /^(\.)([a-zA-Z_$][a-zA-Z0-9_$]*)/, color: colors.punctuation },

    // Arrow functions
    { regex: /^(=>)/, color: colors.keyword },

    // Operators
    { regex: /^([+\-*/%=<>!&|^~?:]+)/, color: colors.operator },

    // Punctuation
    { regex: /^([{}[\]();,])/, color: colors.punctuation },

    // JSX tags
    { regex: /^(<\/?[a-zA-Z][a-zA-Z0-9]*|<\/?|>|\/>)/, color: colors.keyword },

    // Variables and identifiers
    { regex: /^([a-zA-Z_$][a-zA-Z0-9_$]*)/, color: colors.variable },

    // Whitespace
    { regex: /^(\s+)/, color: colors.default },

    // Any other character
    { regex: /^(.)/, color: colors.default },
  ]

  while (remaining.length > 0) {
    let matched = false

    for (const pattern of patterns) {
      const match = remaining.match(pattern.regex)
      if (match) {
        // Handle property pattern specially (has two capture groups)
        if (pattern.regex.source === "^(\\.)([a-zA-Z_$][a-zA-Z0-9_$]*)") {
          tokens.push({ text: match[1], color: colors.punctuation })
          tokens.push({ text: match[2], color: colors.property })
        } else {
          tokens.push({ text: match[1], color: pattern.color })
        }
        remaining = remaining.slice(match[0].length)
        matched = true
        break
      }
    }

    if (!matched) {
      // Fallback: take one character
      tokens.push({ text: remaining[0], color: colors.default })
      remaining = remaining.slice(1)
    }
  }

  return tokens
}

function SyntaxHighlightedCode({ content }: { content: string }) {
  const tokens = tokenize(content)

  return (
    <span>
      {tokens.map((token, index) => (
        <span key={index} style={{ color: token.color }}>
          {token.text}
        </span>
      ))}
    </span>
  )
}
