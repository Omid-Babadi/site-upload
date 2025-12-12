"use client"

import { Button } from "@/components/ui/button"
import { Share2, Download, Bookmark, Check, Link2, Twitter, Linkedin } from "lucide-react"
import { useState } from "react"

interface RoadmapActionsProps {
  title: string
}

export function RoadmapActions({ title }: RoadmapActionsProps) {
  const [saved, setSaved] = useState(false)
  const [copied, setCopied] = useState(false)
  const [showShareMenu, setShowShareMenu] = useState(false)

  const handleCopyLink = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch {
      console.error("کپی ناموفق بود")
    }
  }

  const handleDownload = () => {
    const element = document.createElement("a")
    const content = `${title} نقشه راه\n\nبرای مشاهده نقشه راه تعاملی کامل به این آدرس مراجعه کنید: ${window.location.href}`
    const file = new Blob([content], { type: "text/plain" })
    element.href = URL.createObjectURL(file)
    element.download = `${title.toLowerCase().replace(/\s+/g, "-")}-roadmap.txt`
    document.body.appendChild(element)
    element.click()
    document.body.removeChild(element)
  }

  const handleSave = () => {
    setSaved(!saved)
  }

  const handleTwitterShare = () => {
    window.open(
      `https://twitter.com/intent/tweet?text=این نقشه راه ${title} را بررسی کنید!&url=${encodeURIComponent(window.location.href)}`,
      "_blank",
    )
  }

  const handleLinkedInShare = () => {
    window.open(
      `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(window.location.href)}`,
      "_blank",
    )
  }

  return (
    <div className="relative">
      {/* Large Cyan Blur Circle Background */}
      <div className="absolute -top-40 -right-40 w-[500px] h-[500px] bg-cyan-500/10 rounded-full blur-[100px] -z-10" />
      
      {/* Main Component */}
      <div className="relative bg-gray-50 border border-gray-200 rounded-2xl p-6 md:min-w-[280px] backdrop-blur-sm">
        <p className="text-sm font-medium text-gray-500 mb-4 text-right">عملیات‌ها</p>

        <div className="space-y-3">
          {/* بخش اشتراک‌گذاری */}
          <div className="relative">
            <Button
              variant="outline"
              onClick={() => setShowShareMenu(!showShareMenu)}
              className="w-full justify-start gap-3 h-11 border-gray-200 hover:border-cyan-500 hover:text-cyan-500 bg-white hover:bg-cyan-50/50 transition-all duration-300"
            >
              <Share2 className="h-4 w-4 text-cyan-600" />
              <span className="text-cyan-700 font-medium">اشتراک‌گذاری نقشه راه</span>
            </Button>

            {showShareMenu && (
              <div className="absolute top-full left-0 right-0 mt-2 bg-white/95 border border-cyan-200 rounded-xl shadow-lg p-2 z-10 backdrop-blur-sm">
                <button
                  onClick={handleCopyLink}
                  className="w-full flex items-center gap-3 px-3 py-2.5 text-sm hover:bg-cyan-50/80 rounded-lg transition-colors text-right group"
                >
                  {copied ? (
                    <Check className="h-4 w-4 text-cyan-500" />
                  ) : (
                    <Link2 className="h-4 w-4 text-cyan-600 group-hover:text-cyan-700" />
                  )}
                  <span className={`font-medium ${copied ? "text-cyan-500" : "text-cyan-700"}`}>
                    {copied ? "کپی شد!" : "کپی لینک"}
                  </span>
                </button>
                <button
                  onClick={handleTwitterShare}
                  className="w-full flex items-center gap-3 px-3 py-2.5 text-sm hover:bg-cyan-50/80 rounded-lg transition-colors text-right group"
                >
                  <Twitter className="h-4 w-4 text-cyan-600 group-hover:text-cyan-700" />
                  <span className="text-cyan-700 font-medium">اشتراک در توییتر</span>
                </button>
                <button
                  onClick={handleLinkedInShare}
                  className="w-full flex items-center gap-3 px-3 py-2.5 text-sm hover:bg-cyan-50/80 rounded-lg transition-colors text-right group"
                >
                  <Linkedin className="h-4 w-4 text-cyan-600 group-hover:text-cyan-700" />
                  <span className="text-cyan-700 font-medium">اشتراک در لینکدین</span>
                </button>
              </div>
            )}
          </div>

          {/* دکمه دانلود */}
          <Button
            variant="outline"
            onClick={handleDownload}
            className="w-full justify-start gap-3 h-11 border-gray-200 hover:border-cyan-500 hover:text-cyan-500 bg-white hover:bg-cyan-50/50 transition-all duration-300"
          >
            <Download className="h-4 w-4 text-cyan-600" />
            <span className="text-cyan-700 font-medium">دانلود PDF</span>
          </Button>

          {/* دکمه ذخیره */}
          <Button
            onClick={handleSave}
            className={
              saved
                ? "w-full justify-start gap-3 h-11 bg-gradient-to-r from-cyan-500 to-cyan-600 text-white hover:from-cyan-600 hover:to-cyan-700 transition-all duration-300 shadow-lg shadow-cyan-500/25"
                : "w-full justify-start gap-3 h-11 bg-gradient-to-r from-gray-900 to-black text-white hover:from-black hover:to-gray-900 transition-all duration-300"
            }
          >
            <Bookmark className={`h-4 w-4 ${saved ? "fill-current" : ""}`} />
            {saved ? "ذخیره شده در کتابخانه" : "ذخیره در کتابخانه"}
          </Button>
        </div>

        {/* نشانگر پیشرفت */}
        <div className="mt-6 pt-4 border-t border-cyan-200">
          <div className="flex items-center justify-between text-sm mb-2">
            <span className="text-cyan-700 font-medium">پیشرفت شما</span>
            <span className="font-bold text-cyan-500 bg-cyan-50 px-3 py-1 rounded-full">۰٪</span>
          </div>
          <div className="w-full h-3 bg-cyan-100 rounded-full overflow-hidden">
            <div className="h-full w-0 bg-gradient-to-r from-cyan-400 to-cyan-500 transition-all duration-300" />
          </div>
          <p className="text-xs text-cyan-600/80 mt-3 text-right font-medium">
            برای ردیابی پیشرفت، گره‌ها را تکمیل کنید
          </p>
        </div>
      </div>
    </div>
  )
}