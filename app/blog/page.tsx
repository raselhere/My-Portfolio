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

const featuredPhotos = [
  {
    src: "/images/blog/sunset-shore-portrait.jpg",
    alt: "A quiet moment by the water at sunset in Cox's Bazar",
    place: "Cox's Bazar",
  },
  {
    src: "/images/blog/bandarban-hills-at-dusk.jpg",
    alt: "Clouds over Bandarban's green hills in the evening light",
    place: "Bandarban",
  },
  {
    src: "/images/blog/coastal-sunset.jpg",
    alt: "A vivid sunset over the sea in Cox's Bazar",
    place: "Cox's Bazar",
  },
  {
    src: "/images/blog/bandarban-sunset-ride.jpg",
    alt: "Two people watching sunset from a Bandarban hilltop",
    place: "Bandarban",
  },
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
      <section className="overflow-hidden bg-[#fffaf0] pb-6 pt-20 dark:bg-slate-950 sm:pb-14 sm:pt-28">
        <div className="mx-auto grid max-w-6xl items-center gap-8 px-5 sm:px-8 md:grid-cols-[1.1fr_0.9fr] md:gap-10">
          <div className="min-w-0">
            <Link
              href="/"
              className="mb-5 inline-flex items-center gap-2 text-sm font-medium text-slate-600 transition-colors hover:text-primary dark:text-slate-300"
            >
              <ArrowLeft className="h-4 w-4" />
              Back to portfolio
            </Link>
            <Badge className="whitespace-nowrap rounded-full border-0 bg-amber-200 px-3 py-1 text-xs text-amber-950 hover:bg-amber-200 sm:px-4 sm:text-sm">
              A PERSONAL JOURNAL
            </Badge>
            <h1 className="mt-3 max-w-2xl text-2xl font-semibold leading-tight tracking-tight sm:mt-4 sm:text-6xl">
              A little life <span className="text-rose-600">outside</span> the laptop.
            </h1>
            <p className="mt-3 max-w-xl text-sm leading-6 text-slate-600 dark:text-slate-300 sm:mt-4 sm:text-lg sm:leading-8">
              Travel notes, photo diaries, favorite places, and small moments worth keeping.
            </p>
            <div className="mt-4 flex flex-wrap gap-1.5 sm:mt-5 sm:gap-2">
              {journalThemes.map(({ label, icon: Icon, className }) => (
                <span
                  key={label}
                  className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1.5 text-xs font-medium sm:gap-2 sm:px-3 sm:py-2 sm:text-sm ${className}`}
                >
                  <Icon className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
                  {label}
                </span>
              ))}
            </div>
          </div>

          <div className="relative mx-auto w-full max-w-md">
            <div className="absolute -left-4 top-4 h-20 w-20 rounded-full bg-amber-200/80 blur-2xl" />
            <div className="absolute -right-4 bottom-2 h-24 w-24 rounded-full bg-rose-200/80 blur-2xl" />
            <div className="relative rotate-[-1deg] rounded-[1.5rem] border border-amber-100 bg-white p-3 shadow-xl shadow-amber-900/10 dark:border-slate-700 dark:bg-slate-900 sm:p-4">
              <div className="grid grid-cols-2 gap-2.5 sm:gap-3">
                {featuredPhotos.map((photo) => (
                  <figure key={photo.src} className="group relative aspect-[4/3] overflow-hidden rounded-xl bg-slate-100 dark:bg-slate-800">
                    <img
                      src={photo.src}
                      alt={photo.alt}
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/75 to-transparent px-1.5 pb-1.5 pt-6 text-[9px] font-semibold leading-tight text-white sm:px-3 sm:pb-2.5 sm:pt-8 sm:text-xs">
                      {photo.place}
                    </figcaption>
                  </figure>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-white py-8 dark:bg-slate-900 sm:py-14">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <div className="mb-6">
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-primary">Explore by place</p>
            <h2 className="mt-1 text-3xl font-semibold tracking-tight sm:text-4xl">
              Travel places
            </h2>
            <p className="mt-2 max-w-xl leading-7 text-slate-600 dark:text-slate-300">
              Browse stories and snapshots grouped by destination.
            </p>
          </div>

          {blogPosts.length > 0 ? (
            <>
              <nav className="mb-6 flex flex-nowrap gap-3 overflow-x-auto pb-1" aria-label="Travel places">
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
              <div className="grid gap-5 sm:grid-cols-2">
                {travelPlaces.map(({ place, posts, id }) => (
                  <div key={id} id={id} className="min-w-0 scroll-mt-24">
                    <h3 className="mb-3 flex items-center gap-2 text-xl font-semibold text-slate-900 dark:text-white">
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
                            <CardContent className="p-4">
                              <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-slate-500 dark:text-slate-400">
                                {post.date && <span>{post.date}</span>}
                                {post.date && <span aria-hidden="true">·</span>}
                                <span>{post.category}</span>
                              </div>
                              <h4 className="mt-2 text-xl font-semibold text-slate-900 group-hover:text-primary dark:text-white">
                                {post.title}
                              </h4>
                              <p className="mt-1.5 line-clamp-3 text-sm leading-6 text-slate-600 dark:text-slate-300">
                                {post.excerpt}
                              </p>
                              <span className="mt-3 inline-flex items-center gap-1 text-sm font-semibold text-primary">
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
