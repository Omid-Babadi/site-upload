"use client"

import { useState, useEffect, useRef } from "react"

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
  oldEnd?: number
  newEnd?: number
  lines?: DiffLine[]
  expandDirection?: "up" | "down"
  hiddenLines?: number
}

interface DiffData {
  filePath: string
  chunks: DiffChunk[]
  fullOldFile?: string[]
  fullNewFile?: string[]
}

interface Token {
  text: string
  className: string
}

function tokenize(content: string): Token[] {
  const tokens: Token[] = []
  let remaining = content

  const classes = {
    keyword: "text-blue-800",
    controlFlow: "text-blue-900",
    function: "text-blue-600",
    type: "text-indigo-600",
    string: "text-blue-400",
    number: "text-cyan-600",
    comment: "text-slate-500",
    operator: "text-blue-700",
    punctuation: "text-blue-700",
    property: "text-blue-500",
    variable: "text-blue-500",
    default: "text-blue-950",
  }

  const patterns: Array<{ regex: RegExp; className: string }> = [
    { regex: /^(\/\/.*)/, className: classes.comment },
    { regex: /^(\/\*[\s\S]*?\*\/)/, className: classes.comment },
    { regex: /^("[^"\\]*(?:\\.[^"\\]*)*")/, className: classes.string },
    { regex: /^('[^'\\]*(?:\\.[^'\\]*)*')/, className: classes.string },
    { regex: /^(`[^`\\]*(?:\\.[^`\\]*)*`)/, className: classes.string },
    { regex: /^(import|export|from|as|default)\b/, className: classes.keyword },
    { regex: /^(const|let|var|function|class|interface|type|enum)\b/, className: classes.keyword },
    { regex: /^(async|await|new|typeof|instanceof)\b/, className: classes.keyword },
    {
      regex: /^(if|else|return|for|while|do|switch|case|break|continue|try|catch|finally|throw)\b/,
      className: classes.controlFlow,
    },
    { regex: /^(true|false|null|undefined)\b/, className: classes.keyword },
    { regex: /^(React|useState|useEffect|useCallback|useMemo|useRef|useContext)\b/, className: classes.function },
    { regex: /^(String|Number|Boolean|Array|Object|Promise|Date|RegExp|Error|Map|Set)\b/, className: classes.type },
    { regex: /^([A-Z][a-zA-Z0-9]*)\b/, className: classes.type },
    { regex: /^(\d+\.?\d*|\.\d+)/, className: classes.number },
    { regex: /^([a-zA-Z_$][a-zA-Z0-9_$]*)\s*(?=\()/, className: classes.function },
    { regex: /^(\.)([a-zA-Z_$][a-zA-Z0-9_$]*)/, className: classes.punctuation },
    { regex: /^(=>)/, className: classes.keyword },
    { regex: /^([+\-*/%=<>!&|^~?:]+)/, className: classes.operator },
    { regex: /^([{}[\]();,])/, className: classes.punctuation },
    { regex: /^(<\/?[a-zA-Z][a-zA-Z0-9]*|<\/?|>|\/>)/, className: classes.keyword },
    { regex: /^([a-zA-Z_$][a-zA-Z0-9_$]*)/, className: classes.variable },
    { regex: /^(\s+)/, className: classes.default },
    { regex: /^(.)/, className: classes.default },
  ]

  while (remaining.length > 0) {
    let matched = false

    for (const pattern of patterns) {
      const match = remaining.match(pattern.regex)
      if (match) {
        if (pattern.regex.source === "^(\\.)([a-zA-Z_$][a-zA-Z0-9_$]*)") {
          tokens.push({ text: match[1], className: classes.punctuation })
          tokens.push({ text: match[2], className: classes.property })
        } else {
          tokens.push({ text: match[1], className: pattern.className })
        }
        remaining = remaining.slice(match[0].length)
        matched = true
        break
      }
    }

    if (!matched) {
      tokens.push({ text: remaining[0], className: classes.default })
      remaining = remaining.slice(1)
    }
  }

  return tokens
}

function DiffPreview({ diff }: { diff: DiffData }) {
  const [visibleLines, setVisibleLines] = useState(0)
  const [isInView, setIsInView] = useState(false)
  const containerRef = useRef<HTMLDivElement>(null)

  const allLines = diff.chunks.filter((chunk) => chunk.type === "context").flatMap((chunk) => chunk.lines || [])

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !isInView) {
          setIsInView(true)
        }
      },
      { threshold: 0.1 },
    )

    if (containerRef.current) {
      observer.observe(containerRef.current)
    }

    return () => observer.disconnect()
  }, [isInView])

  useEffect(() => {
    if (!isInView) return

    const totalLines = allLines.length
    if (visibleLines >= totalLines) return

    const timer = setTimeout(() => {
      setVisibleLines((prev) => Math.min(prev + 1, totalLines))
    }, 50)

    return () => clearTimeout(timer)
  }, [isInView, visibleLines, allLines.length])

  const getLineNumberWidth = () => {
    let maxLineNumber = 0

    diff.chunks.forEach((chunk) => {
      if (chunk.lines) {
        chunk.lines.forEach((line) => {
          maxLineNumber = Math.max(maxLineNumber, line.oldLine || 0, line.newLine || 0)
        })
      }
    })

    return Math.max(3, maxLineNumber.toString().length)
  }

  const lineNumberWidth = getLineNumberWidth()

  let lineCounter = 0

  return (
    <div
      dir="ltr"
      ref={containerRef}
      className="bg-white overflow-hidden text-blue-900 font-mono text-xs font-bold relative rounded-3xl"
    >
      <div className="text-xs" style={{ textShadow: '0 0 10px rgba(0, 0, 255, 0.7)' }}>
        {diff.chunks
          .filter((chunk) => chunk.type === "context")
          .map((chunk, chunkIndex) => (
            <div key={chunkIndex}>
              {chunk.lines?.map((line, lineIndex) => {
                const currentLineIndex = lineCounter++
                const isVisible = currentLineIndex < visibleLines

                return (
                  <div
                    key={lineIndex}
                    className="flex bg-white transition-all duration-200"
                    style={{
                      opacity: isVisible ? 1 : 0,
                      transform: isVisible ? "translateX(0)" : "translateX(-10px)",
                    }}
                  >
                    <div className="flex">
                      <div
                        className="px-2 py-0.5 text-right text-blue-300 select-none"
                        style={{ width: `${lineNumberWidth + 1}ch` }}
                      >
                        {line.oldLine || ""}
                      </div>
                      <div
                        className="px-2 py-0.5 text-right text-blue-300 select-none"
                        style={{ width: `${lineNumberWidth + 1}ch` }}
                      >
                        {line.newLine || ""}
                      </div>
                    </div>
                    <div
                      className={`w-6 flex items-center justify-center text-xs font-bold ${
                        line.type === "added" ? "text-blue-600" : line.type === "removed" ? "text-blue-800" : ""
                      }`}
                    >
                      {line.type === "added" && "+"}
                      {line.type === "removed" && "-"}
                    </div>
                    <div className="flex-1 px-2 py-0.5 whitespace-pre overflow-x-auto">
                      <SyntaxHighlightedCode content={line.content} animate={isVisible} />
                    </div>
                  </div>
                )
              })}
            </div>
          ))}
      </div>
      <div className="absolute inset-x-0 top-0 h-12 backdrop-blur-md pointer-events-none bg-blue-50/20 rounded-3xl" />
      <div className="absolute inset-x-0 bottom-0 h-12 backdrop-blur-md pointer-events-none bg-blue-50/20 rounded-3xl" />
      <div className="absolute inset-y-0 left-0 w-24 backdrop-blur-md pointer-events-none bg-blue-50/20 rounded-3xl" />
      <div className="absolute inset-y-0 right-0 w-24 backdrop-blur-md pointer-events-none bg-blue-50/20 rounded-3xl" />
    </div>
  )
}

