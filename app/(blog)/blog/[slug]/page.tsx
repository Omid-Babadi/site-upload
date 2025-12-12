import { notFound } from "next/navigation"
import Image from "next/image"
import Link from "next/link"
import { ArrowLeft, Clock, Calendar, Share2, Bookmark } from "lucide-react"
import { BlogCard } from "@/app/(blog)/_components/blog-card"
import { NewsletterSection } from "@/app/(blog)/_components/newsletter-section"
import { getBlogPost, getRelatedPosts, blogPosts } from "@/lib/blog-data"
import type { Metadata } from "next"

interface BlogPostPageProps {
  params: Promise<{ slug: string }>
}

export async function generateStaticParams() {
  return blogPosts.map((post) => ({
    slug: post.slug,
  }))
}

export async function generateMetadata({ params }: BlogPostPageProps): Promise<Metadata> {
  const { slug } = await params
  const post = getBlogPost(slug)

  if (!post) {
    return {
      title: "مطلب یافت نشد",
    }
  }

  return {
    title: `${post.title} | وبلاگ مدرن`,
    description: post.excerpt,
    keywords: [post.category, "وبلاگ", "مقاله"],
    authors: [{ name: post.author.name }],
    openGraph: {
      title: post.title,
      description: post.excerpt,
      type: "article",
      publishedTime: post.publishedAt,
      authors: [post.author.name],
      images: [{ url: post.image, alt: post.title }],
    },
    twitter: {
      card: "summary_large_image",
      title: post.title,
      description: post.excerpt,
      images: [post.image],
    },
  }
}

