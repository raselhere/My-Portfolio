import { Badge } from "@/components/ui/badge"
import { Card, CardContent } from "@/components/ui/card"
import { blogPosts } from "@/data/blog-posts"
import { ArrowLeft, Camera, Compass, MapPin, Sparkles } from "lucide-react"
import Link from "next/link"
import Footer from "@/components/footer"
import Navbar from "@/components/navbar"

const journalThemes = [
  { label: "Travel notes", icon: Compass, className: "bg-amber-100 text-amber-800" },
  { label: "Photo diaries", icon: Camera, className: "bg-rose-100 text-rose-800" },
  { label: "Little moments", icon: Sparkles, className: "bg-violet-100 text-violet-800" },
]

const postsByPlace = blogPosts.reduce<Record<string, typeof blogPosts>>((groups, post) => {
  const place = post.location ?? "More places"
  groups[place] = [...(groups[place] ?? []), post]
  return groups
}, {})

const travelPlaces = Object.entries(postsByPlace).map(([place, posts]) => ({
  place,
  posts,
  id: `place-${place.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "")}`,
}))

export default function BlogPage() {
  return (
    <main className="min-h-screen bg-[#fffaf0] text-slate-900 dark:bg-slate-950 dark:text-white">
      <Navbar />
      <section className="overflow-hidden bg-[#fffaf0] pb-16 pt-28 dark:bg-slate-950 sm:pb-24 sm:pt-36">
        <div className="mx-auto grid max-w-6xl items-center gap-12 px-5 sm:px-8 md:grid-cols-[1.1fr_0.9fr]">
          <div className="min-w-0">
            <Link
              href="/"
              className="mb-8 inline-flex items-center gap-2 text-sm font-medium text-slate-600 transition-colors hover:text-primary dark:text-slate-300"
            >
              <ArrowLeft className="h-4 w-4" />
              Back to portfolio
            </Link>
            <Badge className="rounded-full border-0 bg-amber-200 px-4 py-1 text-amber-950 hover:bg-amber-200">
              A PERSONAL JOURNAL
            </Badge>
            <h1 className="mt-5 max-w-2xl text-4xl font-semibold leading-tight tracking-tight sm:text-6xl">
              A little life <span className="text-rose-600">outside</span> the laptop.
            </h1>
            <p className="mt-5 max-w-xl text-lg leading-8 text-slate-600 dark:text-slate-300">
              Travel notes, photo diaries, favorite places, and small moments worth keeping.
            </p>
            <div className="mt-7 flex flex-wrap gap-2">
              {journalThemes.map(({ label, icon: Icon, className }) => (
                <span
                  key={label}
                  className={`inline-flex items-center gap-2 rounded-full px-3 py-2 text-sm font-medium ${className}`}
                >
                  <Icon className="h-4 w-4" />
                  {label}
                </span>
              ))}
            </div>
          </div>

          <div className="relative mx-auto w-full max-w-md">
            <div className="absolute -left-5 top-6 h-24 w-24 rounded-full bg-amber-200/80 blur-2xl" />
            <div className="absolute -right-4 bottom-3 h-28 w-28 rounded-full bg-rose-200/80 blur-2xl" />
            <div className="relative rotate-[-2deg] rounded-[2rem] border border-amber-100 bg-white p-5 shadow-xl shadow-amber-900/10 dark:border-slate-700 dark:bg-slate-900">
              <div className="flex items-center justify-between border-b border-dashed border-slate-200 pb-4 dark:border-slate-700">
                <span className="text-sm font-semibold text-slate-700 dark:text-slate-200">The little things</span>
                <Sparkles className="h-5 w-5 text-rose-500" />
              </div>
              <div className="mt-4 grid grid-cols-2 gap-3">
                <div className="flex h-36 flex-col justify-between rounded-2xl bg-amber-100 p-4 text-amber-950">
                  <Compass className="h-6 w-6" />
                  <span className="text-sm font-semibold">New places</span>
                </div>
                <div className="mt-5 flex h-36 flex-col justify-between rounded-2xl bg-rose-100 p-4 text-rose-950">
                  <Camera className="h-6 w-6" />
                  <span className="text-sm font-semibold">Good light</span>
                </div>
                <div className="col-span-2 flex items-center gap-3 rounded-2xl bg-violet-100 p-4 text-violet-950">
                  <MapPin className="h-5 w-5 shrink-0" />
                  <span className="text-sm font-medium">A place for stories, snapshots & everyday adventures</span>
                </div>
              </div>
              <p className="mt-4 text-right text-xs font-medium uppercase tracking-[0.16em] text-slate-400">
                Notes from Rasel
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-white py-16 dark:bg-slate-900 sm:py-20">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <div className="mb-9">
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-primary">Explore by place</p>
            <h2 className="mt-2 text-3xl font-semibold tracking-tight sm:text-4xl">
              Travel places
            </h2>
            <p className="mt-3 max-w-xl leading-7 text-slate-600 dark:text-slate-300">
              Browse stories and snapshots grouped by destination.
            </p>
          </div>

          {blogPosts.length > 0 ? (
            <>
              <nav className="mb-9 flex flex-nowrap gap-3 overflow-x-auto pb-2" aria-label="Travel places">
                {travelPlaces.map(({ place, id }) => (
                  <a
                    key={id}
                    href={`#${id}`}
                    className="whitespace-nowrap rounded-full border border-amber-200 bg-amber-50 px-4 py-2 text-sm font-medium text-slate-800 transition-colors hover:bg-amber-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100 dark:hover:bg-slate-700"
                  >
                    {place}
                  </a>
                ))}
              </nav>
              <div className="grid gap-8 sm:grid-cols-2">
                {travelPlaces.map(({ place, posts, id }) => (
                  <div key={id} id={id} className="min-w-0 scroll-mt-24">
                    <h3 className="mb-5 flex items-center gap-2 text-xl font-semibold text-slate-900 dark:text-white">
                      <MapPin className="h-5 w-5 text-primary" />
                      {place}
                    </h3>
                    <div className="grid gap-5">
                      {posts.map((post) => (
                        <Link key={post.slug} href={`/blog/${post.slug}`} className="group min-w-0">
                          <Card className="h-full overflow-hidden rounded-2xl border-slate-200 transition-shadow group-hover:shadow-lg dark:border-slate-800">
                            <div className="aspect-[4/3] overflow-hidden bg-slate-100 dark:bg-slate-800">
                              <img
                                src={post.coverImage}
                                alt={post.coverImageAlt}
                                className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                              />
                            </div>
                            <CardContent className="p-5">
                              <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-slate-500 dark:text-slate-400">
                                {post.date && <span>{post.date}</span>}
                                {post.date && <span aria-hidden="true">·</span>}
                                <span>{post.category}</span>
                              </div>
                              <h4 className="mt-3 text-xl font-semibold text-slate-900 group-hover:text-primary dark:text-white">
                                {post.title}
                              </h4>
                              <p className="mt-2 line-clamp-3 text-sm leading-6 text-slate-600 dark:text-slate-300">
                                {post.excerpt}
                              </p>
                              <span className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-primary">
                                View Clicks <ArrowLeft className="h-4 w-4 rotate-180" />
                              </span>
                            </CardContent>
                          </Card>
                        </Link>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </>
          ) : (
            <Card className="overflow-hidden rounded-[2rem] border-dashed border-2 border-amber-200 bg-[#fffaf0] shadow-none dark:border-slate-700 dark:bg-slate-950">
              <CardContent className="flex flex-col items-center px-6 py-14 text-center sm:px-10 sm:py-20">
                <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-rose-100 text-rose-600">
                  <Camera className="h-8 w-8" />
                </div>
                <p className="mt-6 text-sm font-semibold uppercase tracking-[0.18em] text-primary">
                  The journal is ready
                </p>
                <h3 className="mt-2 text-2xl font-semibold tracking-tight text-slate-900 dark:text-white">
                  First story goes here.
                </h3>
                <p className="mt-3 max-w-lg leading-7 text-slate-600 dark:text-slate-300">
                  This space is ready for travel stories, favorite photos, food finds, and everyday adventures. Stories and pictures will appear here as they are added.
                </p>
                <Link
                  href="/"
                  className="mt-7 inline-flex items-center gap-2 rounded-full bg-slate-900 px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-slate-700 dark:bg-white dark:text-slate-900 dark:hover:bg-slate-200"
                >
                  <ArrowLeft className="h-4 w-4" />
                  Back to portfolio
                </Link>
              </CardContent>
            </Card>
          )}
        </div>
      </section>
      <Footer />
    </main>
  )
}
