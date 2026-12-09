import { Badge } from "@/components/ui/badge"
import { Card, CardContent } from "@/components/ui/card"
import { skillsData } from "@/data/skills-data"
import AnimateInView from "./animate-in-view"

const Skills = () => {
  return (
    <section id="skills" className="bg-white py-20 dark:bg-slate-900 sm:py-24">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <AnimateInView className="mb-12">
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.18em] text-primary">Toolkit</p>
          <h2 className="text-3xl font-semibold tracking-tight text-slate-950 dark:text-white sm:text-4xl">
            Skills & expertise
          </h2>
        </AnimateInView>

        <div className="grid gap-5 md:grid-cols-3">
          {skillsData.map((category, index) => (
            <AnimateInView key={category.category} animation="fade-up" delay={index * 75}>
              <Card className="h-full rounded-2xl border-slate-200 shadow-sm dark:border-slate-800">
                <CardContent className="p-6 sm:p-7">
                  <h3 className="text-lg font-semibold text-slate-900 dark:text-white">{category.category}</h3>
                  <p className="mt-3 min-h-12 text-sm leading-6 text-slate-600 dark:text-slate-300">
                    {category.description}
                  </p>
                  <div className="mt-5 flex flex-wrap gap-2">
                    {category.skills.map((skill) => (
                      <Badge
                        key={skill}
                        variant="secondary"
                        className="rounded-full bg-slate-100 px-3 py-1 text-slate-700 dark:bg-slate-800 dark:text-slate-200"
                      >
                        {skill}
                      </Badge>
                    ))}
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

export default Skills
