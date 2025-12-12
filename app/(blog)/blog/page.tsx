import { FeaturedPost } from "@/app/(blog)/_components/featured-post"
import { BlogCard } from "@/app/(blog)/_components/blog-card"
import { NewsletterSection } from "@/app/(blog)/_components/newsletter-section"
import { CategoriesSection } from "@/app/(blog)/_components/categories-section"
import { getFeaturedPosts, getRecentPosts } from "@/lib/blog-data"
import { ArrowRight } from "lucide-react"
import Link from "next/link"

export default function BlogHomePage() {
  const featuredPosts = getFeaturedPosts()
  const recentPosts = getRecentPosts(6)

  return (
    <div className="min-h-screen bg-background mt-10">

      <main>
        {/* بخش قهرمان */}
        <section className="py-16 md:py-24">
          <div className="container mx-auto px-4">
            <div className="max-w-3xl">
              <span className="text-accent font-medium text-sm tracking-wide uppercase">
                به <span className="text-cyan-500">خوش آمدید بلاگ مدرن</span> 
              </span>
              <h1 className="mt-4 text-4xl md:text-6xl lg:text-7xl font-bold text-foreground leading-[1.1] tracking-tight text-balance">
                ایده‌هایی که <span className="text-cyan-500">آینده</span> را شکل می‌دهند
              </h1>
              <p className="mt-6 text-lg md:text-xl text-muted-foreground max-w-xl leading-relaxed">
                مقالات <span className="text-cyan-500 font-medium">اندیشمندانه</span> در مورد فناوری، طراحی و زندگی مدرن. 
                دیدگاه‌های <span className="text-cyan-500 font-medium">تازه</span> و تحلیل‌های عمیق در مورد موضوعات مهم.
              </p>
            </div>
          </div>
        </section>

        {/* پست ویژه */}
        {featuredPosts[0] && (
          <section className="pb-20">
            <div className="container mx-auto px-4">
              <FeaturedPost post={featuredPosts[0]} />
            </div>
          </section>
        )}

        {/* مقالات اخیر */}
        <section id="articles" className="py-20 border-t border-border">
          <div className="container mx-auto px-4">
            <div className="flex items-end justify-between mb-12">
              <div>
                <span className="text-accent font-medium text-sm tracking-wide uppercase">آخرین‌ها</span>
                <h2 className="mt-2 text-3xl md:text-4xl font-bold text-foreground">
                  مقالات <span className="text-cyan-500">اخیر</span>
                </h2>
              </div>
              <Link
                href="/"
                className="hidden md:flex items-center gap-2 text-sm font-medium text-foreground hover:text-cyan-500 transition-colors group"
              >
                <span className="text-cyan-500">مشاهده همه</span> مقالات
                <ArrowRight className="h-4 w-4 text-cyan-500 group-hover:translate-x-0.5 transition-transform" />
              </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {recentPosts.map((post) => (
                <BlogCard key={post.slug} post={post} />
              ))}
            </div>

            <div className="mt-12 text-center md:hidden">
              <Link
                href="/"
                className="inline-flex items-center gap-2 text-sm font-medium text-foreground hover:text-cyan-500 transition-colors"
              >
                <span className="text-cyan-500">مشاهده همه</span> مقالات
                <ArrowRight className="h-4 w-4 text-cyan-500" />
              </Link>
            </div>
          </div>
        </section>


        {/* خبرنامه */}
        <NewsletterSection />
      </main>

    </div>
  )
}