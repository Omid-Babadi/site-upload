import { Button } from "@/components/ui/button"
import { Users, MessageCircle, Github, ExternalLink, Trophy, BookOpen, GitPullRequest, Star } from "lucide-react"
import Link from "next/link"

interface CommunityCardProps {
  title: string
}

export function CommunityCard({ title }: CommunityCardProps) {
  return (
    <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-white to-gray-50 shadow-[0_10px_20px_0_rgba(0,0,0,0.25)] before:absolute before:inset-y-0 before:left-0 before:w-3 before:bg-black/10 before:blur-lg">
      {/* پس‌زمینه تزئینی */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-cyan-500/5 rounded-full -translate-y-1/2 translate-x-1/2" />

      <div className="relative p-8 md:p-10">
        {/* هدر */}
        <div className="flex items-start justify-between mb-8">
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 bg-cyan-500/10 rounded-2xl flex items-center justify-center">
              <Users className="h-7 w-7 text-cyan-500" />
            </div>
            <div>
              <h3 className="text-2xl font-bold text-black">به جامعه بپیوندید</h3>
              <p className="text-gray-500">با سایر یادگیرندگان ارتباط برقرار کنید</p>
            </div>
          </div>
          <div className="hidden md:flex items-center gap-1">
            {[...Array(5)].map((_, i) => (
              <Star key={i} className="w-5 h-5 fill-cyan-500 text-cyan-500" />
            ))}
          </div>
        </div>

        {/* شبکه آمار */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          <div className="bg-white border border-gray-200 rounded-xl p-4 text-center">
            <div className="w-10 h-10 bg-cyan-500/10 rounded-xl flex items-center justify-center mx-auto mb-2">
              <Users className="w-5 h-5 text-cyan-500" />
            </div>
            <p className="text-2xl font-bold text-black">۴۸٫۲ هزار</p>
            <p className="text-xs text-gray-500">یادگیرندگان فعال</p>
          </div>
          <div className="bg-white border border-gray-200 rounded-xl p-4 text-center">
            <div className="w-10 h-10 bg-cyan-500/10 rounded-xl flex items-center justify-center mx-auto mb-2">
              <Trophy className="w-5 h-5 text-cyan-500" />
            </div>
            <p className="text-2xl font-bold text-black">۱۲٫۵ هزار</p>
            <p className="text-xs text-gray-500">تکمیل‌شده‌ها</p>
          </div>
          <div className="bg-white border border-gray-200 rounded-xl p-4 text-center">
            <div className="w-10 h-10 bg-cyan-500/10 rounded-xl flex items-center justify-center mx-auto mb-2">
              <MessageCircle className="w-5 h-5 text-cyan-500" />
            </div>
            <p className="text-2xl font-bold text-black">۳٫۸ هزار</p>
            <p className="text-xs text-gray-500">گفتگوها</p>
          </div>
          <div className="bg-white border border-gray-200 rounded-xl p-4 text-center">
            <div className="w-10 h-10 bg-cyan-500/10 rounded-xl flex items-center justify-center mx-auto mb-2">
              <GitPullRequest className="w-5 h-5 text-cyan-500" />
            </div>
            <p className="text-2xl font-bold text-black">۸۹۲</p>
            <p className="text-xs text-gray-500">مشارکت‌کنندگان</p>
          </div>
        </div>

        {/* توضیحات */}
        <p className="text-gray-500 mb-8 leading-relaxed max-w-2xl text-right">
          سوالی درباره نقشه راه {title} دارید؟ به جامعه ما از توسعه‌دهندگانی که با هم یاد می‌گیرند بپیوندید. پیشرفت خود را به اشتراک بگذارید، در چالش‌ها کمک بگیرید و در بهبود مسیرهای یادگیری برای همه مشارکت کنید.
        </p>

        {/* دکمه‌های CTA */}
        <div className="flex flex-col sm:flex-row gap-4">
          <Button asChild className="gap-2 bg-black text-white hover:bg-black/90 h-12 px-6">
            <Link href="#">
              <MessageCircle className="h-5 w-5" />
              پیوستن به جامعه دیسکورد
            </Link>
          </Button>
          <Button
            variant="outline"
            asChild
            className="gap-2 border-gray-200 hover:border-cyan-500 hover:text-cyan-500 bg-transparent h-12 px-6"
          >
            <Link href="#">
              <Github className="h-5 w-5" />
              گفتگوهای گیت‌هاب
            </Link>
          </Button>
          <Button
            variant="outline"
            asChild
            className="gap-2 border-gray-200 hover:border-cyan-500 hover:text-cyan-500 bg-transparent h-12 px-6"
          >
            <Link href="#">
              <BookOpen className="h-5 w-5" />
              مشاهده منابع
            </Link>
          </Button>
        </div>

        {/* تیزر جدول رهبران */}
        <div className="mt-8 pt-8 border-t border-gray-200">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="flex -space-x-3">
                {[...Array(4)].map((_, i) => (
                  <div
                    key={i}
                    className="w-10 h-10 rounded-full bg-gray-200 border-2 border-white flex items-center justify-center text-xs font-medium text-gray-500"
                  >
                    {String.fromCharCode(65 + i)}
                  </div>
                ))}
                <div className="w-10 h-10 rounded-full bg-cyan-500/10 border-2 border-white flex items-center justify-center text-xs font-medium text-cyan-600">
                  +۹۹
                </div>
              </div>
              <div>
                <p className="text-sm font-medium text-black text-right">برترین مشارکت‌کنندگان</p>
                <p className="text-xs text-gray-500 text-right">ببینید چه کسانی پیشتاز هستند</p>
              </div>
            </div>
            <Link
              href="#"
              className="flex items-center gap-2 text-sm font-medium text-cyan-500 hover:text-cyan-600 transition-colors"
            >
              مشاهده جدول رهبران
              <ExternalLink className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}