"use client"

import Link from "next/link"
import { useState } from "react"
import {
  Globe,
  Code2,
  Server,
  Smartphone,
  Shield,
  Brain,
  Database,
  Cloud,
  Terminal,
  Layers,
  Clock,
  Users,
  TrendingUp,
  Star,
  ChevronRight,
  Zap,
  BookOpen,
  Target,
  Filter,
  Search,
  X,
} from "lucide-react"

const categories = [
  {
    id: "web-development",
    title: "توسعه وب",
    icon: Globe,
    color: "cyan",
    roadmaps: [
      {
        title: "توسعه‌دهنده فرانت‌اند",
        slug: "frontend",
        description: "تسلط بر HTML، CSS، JavaScript، React و ساخت رابط‌های کاربری زیبا و واکنش‌گرا",
        topics: 42,
        difficulty: "مبتدی تا پیشرفته",
        duration: "۸-۶ ماه",
        learners: "۱۲۵ هزار+",
        rating: 4.9,
        trending: true,
        skills: ["HTML", "CSS", "JavaScript", "React", "TypeScript"],
      },
    ],
  },
  {
    id: "programming-languages",
    title: "زبان‌های برنامه‌نویسی",
    icon: Code2,
    color: "cyan",
    roadmaps: [
      {
        title: "توسعه‌دهنده پایتون",
        slug: "python",
        description: "از مبانی تا برنامه‌نویسی پیشرفته پایتون شامل ساختار داده‌ها، شیءگرایی و فریم‌ورک‌ها",
        topics: 38,
        difficulty: "مناسب برای مبتدیان",
        duration: "۶-۴ ماه",
        learners: "۲۰۰ هزار+",
        rating: 4.8,
        trending: true,
        skills: ["مبانی پایتون", "شیءگرایی", "Django", "FastAPI", "علم داده"],
      },
    ],
  },
  {
    id: "devops",
    title: "دواپس",
    icon: Server,
    color: "cyan",
    roadmaps: [
      {
        title: "مهندس دواپس",
        slug: "devops",
        description: "یادگیری خطوط لوله CI/CD، کانتینری‌سازی با Docker، Kubernetes و زیرساخت به عنوان کد",
        topics: 45,
        difficulty: "متوسط",
        duration: "۱۰-۸ ماه",
        learners: "۸۵ هزار+",
        rating: 4.7,
        trending: false,
        skills: ["Docker", "Kubernetes", "Jenkins", "Terraform", "AWS"],
      },
    ],
  },
  {
    id: "mobile-development",
    title: "توسعه موبایل",
    icon: Smartphone,
    color: "cyan",
    roadmaps: [
      {
        title: "توسعه‌دهنده React Native",
        slug: "react-native",
        description: "ساخت اپلیکیشن‌های چندسکویی iOS و Android با React Native و روش‌های مدرن توسعه موبایل",
        topics: 32,
        difficulty: "متوسط",
        duration: "۵-۴ ماه",
        learners: "۶۵ هزار+",
        rating: 4.6,
        trending: true,
        skills: ["React Native", "Expo", "Navigation", "مدیریت وضعیت", "ماژول‌های بومی"],
      },
    ],
  },
  {
    id: "cyber-security",
    title: "امنیت سایبری",
    icon: Shield,
    color: "cyan",
    roadmaps: [
      {
        title: "متخصص امنیت سایبری",
        slug: "cyber-security",
        description: "یادگیری تست نفوذ، امنیت شبکه، رمزنگاری و اصول هک اخلاقی",
        topics: 48,
        difficulty: "متوسط تا پیشرفته",
        duration: "۱۲-۱۰ ماه",
        learners: "۴۵ هزار+",
        rating: 4.8,
        trending: true,
        skills: ["امنیت شبکه", "تست نفوذ", "رمزنگاری", "SIEM", "واکنش به حادثه"],
      },
    ],
  },
  {
    id: "ai",
    title: "هوش مصنوعی",
    icon: Brain,
    color: "cyan",
    roadmaps: [
      {
        title: "مهندس هوش مصنوعی",
        slug: "ai-engineer",
        description: "تسلط بر یادگیری ماشین، یادگیری عمیق، شبکه‌های عصبی و ساخت سیستم‌های هوشمند هوش مصنوعی",
        topics: 52,
        difficulty: "پیشرفته",
        duration: "۱۸-۱۲ ماه",
        learners: "۹۵ هزار+",
        rating: 4.9,
        trending: true,
        skills: ["یادگیری ماشین", "یادگیری عمیق", "TensorFlow", "PyTorch", "پردازش زبان طبیعی"],
      },
    ],
  },
  {
    id: "backend-development",
    title: "توسعه بک‌اند",
    icon: Database,
    color: "cyan",
    roadmaps: [
      {
        title: "توسعه‌دهنده بک‌اند",
        slug: "backend",
        description: "ساخت APIهای مقیاس‌پذیر، کار با پایگاه داده، پیاده‌سازی احراز هویت و معماری سمت سرور",
        topics: 40,
        difficulty: "متوسط",
        duration: "۸-۶ ماه",
        learners: "۱۱۰ هزار+",
        rating: 4.7,
        trending: false,
        skills: ["Node.js", "SQL", "MongoDB", "REST APIs", "GraphQL"],
      },
    ],
  },
  {
    id: "cloud-computing",
    title: "رایانش ابری",
    icon: Cloud,
    color: "cyan",
    roadmaps: [
      {
        title: "کارشناس AWS",
        slug: "aws",
        description: "یادگیری اصول اولیه آمازون وب سرویس، معماری ابری و آماده‌سازی برای گواهینامه AWS",
        topics: 35,
        difficulty: "مناسب برای مبتدیان",
        duration: "۴-۳ ماه",
        learners: "۷۵ هزار+",
        rating: 4.6,
        trending: false,
        skills: ["EC2", "S3", "Lambda", "RDS", "CloudFormation"],
      },
    ],
  },
  {
    id: "system-design",
    title: "طراحی سیستم",
    icon: Layers,
    color: "cyan",
    roadmaps: [
      {
        title: "طراحی سیستم",
        slug: "system-design",
        description: "طراحی سیستم‌های توزیع شده مقیاس‌پذیر، معماری میکروسرویس‌ها و موفقیت در مصاحبه‌های طراحی سیستم",
        topics: 28,
        difficulty: "پیشرفته",
        duration: "۶-۴ ماه",
        learners: "۵۵ هزار+",
        rating: 4.9,
        trending: true,
        skills: ["مقیاس‌پذیری", "توازن بار", "کش", "پایگاه داده", "میکروسرویس‌ها"],
      },
    ],
  },
  {
    id: "command-line",
    title: "خط فرمان",
    icon: Terminal,
    color: "cyan",
    roadmaps: [
      {
        title: "مدیریت لینوکس",
        slug: "linux",
        description: "تسلط بر خط فرمان لینوکس، اسکریپت‌نویسی شل، مدیریت سیستم و سرور",
        topics: 30,
        difficulty: "مبتدی تا متوسط",
        duration: "۳-۲ ماه",
        learners: "۶۰ هزار+",
        rating: 4.5,
        trending: false,
        skills: ["Bash", "اسکریپت‌نویسی شل", "مدیریت سیستم", "شبکه", "امنیت"],
      },
    ],
  },
]

