import Link from "next/link"
import Image from "next/image"
import { ArrowUpRight } from "lucide-react"
import type { BlogPost } from "@/lib/blog-data"

interface BlogCardProps {
  post: BlogPost
  variant?: "default" | "compact"
}

export function BlogCard({ post, variant = "default" }: BlogCardProps) {
  if (variant === "compact") {
    return (
      <article className="group">
        <Link href={`/blog/${post.slug}`} className="flex gap-4">
          <div className="relative h-20 w-20 flex-shrink-0 overflow-hidden rounded-lg bg-muted">
            <Image
              src={post.image || "/placeholder.svg"}
              alt={post.title}
              fill
              className="object-cover transition-transform duration-300 group-hover:scale-105"
            />
            {/* افکت cyan overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-cyan-500/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
          </div>
          <div className="flex-1 min-w-0">
            <h3 className="font-semibold text-foreground text-sm line-clamp-2 group-hover:text-cyan-600 transition-colors">
              {post.title}
            </h3>
            <p className="text-xs text-cyan-500 mt-1">{post.readingTime}</p>
          </div>
        </Link>
      </article>
    )
  }

  return (
    <article className="group relative">
      {/* Border cyan هنگام هاور */}
      <div className="absolute -inset-2 border-2 border-transparent group-hover:border-cyan-200 rounded-xl transition-colors duration-300 pointer-events-none" />
      
      <Link href={`/blog/${post.slug}`} className="block relative z-10">
        <div className="relative aspect-[4/3] overflow-hidden rounded-xl bg-muted mb-4">
          <Image
            src={post.image || "/placeholder.svg"}
            alt={post.title}
            fill
            className="object-cover transition-transform duration-500 group-hover:scale-105"
          />
          
          {/* Overlay cyan هنگام هاور */}
          <div className="absolute inset-0 bg-gradient-to-t from-cyan-900/20 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
          
          <div className="absolute top-3 left-3">
            <span className="px-2.5 py-1 bg-cyan-500 text-white text-xs font-medium rounded-full shadow-lg shadow-cyan-500/20">
              {post.category}
            </span>
          </div>
          
          <div className="absolute top-3 right-3 h-8 w-8 rounded-full bg-cyan-50/90 backdrop-blur-sm flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300 group-hover:scale-110">
            <ArrowUpRight className="h-4 w-4 text-cyan-600" />
          </div>
        </div>

        <div className="space-y-3">
          <div className="flex items-center gap-2 text-xs text-muted-foreground">
            <time dateTime={post.publishedAt} className="group-hover:text-cyan-500 transition-colors">
              {new Date(post.publishedAt).toLocaleDateString("en-US", {
                month: "short",
                day: "numeric",
              })}
            </time>
            <span>·</span>
            <span className="text-cyan-500 font-medium">{post.readingTime}</span>
          </div>

          <h3 className="font-semibold text-foreground text-lg leading-snug group-hover:text-cyan-600 transition-colors line-clamp-2">
            {post.title}
          </h3>

          <p className="text-muted-foreground text-sm line-clamp-2">
            {post.excerpt}
          </p>

          <div className="flex items-center gap-2 pt-2">
            <div className="relative">
              <Image
                src={post.author.avatar || "/placeholder.svg"}
                alt={post.author.name}
                width={28}
                height={28}
                className="rounded-full border-2 border-transparent group-hover:border-cyan-400 transition-colors"
              />
              {/* دایره cyan کوچک */}
              <div className="absolute -bottom-1 -right-1 w-2 h-2 bg-cyan-500 rounded-full" />
            </div>
            <span className="text-sm text-foreground font-medium group-hover:text-cyan-600 transition-colors">
              {post.author.name}
            </span>
          </div>
        </div>
      </Link>
    </article>
  )
}