function SyntaxHighlightedCode({ content, animate }: { content: string; animate?: boolean }) {
  const [displayedLength, setDisplayedLength] = useState(0)
  const tokens = tokenize(content)
  const fullText = tokens.map((t) => t.text).join("")

  useEffect(() => {
    if (!animate) {
      setDisplayedLength(0)
      return
    }

    if (displayedLength >= fullText.length) return

    const timer = setTimeout(() => {
      setDisplayedLength((prev) => Math.min(prev + 3, fullText.length))
    }, 10)

    return () => clearTimeout(timer)
  }, [animate, displayedLength, fullText.length])

  let charCount = 0
  const displayedTokens: Token[] = []

  for (const token of tokens) {
    if (charCount >= displayedLength) break

    const remainingChars = displayedLength - charCount
    if (token.text.length <= remainingChars) {
      displayedTokens.push(token)
      charCount += token.text.length
    } else {
      displayedTokens.push({
        text: token.text.slice(0, remainingChars),
        className: token.className,
      })
      charCount += remainingChars
    }
  }

  return (
    <span>
      {displayedTokens.map((token, index) => (
        <span key={index} className={token.className}>
          {token.text}
        </span>
      ))}
      {animate && displayedLength < fullText.length && <span className="animate-pulse text-blue-500">|</span>}
    </span>
  )
}

