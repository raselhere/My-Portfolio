import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardFooter } from "@/components/ui/card"
import { projectsData } from "@/data/projects-data"
import { ExternalLink, Github } from "lucide-react"
import AnimateInView from "./animate-in-view"

const Projects = () => {
  return (
    <section id="projects" className="bg-slate-50 py-20 dark:bg-slate-950 sm:py-24">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <AnimateInView className="mb-12 max-w-2xl">
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.18em] text-primary">Selected work</p>
          <h2 className="text-3xl font-semibold tracking-tight text-slate-950 dark:text-white sm:text-4xl">
            Projects
          </h2>
          <p className="mt-4 leading-7 text-slate-600 dark:text-slate-300">
            Applied work across machine learning, computer vision, and full-stack development.
          </p>
        </AnimateInView>

        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {projectsData.map((project, index) => (
            <AnimateInView key={project.title} animation="fade-up" delay={index * 75}>
              <Card className="flex h-full flex-col rounded-2xl border-slate-200 shadow-sm transition-shadow hover:shadow-md dark:border-slate-800">
                <CardContent className="flex flex-1 flex-col p-6 sm:p-7">
                  <div className="mb-5 h-1 w-12 rounded-full bg-primary" />
                  <h3 className="text-lg font-semibold leading-snug text-slate-900 dark:text-white">
                    {project.title}
                  </h3>
                  <p className="mt-3 flex-1 text-sm leading-6 text-slate-600 dark:text-slate-300">
                    {project.description}
                  </p>
                  <div className="mt-5 flex flex-wrap gap-2">
                    {project.technologies.map((technology) => (
                      <Badge
                        key={technology}
                        variant="secondary"
                        className="rounded-full bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-200"
                      >
                        {technology}
                      </Badge>
                    ))}
                  </div>
                </CardContent>
                <CardFooter className="gap-2 border-t border-slate-200 px-6 py-4 dark:border-slate-800 sm:px-7">
                  {project.github && (
                    <Button asChild size="sm" variant="outline" className="rounded-full">
                      <a href={project.github} target="_blank" rel="noopener noreferrer">
                        <Github className="mr-2 h-4 w-4" />
                        Code
                      </a>
                    </Button>
                  )}
                  {project.demo && (
                    <Button asChild size="sm" className="rounded-full bg-primary text-white hover:bg-primary/90">
                      <a href={project.demo} target="_blank" rel="noopener noreferrer">
                        <ExternalLink className="mr-2 h-4 w-4" />
                        Live demo
                      </a>
                    </Button>
                  )}
                </CardFooter>
              </Card>
            </AnimateInView>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Projects