const difficultyColors: Record<string, string> = {
  "مناسب برای مبتدیان": "bg-green-100 text-green-700",
  "مبتدی تا پیشرفته": "bg-blue-100 text-blue-700",
  "مبتدی تا متوسط": "bg-teal-100 text-teal-700",
  "متوسط": "bg-yellow-100 text-yellow-700",
  "متوسط تا پیشرفته": "bg-orange-100 text-orange-700",
  "پیشرفته": "bg-red-100 text-red-700",
}

export function RoadmapGrid() {
  const [searchQuery, setSearchQuery] = useState("")
  const [selectedFilter, setSelectedFilter] = useState<string>("all")
  const [selectedCategories, setSelectedCategories] = useState<string[]>([])

  const handleCategoryClick = (categoryId: string) => {
    setSelectedCategories(prev => {
      if (prev.includes(categoryId)) {
        return prev.filter(id => id !== categoryId)
      } else {
        return [...prev, categoryId]
      }
    })
  }

  const clearAllCategories = () => {
    setSelectedCategories([])
  }

  const filteredCategories = categories
    .map((category) => ({
      ...category,
      roadmaps: category.roadmaps.filter((roadmap) => {
        const matchesSearch =
          roadmap.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
          roadmap.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
          roadmap.skills.some((skill) => skill.toLowerCase().includes(searchQuery.toLowerCase()))
        const matchesFilter =
          selectedFilter === "all" ||
          (selectedFilter === "trending" && roadmap.trending) ||
          (selectedFilter === "beginner" && roadmap.difficulty.toLowerCase().includes("مبتدی"))
        const matchesCategory = 
          selectedCategories.length === 0 || selectedCategories.includes(category.id)
        return matchesSearch && matchesFilter && matchesCategory
      }),
    }))
    .filter((category) => category.roadmaps.length > 0)

  const totalRoadmaps = categories.reduce((acc, cat) => acc + cat.roadmaps.length, 0)
  const totalLearners = "۸۵۰ هزار+"

  return (
    <div className="space-y-8">
      <div className="flex flex-wrap items-center justify-center gap-8 py-6 px-8 bg-gray-50 rounded-2xl border border-gray-100">
        <div className="flex items-center gap-3">
          <div className="p-2 bg-cyan-500/10 rounded-lg">
            <BookOpen className="h-5 w-5 text-cyan-500" />
          </div>
          <div>
            <p className="text-2xl font-bold text-black">{totalRoadmaps}</p>
            <p className="text-xs text-gray-500 text-right">نقشه راه</p>
          </div>
        </div>
        <div className="w-px h-10 bg-gray-200" />
        <div className="flex items-center gap-3">
          <div className="p-2 bg-cyan-500/10 rounded-lg">
            <Users className="h-5 w-5 text-cyan-500" />
          </div>
          <div>
            <p className="text-2xl font-bold text-black">{totalLearners}</p>
            <p className="text-xs text-gray-500 text-right">یادگیرنده</p>
          </div>
        </div>
        <div className="w-px h-10 bg-gray-200" />
        <div className="flex items-center gap-3">
          <div className="p-2 bg-cyan-500/10 rounded-lg">
            <Target className="h-5 w-5 text-cyan-500" />
          </div>
          <div>
            <p className="text-2xl font-bold text-black">۱۰۰٪</p>
            <p className="text-xs text-gray-500 text-right">رایگان همیشگی</p>
          </div>
        </div>
        <div className="w-px h-10 bg-gray-200" />
        <div className="flex items-center gap-3">
          <div className="p-2 bg-cyan-500/10 rounded-lg">
            <Zap className="h-5 w-5 text-cyan-500" />
          </div>
          <div>
            <p className="text-2xl font-bold text-black">هفتگی</p>
            <p className="text-xs text-gray-500 text-right">به‌روزرسانی</p>
          </div>
        </div>
      </div>

      {/* دسته‌بندی‌ها */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-semibold text-black text-right">دسته‌بندی‌ها</h2>
          {selectedCategories.length > 0 && (
            <button
              onClick={clearAllCategories}
              className="flex items-center gap-1 px-3 py-1.5 text-sm text-gray-600 hover:text-black bg-gray-100 hover:bg-gray-200 rounded-lg transition-colors"
            >
              <X className="h-3.5 w-3.5" />
              حذف همه
            </button>
          )}
        </div>
        
        <div className="flex flex-wrap gap-3">
          {categories.map((category) => {
            const isSelected = selectedCategories.includes(category.id)
            const Icon = category.icon
            
            return (
              <button
                key={category.id}
                onClick={() => handleCategoryClick(category.id)}
                className={`flex items-center gap-2 px-4 py-2.5 rounded-xl border transition-all duration-200 ${
                  isSelected
                    ? "bg-cyan-50 border-cyan-500 text-cyan-700"
                    : "bg-white border-gray-200 text-gray-700 hover:border-gray-300 hover:bg-gray-50"
                }`}
              >
                <Icon className={`h-4 w-4 ${isSelected ? "text-cyan-600" : "text-gray-500"}`} />
                <span className="font-medium text-sm">{category.title}</span>
                {isSelected && (
                  <span className="mr-1 flex h-5 w-5 items-center justify-center rounded-full bg-cyan-600 text-white text-xs">
                    {selectedCategories.indexOf(category.id) + 1}
                  </span>
                )}
              </button>
            )
          })}
        </div>
        
        {/* نمایش دسته‌بندی‌های انتخاب شده */}
        {selectedCategories.length > 0 && (
          <div className="flex flex-wrap items-center gap-2 p-3 bg-gray-50 rounded-lg border border-gray-100">
            <span className="text-sm text-gray-600">انتخاب شده:</span>
            {selectedCategories.map((categoryId) => {
              const category = categories.find(c => c.id === categoryId)
              if (!category) return null
              
              return (
                <div
                  key={categoryId}
                  className="flex items-center gap-1.5 px-3 py-1.5 bg-white border border-gray-200 rounded-lg"
                >
                  <category.icon className="h-3.5 w-3.5 text-gray-600" />
                  <span className="text-sm font-medium text-gray-700">{category.title}</span>
                  <button
                    onClick={() => handleCategoryClick(categoryId)}
                    className="p-0.5 hover:bg-gray-100 rounded"
                  >
                    <X className="h-3 w-3 text-gray-400 hover:text-gray-600" />
                  </button>
                </div>
              )
            })}
          </div>
        )}
      </div>

      {/* جستجو و فیلتر */}
      <div className="flex flex-col sm:flex-row gap-4 items-center justify-between">
        <div className="relative w-full sm:w-96">
          <Search className="absolute right-4 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
          <input
            type="text"
            placeholder="جستجوی نقشه‌های راه، مهارت‌ها یا موضوعات..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pr-11 pl-4 py-3 bg-white border border-gray-200 rounded-xl text-sm text-black placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-cyan-500/20 focus:border-cyan-500 transition-all text-right"
          />
        </div>
        <div className="flex items-center gap-2">
          <Filter className="h-4 w-4 text-gray-400" />
          <div className="flex gap-2">
            {["all", "trending", "beginner"].map((filter) => (
              <button
                key={filter}
                onClick={() => setSelectedFilter(filter)}
                className={`px-4 py-2 text-sm font-medium rounded-lg transition-all ${
                  selectedFilter === filter
                    ? "bg-black text-white"
                    : "bg-white text-gray-600 border border-gray-200 hover:border-gray-300"
                }`}
              >
                {filter === "all" ? "همه" : filter === "trending" ? "پرطرفدار" : "مناسب مبتدیان"}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* نتایج */}
      {filteredCategories.map((category) => (
        <section key={category.title} className="space-y-4">
          <div className="flex items-center gap-3">
            <div className="p-2.5 bg-cyan-500 rounded-xl">
              <category.icon className="h-5 w-5 text-white" />
            </div>
            <div>
              <h2 className="text-xl font-bold text-black text-right">{category.title}</h2>
              <p className="text-sm text-gray-500 text-right">
                {category.roadmaps.length} نقشه راه موجود است
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            {category.roadmaps.map((roadmap) => (
              <Link key={roadmap.slug} href={`/roadmap/${roadmap.slug}`} className="group block">
                <div className="relative h-full border border-gray-200 rounded-2xl p-6 bg-white hover:border-cyan-500 hover:shadow-lg hover:shadow-cyan-500/5 transition-all duration-300">
                  {/* پرطرفدار بودن */}
                  {roadmap.trending && (
                    <div className="absolute -top-2 -right-2 flex items-center gap-1 px-3 py-1 bg-black text-white text-xs font-medium rounded-full">
                      <TrendingUp className="h-3 w-3" />
                      پرطرفدار
                    </div>
                  )}

                  <div className="space-y-4">
                    {/* هدر */}
                    <div className="flex items-start justify-between gap-4">
                      <div className="flex-1">
                        <h3 className="text-lg font-semibold text-black group-hover:text-cyan-500 transition-colors flex items-center gap-2 justify-end">
                          {roadmap.title}
                          <ChevronRight className="h-4 w-4 opacity-0 translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all rotate-180" />
                        </h3>
                        <p className="text-sm text-gray-500 mt-1 line-clamp-2 text-right">{roadmap.description}</p>
                      </div>
                      <div className="flex items-center gap-1 px-2 py-1 bg-yellow-50 rounded-lg">
                        <Star className="h-3.5 w-3.5 text-yellow-500 fill-yellow-500" />
                        <span className="text-sm font-medium text-yellow-700">{roadmap.rating}</span>
                      </div>
                    </div>

                    {/* تگ‌های مهارت‌ها */}
                    <div className="flex flex-wrap gap-2">
                      {roadmap.skills.slice(0, 4).map((skill) => (
                        <span
                          key={skill}
                          className="px-2.5 py-1 bg-gray-100 text-gray-600 text-xs font-medium rounded-lg"
                        >
                          {skill}
                        </span>
                      ))}
                      {roadmap.skills.length > 4 && (
                        <span className="px-2.5 py-1 bg-gray-100 text-gray-400 text-xs font-medium rounded-lg">
                          {roadmap.skills.length - 4}+ بیشتر
                        </span>
                      )}
                    </div>

                    {/* ردیف آمار */}
                    <div className="flex items-center gap-4 pt-2 border-t border-gray-100">
                      <div className="flex items-center gap-1.5">
                        <BookOpen className="h-4 w-4 text-gray-400" />
                        <span className="text-sm text-gray-600">{roadmap.topics} موضوع</span>
                      </div>
                      <div className="flex items-center gap-1.5">
                        <Clock className="h-4 w-4 text-gray-400" />
                        <span className="text-sm text-gray-600">{roadmap.duration}</span>
                      </div>
                      <div className="flex items-center gap-1.5">
                        <Users className="h-4 w-4 text-gray-400" />
                        <span className="text-sm text-gray-600">{roadmap.learners}</span>
                      </div>
                    </div>

                    {/* نشانگر سطح سختی */}
                    <div className="flex items-center justify-between">
                      <span
                        className={`px-3 py-1.5 text-xs font-medium rounded-lg ${
                          difficultyColors[roadmap.difficulty] || "bg-gray-100 text-gray-600"
                        }`}
                      >
                        {roadmap.difficulty}
                      </span>
                      <span className="text-sm font-medium text-cyan-500 group-hover:underline">شروع یادگیری</span>
                    </div>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </section>
      ))}

      {filteredCategories.length === 0 && (
        <div className="text-center py-16">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-gray-100 rounded-full mb-4">
            <Search className="h-8 w-8 text-gray-400" />
          </div>
          <h3 className="text-lg font-semibold text-black mb-2">نقشه راهی یافت نشد</h3>
          <p className="text-gray-500">سعی کنید جستجو یا فیلترهای خود را تنظیم کنید</p>
        </div>
      )}
    </div>
  )
}