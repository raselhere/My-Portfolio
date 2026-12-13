import { Badge } from "@/components/ui/badge"
import { Card, CardContent } from "@/components/ui/card"
import { experienceData } from "@/data/experience-data"
import AnimateInView from "./animate-in-view"

const Experience = () => {
  return (
    <section id="experience" className="bg-slate-50 py-20 dark:bg-slate-950 sm:py-24">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <AnimateInView className="mb-12">
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.18em] text-primary">Career</p>
          <h2 className="text-3xl font-semibold tracking-tight text-slate-950 dark:text-white sm:text-4xl">
            Professional experience
          </h2>
        </AnimateInView>

        <div className="space-y-5">
          {experienceData.map((experience, index) => (
            <AnimateInView key={experience.company} animation="fade-up" delay={index * 75}>
              <Card className="overflow-hidden rounded-2xl border-slate-200 shadow-sm transition-shadow hover:shadow-md dark:border-slate-800">
                <CardContent className="grid gap-5 p-6 sm:p-7 md:grid-cols-[220px_minmax(0,1fr)]">
                  <div>
                    <Badge variant="secondary" className="mb-3 rounded-full bg-primary/10 text-primary">
                      {experience.period}
                    </Badge>
                    <h3 className="font-semibold">
                      <a
                        href={experience.companyUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-slate-900 transition-colors hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary dark:text-white"
                      >
                        {experience.company}
                      </a>
                    </h3>
                    <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">{experience.location}</p>
                  </div>

                  <div className="border-t border-slate-200 pt-5 dark:border-slate-700 md:border-l md:border-t-0 md:pl-7 md:pt-0">
                    <h4 className="text-lg font-semibold text-slate-900 dark:text-white">{experience.title}</h4>
                    <p className="mt-2 leading-7 text-slate-600 dark:text-slate-300">{experience.description}</p>
                    {experience.achievements && (
                      <ul className="mt-4 space-y-2 text-sm leading-6 text-slate-600 dark:text-slate-300">
                        {experience.achievements.map((achievement) => (
                          <li key={achievement} className="flex gap-2">
                            <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
                            <span>{achievement}</span>
                          </li>
                        ))}
                      </ul>
                    )}
                    {experience.technologies && (
                      <div className="mt-5 flex flex-wrap gap-2">
                        {experience.technologies.map((technology) => (
                          <Badge
                            key={technology}
                            variant="secondary"
                            className="rounded-full bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-200"
                          >
                            {technology}
                          </Badge>
                        ))}
                      </div>
                    )}
                  </div>
                </CardContent>
              </Card>
            </AnimateInView>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Experience