export default function App() {
  const sampleDiff: DiffData = {
    filePath: "src/components/UserProfile.tsx",
    chunks: [
      {
        type: "context",
        oldStart: 1,
        newStart: 1,
        lines: [
          { type: "unchanged", oldLine: 1, newLine: 1, content: "import React, { useState } from 'react';" },
          { type: "unchanged", oldLine: 2, newLine: 2, content: "import { User } from '../types';" },
          { type: "removed", oldLine: 3, newLine: null, content: "import { formatDate } from '../utils';" },
          {
            type: "added",
            oldLine: null,
            newLine: 3,
            content: "import { formatDate, validateEmail } from '../utils';",
          },
          { type: "unchanged", oldLine: 4, newLine: 4, content: "interface UserProfileProps {" },
          { type: "unchanged", oldLine: 5, newLine: 5, content: "user: User;" },
          { type: "added", oldLine: null, newLine: 6, content: "onUpdate?: (user: User) => void;" },
          { type: "unchanged", oldLine: 6, newLine: 7, content: "}" },
        ],
      },
      {
        type: "context",
        oldStart: 20,
        newStart: 21,
        lines: [
          {
            type: "unchanged",
            oldLine: 20,
            newLine: 21,
            content: "const [isEditing, setIsEditing] = useState(false);",
          },
          { type: "added", oldLine: null, newLine: 22, content: "const [email, setEmail] = useState(user.email);" },
          { type: "added", oldLine: null, newLine: 23, content: "const [emailError, setEmailError] = useState('');" },
          { type: "removed", oldLine: 21, newLine: null, content: "const handleSave = () => {" },
          { type: "removed", oldLine: 22, newLine: null, content: "setIsEditing(false);" },
          { type: "removed", oldLine: 23, newLine: null, content: "};" },
          { type: "added", oldLine: null, newLine: 24, content: "const handleSave = () => {" },
          { type: "added", oldLine: null, newLine: 25, content: "if (!validateEmail(email)) {" },
          {
            type: "added",
            oldLine: null,
            newLine: 26,
            content: "setEmailError('Please enter a valid email address');",
          },
          { type: "added", oldLine: null, newLine: 27, content: "return;" },
          { type: "added", oldLine: null, newLine: 28, content: "}" },
        ],
      },
    ],
    fullOldFile: [
      "import React, { useState } from 'react';",
      "import { User } from '../types';",
      "import { formatDate } from '../utils';",
      "interface UserProfileProps {",
      "user: User;",
      "}",
      "const [isEditing, setIsEditing] = useState(false);",
      "const handleSave = () => {",
      "setIsEditing(false);",
      "};",
      '<div className="profile-email">',
      "<span>{user.email}</span>",
      "</div>",
    ],
    fullNewFile: [
      "import React, { useState } from 'react';",
      "import { User } from '../types';",
      "import { formatDate, validateEmail } from '../utils';",
      "interface UserProfileProps {",
      "user: User;",
      "onUpdate?: (user: User) => void;",
      "}",
      "const [isEditing, setIsEditing] = useState(false);",
      "const [email, setEmail] = useState(user.email);",
      "const [emailError, setEmailError] = useState('');",
      "const handleSave = () => {",
      "if (!validateEmail(email)) {",
      "setEmailError('Please enter a valid email address');",
      "return;",
      "}",
      "const updatedUser = { ...user, email };",
      "onUpdate?.(updatedUser);",
      "setIsEditing(false);",
      "setEmailError('');",
      "};",
      '<div className="profile-email">',
      "{isEditing ? (",
      "<div>",
      "<input",
      'type="email"',
      "value={email}",
      "onChange={(e) => setEmail(e.target.value)}",
      "className={emailError ? 'error' : ''}",
      "/>",
      "{emailError && <span className=\"error-text\">{emailError}</span>}",
      "</div>",
      ") : (",
      "<span>{user.email}</span>",
      ")}",
      "</div>",
    ],
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-blue-200 p-8">
      <div className="max-w-6xl mx-auto flex gap-8">
        <div className="flex-1">
          <div className="flex items-center gap-4 mb-6">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="32"
              height="32"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="text-blue-600"
            >
              <polyline points="16 18 22 12 16 6" />
              <polyline points="8 6 2 12 8 18" />
            </svg>
            <h1 className="text-2xl font-bold text-black">پیش‌نمایش بهبود‌یافته تغییرات</h1>
          </div>
          <p className="text-lg text-gray-700 mb-8">این کامپوننت یک پیش‌نمایش از تغییرات کد با برجسته‌سازی نحوی ارائه می‌دهد. تغییرات اضافه شده و حذف شده به وضوح نشان داده شده‌اند.</p>
        </div>
        <div className="flex-1">
          <DiffPreview diff={sampleDiff} />
        </div>
      </div>
    </div>
  )
}