import { Card, CardContent } from "@/components/ui/card"
import { educationData } from "@/data/education-data"
import AnimateInView from "./animate-in-view"

const Education = () => {
  return (
    <section id="education" className="bg-white py-20 dark:bg-slate-900 sm:py-24">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <AnimateInView className="mb-12">
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.18em] text-primary">Education</p>
          <h2 className="text-3xl font-semibold tracking-tight text-slate-950 dark:text-white sm:text-4xl">
            Academic background
          </h2>
        </AnimateInView>

        <div className="max-w-4xl space-y-5">
          {educationData.map((education) => (
            <AnimateInView key={education.institution} animation="fade-up">
              <Card className="rounded-2xl border-slate-200 shadow-sm dark:border-slate-800">
                <CardContent className="flex flex-col gap-5 p-6 sm:flex-row sm:items-start sm:justify-between sm:p-8">
                  <div>
                    <h3 className="text-xl font-semibold text-slate-900 dark:text-white">{education.degree}</h3>
                    <p className="mt-2 font-medium text-primary">{education.institution}</p>
                    <p className="mt-3 text-slate-600 dark:text-slate-300">{education.description}</p>
                    {education.achievements && (
                      <ul className="mt-4 space-y-1 text-sm text-slate-600 dark:text-slate-300">
                        {education.achievements.map((achievement) => (
                          <li key={achievement}>{achievement}</li>
                        ))}
                      </ul>
                    )}
                  </div>
                  <span className="shrink-0 rounded-full bg-primary/10 px-4 py-2 text-sm font-medium text-primary">
                    {education.period}
                  </span>
                </CardContent>
              </Card>
            </AnimateInView>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Education
