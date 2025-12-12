import { RoadmapGrid } from "@/app/(roadmap)/_components/roadmap-grid"
import { ArrowRight, Sparkles } from "lucide-react"

export default function Home() {
  return (
      <main className="container mx-auto px-4 py-12 mt-10">
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-cyan-500/10 text-cyan-600 rounded-full text-sm font-medium mb-6">
            <Sparkles className="h-4 w-4" />
            مسیرهای یادگیری هدایت شده توسط جامعه
          </div>
          <h1 className="text-4xl md:text-6xl font-bold text-black mb-6 text-balance leading-tight">
            نقشه‌های راه توسعه‌دهندگان
          </h1>
          <p className="text-lg md:text-xl text-gray-500 max-w-3xl mx-auto text-pretty mb-8 text-right">
            راهنماهای گام به گام و مسیرهای یادگیری ابزارها و فناوری‌های مختلف. هدایت شده توسط جامعه، همیشه به‌روز، و کاملاً رایگان.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <a
              href="#roadmaps"
              className="inline-flex items-center gap-2 px-6 py-3 bg-black text-white font-medium rounded-xl hover:bg-gray-800 transition-colors"
            >
              کاوش نقشه‌های راه
              <ArrowRight className="h-4 w-4" />
            </a>
            <a
              href="#"
              className="inline-flex items-center gap-2 px-6 py-3 bg-white text-black font-medium rounded-xl border border-gray-200 hover:border-gray-300 transition-colors"
            >
              پیوستن به جامعه
            </a>
          </div>
        </div>

        <div id="roadmaps">
          <RoadmapGrid />
        </div>
      </main>
  )
}