export default async function BlogPostPage({ params }: BlogPostPageProps) {
  const { slug } = await params
  const post = getBlogPost(slug)

  if (!post) {
    notFound()
  }

  const relatedPosts = getRelatedPosts(slug, 3)

  return (
    <div className="min-h-screen bg-background  mt-10">
      <main>
        {/* Article Header */}
        <article>
          <header className="py-12 md:py-20 relative overflow-hidden">
            {/* Background Gradient */}
            <div className="absolute inset-0 bg-gradient-to-b from-cyan-50/20 to-transparent pointer-events-none" />
            
            <div className="container mx-auto px-4 relative">
              <div className="max-w-3xl mx-auto">
                <Link
                  href="/"
                  className="inline-flex items-center gap-2 text-sm text-cyan-600 hover:text-cyan-700 transition-colors mb-8 group"
                >
                  <ArrowLeft className="h-4 w-4 group-hover:-translate-x-1 transition-transform" />
                  بازگشت به مقالات
                </Link>

                <div className="flex items-center gap-3 mb-6">
                  <span className="px-3 py-1 bg-cyan-500 text-white text-xs font-medium rounded-full shadow-lg shadow-cyan-500/20">
                    {post.category}
                  </span>
                </div>

                <h1 className="text-3xl md:text-5xl lg:text-6xl font-bold text-foreground leading-tight text-balance">
                  {post.title}
                </h1>

                <p className="mt-6 text-lg md:text-xl text-muted-foreground leading-relaxed">
                  {post.excerpt}
                </p>

                <div className="mt-8 flex flex-wrap items-center gap-6 pb-8 border-b border-cyan-200/50">
                  <div className="flex items-center gap-3">
                    <div className="relative">
                      <Image
                        src={post.author.avatar || "/placeholder.svg"}
                        alt={post.author.name}
                        width={48}
                        height={48}
                        className="rounded-full border-2 border-cyan-200"
                      />
                      <div className="absolute -bottom-1 -right-1 w-3 h-3 bg-cyan-500 rounded-full border-2 border-white" />
                    </div>
                    <div>
                      <p className="font-medium text-foreground">{post.author.name}</p>
                      <p className="text-sm text-cyan-600">{post.author.role}</p>
                    </div>
                  </div>

                  <div className="flex items-center gap-4 text-sm text-muted-foreground">
                    <div className="flex items-center gap-1.5 text-cyan-600">
                      <Calendar className="h-4 w-4" />
                      <time dateTime={post.publishedAt}>
                        {new Date(post.publishedAt).toLocaleDateString("fa-IR", {
                          year: "numeric",
                          month: "long",
                          day: "numeric",
                        })}
                      </time>
                    </div>
                    <div className="flex items-center gap-1.5 text-cyan-600">
                      <Clock className="h-4 w-4" />
                      <span className="font-medium">{post.readingTime}</span>
                    </div>
                  </div>

                  <div className="flex items-center gap-2 ml-auto">
                    <button 
                      className="h-9 w-9 rounded-full border border-cyan-200 flex items-center justify-center text-cyan-600 hover:text-white hover:bg-cyan-500 transition-all duration-300"
                      title="اشتراک‌گذاری مقاله"
                    >
                      <Share2 className="h-4 w-4" />
                    </button>
                    <button 
                      className="h-9 w-9 rounded-full border border-cyan-200 flex items-center justify-center text-cyan-600 hover:text-white hover:bg-cyan-500 transition-all duration-300"
                      title="ذخیره مقاله"
                    >
                      <Bookmark className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </header>

          {/* Featured Image */}
          <div className="container mx-auto px-4 mb-12">
            <div className="relative aspect-[21/9] max-w-5xl mx-auto overflow-hidden rounded-2xl bg-muted border-2 border-cyan-100">
              <Image 
                src={post.image || "/placeholder.svg"} 
                alt={post.title} 
                fill 
                className="object-cover" 
                priority 
              />
              {/* Cyan Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-cyan-900/10 via-transparent to-transparent" />
            </div>
          </div>

          {/* Article Content */}
          <div className="container mx-auto px-4 pb-20">
            <div
              className="max-w-3xl mx-auto prose prose-lg prose-neutral
                prose-headings:text-foreground prose-headings:font-bold
                prose-h2:text-2xl prose-h2:mt-12 prose-h2:mb-4 prose-h2:text-cyan-700
                prose-h3:text-xl prose-h3:mt-8 prose-h3:mb-3 prose-h3:text-cyan-600
                prose-p:text-muted-foreground prose-p:leading-relaxed
                prose-a:text-cyan-600 prose-a:no-underline hover:prose-a:text-cyan-700 hover:prose-a:underline
                prose-strong:text-cyan-700 prose-strong:font-semibold
                prose-ul:text-muted-foreground prose-ol:text-muted-foreground
                prose-li:marker:text-cyan-500
                prose-blockquote:border-l-4 prose-blockquote:border-cyan-300 prose-blockquote:bg-cyan-50/50 prose-blockquote:py-2 prose-blockquote:px-6
                prose-code:text-cyan-700 prose-code:bg-cyan-50 prose-code:px-1.5 prose-code:py-0.5 prose-code:rounded
                prose-pre:bg-cyan-950 prose-pre:border prose-pre:border-cyan-800"
              dangerouslySetInnerHTML={{ __html: post.content }}
            />
          </div>

          {/* Author Bio */}
          <div className="container mx-auto px-4 pb-20">
            <div className="max-w-3xl mx-auto">
              <div className="p-8 rounded-2xl bg-gradient-to-r from-cyan-50/50 to-white border border-cyan-200 shadow-lg shadow-cyan-100/50">
                <div className="flex flex-col sm:flex-row gap-6">
                  <div className="relative">
                    <Image
                      src={post.author.avatar || "/placeholder.svg"}
                      alt={post.author.name}
                      width={80}
                      height={80}
                      className="rounded-full border-4 border-cyan-100"
                    />
                    <div className="absolute -top-1 -right-1 w-6 h-6 bg-cyan-500 rounded-full flex items-center justify-center">
                      <span className="text-xs text-white">✍️</span>
                    </div>
                  </div>
                  <div>
                    <p className="text-sm text-cyan-500 font-medium mb-1">نوشته‌شده توسط</p>
                    <h3 className="text-xl font-bold text-foreground">{post.author.name}</h3>
                    <p className="text-muted-foreground mt-2">
                      {post.author.role} مشتاق به اشتراک‌گذاری دانش و ساخت تجربه‌های دیجیتال استثنایی. 
                      <span className="text-cyan-600 font-medium"> همیشه در حال یادگیری، همیشه در حال خلق.</span>
                    </p>
                    
                    {/* Social Links */}
                    <div className="flex gap-3 mt-4">
                      <button className="text-cyan-600 hover:text-cyan-700 transition-colors">
                        <span className="text-sm font-medium">مقالات بیشتر از {post.author.name}</span>
                        <span className="mr-2 text-cyan-500">→</span>
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </article>

        {/* Related Posts */}
        {relatedPosts.length > 0 && (
          <section className="py-20 border-t border-cyan-200/50 bg-gradient-to-b from-white to-cyan-50/30">
            <div className="container mx-auto px-4">
              <div className="mb-12">
                <span className="text-cyan-500 font-medium text-sm tracking-wide uppercase">ادامه مطالعه</span>
                <h2 className="mt-2 text-3xl md:text-4xl font-bold text-foreground">
                  مقالات <span className="text-cyan-600">مرتبط</span>
                </h2>
                <p className="mt-2 text-muted-foreground">
                  این مقالات هم ممکن است برای شما جالب باشند
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                {relatedPosts.map((post) => (
                  <BlogCard key={post.slug} post={post} />
                ))}
              </div>
              
              {/* Back to Home Button */}
              <div className="text-center mt-12">
                <Link
                  href="/"
                  className="inline-flex items-center gap-2 px-6 py-3 bg-cyan-500 hover:bg-cyan-600 text-white font-medium rounded-lg transition-colors shadow-lg shadow-cyan-200"
                >
                  مشاهده همه مقالات
                  <ArrowLeft className="h-4 w-4" />
                </Link>
              </div>
            </div>
          </section>
        )}

        {/* Newsletter */}
        <NewsletterSection />
      </main>

    </div>
  )
}