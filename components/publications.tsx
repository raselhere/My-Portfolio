import { Badge } from "@/components/ui/badge"
import { Card, CardContent } from "@/components/ui/card"
import { publicationsData } from "@/data/publications-data"
import AnimateInView from "./animate-in-view"

const Publications = () => {
  return (
    <section id="publications" className="bg-slate-50 py-20 dark:bg-slate-950 sm:py-24">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <AnimateInView className="mb-12">
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.18em] text-primary">Research</p>
          <h2 className="text-3xl font-semibold tracking-tight text-slate-950 dark:text-white sm:text-4xl">
            Publication
          </h2>
        </AnimateInView>

        <div className="max-w-4xl space-y-5">
          {publicationsData.map((publication) => (
            <AnimateInView key={publication.title} animation="fade-up">
              <Card className="rounded-2xl border-slate-200 shadow-sm dark:border-slate-800">
                <CardContent className="p-6 sm:p-8">
                  <Badge variant="secondary" className="rounded-full bg-primary/10 text-primary">
                    {publication.status}
                  </Badge>
                  <h3 className="mt-4 text-xl font-semibold leading-snug text-slate-900 dark:text-white sm:text-2xl">
                    {publication.title}
                  </h3>
                  <p className="mt-3 text-sm leading-6 text-slate-500 dark:text-slate-400">
                    {publication.authors}
                  </p>
                  <p className="mt-5 max-w-3xl leading-7 text-slate-600 dark:text-slate-300">
                    {publication.description}
                  </p>
                </CardContent>
              </Card>
            </AnimateInView>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Publications
