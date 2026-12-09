import { notFound } from "next/navigation"
import Link from "next/link"
import { ArrowLeft, MapPin } from "lucide-react"
import Navbar from "@/components/navbar"
import Footer from "@/components/footer"
import { blogPosts } from "@/data/blog-posts"

export default async function BlogPostPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const post = blogPosts.find((entry) => entry.slug === slug)

  if (!post) {
    notFound()
  }

  return (
    <main className="min-h-screen bg-[#fffaf0] text-slate-900 dark:bg-slate-950 dark:text-white">
      <Navbar />
      <article className="mx-auto max-w-4xl px-5 pb-20 pt-28 sm:px-8 sm:pt-36">
        <Link
          href="/blog"
          className="inline-flex items-center gap-2 text-sm font-medium text-slate-600 transition-colors hover:text-primary dark:text-slate-300"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to journal
        </Link>
        <div className="mt-8">
          <p className="text-sm font-semibold uppercase tracking-[0.16em] text-primary">
            {post.category}
          </p>
          <h1 className="mt-3 break-words text-2xl font-semibold leading-tight tracking-tight sm:text-5xl">
            {post.title}
          </h1>
          <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-slate-500 dark:text-slate-400">
            {post.date && <span>{post.date}</span>}
            {post.location && (
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="h-4 w-4" />
                {post.location}
              </span>
            )}
          </div>
        </div>
        <img
          src={post.coverImage}
          alt={post.coverImageAlt}
          className="mt-8 max-h-[34rem] w-full rounded-[2rem] bg-slate-100 object-cover dark:bg-slate-800"
        />
        <div className="mx-auto mt-10 max-w-3xl space-y-6">
          {post.content.map((paragraph, index) => (
            <p key={index} className="text-lg leading-8 text-slate-700 dark:text-slate-300">
              {paragraph}
            </p>
          ))}
        </div>
        {post.gallery && post.gallery.length > 0 && (
          <div className="mt-12 grid gap-4 sm:grid-cols-2">
            {post.gallery.map((image) => (
              <img
                key={image.src}
                src={image.src}
                alt={image.alt}
                className="h-72 w-full rounded-2xl bg-slate-100 object-cover dark:bg-slate-800"
              />
            ))}
          </div>
        )}
      </article>
      <Footer />
    </main>
  )
}
