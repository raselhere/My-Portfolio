import { Badge } from "@/components/ui/badge"
import { Card, CardContent } from "@/components/ui/card"
import { publicationsData } from "@/data/publications-data"
import AnimateInView from "./animate-in-view"

const Publications = () => {
  return (
    <section
      id="publications"
      className="py-16 md:py-24 bg-gradient-to-b from-white to-gray-50 dark:from-gray-800 dark:to-gray-900"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <AnimateInView className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold gradient-text">Publication</h2>
          <div className="mt-2 h-1 w-20 gradient-bg mx-auto"></div>
        </AnimateInView>

        <div className="max-w-4xl mx-auto">
          {publicationsData.map((publication) => (
            <AnimateInView key={publication.title} animation="fade-up">
              <Card className="gradient-border">
                <CardContent className="p-6 md:p-8">
                  <Badge variant="outline" className="mb-4">
                    {publication.status}
                  </Badge>
                  <h3 className="text-xl md:text-2xl font-semibold text-gray-900 dark:text-white">
                    {publication.title}
                  </h3>
                  <p className="mt-3 text-sm text-gray-500 dark:text-gray-400">
                    {publication.authors}
                  </p>
                  <p className="mt-5 leading-relaxed text-gray-700 dark:text-gray-300">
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
