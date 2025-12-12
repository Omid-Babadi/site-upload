import Link from "next/link"
import Image from "next/image"
import { ArrowUpRight } from "lucide-react"
import type { BlogPost } from "@/lib/blog-data"

interface FeaturedPostProps {
  post: BlogPost
}

export function FeaturedPost({ post }: FeaturedPostProps) {
  return (
    <article className="group relative">
      <Link href={`/blog/${post.slug}`} className="block">
        <div className="relative aspect-[16/9] md:aspect-[21/9] overflow-hidden rounded-2xl bg-muted">
          <Image
            src={post.image || "/placeholder.svg"}
            alt={post.title}
            fill
            className="object-cover transition-transform duration-500 group-hover:scale-105"
            priority
          />
          {/* Cyan gradient overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-cyan-900/30 via-cyan-500/10 to-transparent" />
          
          {/* Cyan border effect on hover */}
          <div className="absolute inset-0 border-2 border-transparent group-hover:border-cyan-400/30 transition-colors duration-300 rounded-2xl" />

          <div className="absolute bottom-0 left-0 right-0 p-6 md:p-10">
            <div className="flex items-center gap-3 mb-4">
              {/* Cyan category badge */}
              <span className="px-3 py-1 bg-cyan-500 text-white text-xs font-medium rounded-full">
                {post.category}
              </span>
              <span className="text-cyan-100/90 text-sm">{post.readingTime}</span>
            </div>

            <h2 className="text-2xl md:text-4xl lg:text-5xl font-bold text-white max-w-4xl leading-tight text-balance">
              {post.title}
              {/* Cyan text gradient effect */}
              <span className="bg-gradient-to-r from-cyan-400 to-blue-400 bg-clip-text text-transparent">
                {/* Add emphasis to last word or specific part */}
              </span>
            </h2>

            <p className="mt-4 text-cyan-50/80 text-sm md:text-base max-w-2xl line-clamp-2 hidden md:block">
              {post.excerpt}
            </p>

            <div className="flex items-center gap-3 mt-6">
              <Image
                src={post.author.avatar || "/placeholder.svg"}
                alt={post.author.name}
                width={40}
                height={40}
                className="rounded-full border-2 border-cyan-400/30"
              />
              <div>
                <p className="text-cyan-100 font-medium text-sm">{post.author.name}</p>
                <p className="text-cyan-200/60 text-xs">
                  {new Date(post.publishedAt).toLocaleDateString("en-US", {
                    month: "long",
                    day: "numeric",
                    year: "numeric",
                  })}
                </p>
              </div>
            </div>
          </div>

          <div className="absolute top-6 right-6 h-12 w-12 rounded-full bg-cyan-500/30 backdrop-blur-sm flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300 group-hover:scale-110">
            <ArrowUpRight className="h-5 w-5 text-cyan-50" />
          </div>
          
          {/* Cyan corner accent */}
          <div className="absolute top-0 left-0 w-16 h-16 overflow-hidden">
            <div className="absolute top-[-24px] left-[-24px] w-12 h-12 bg-cyan-500 rotate-45" />
          </div>
        </div>
      </Link>
    </article>
  )
}