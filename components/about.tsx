import { Card, CardContent } from "@/components/ui/card"
import { profileData } from "@/data/profile-data"
import { Github, Linkedin, Mail, MapPin, Phone } from "lucide-react"
import AnimateInView from "./animate-in-view"

const About = () => {
  return (
    <section id="about" className="bg-white py-20 dark:bg-slate-900 sm:py-24">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <AnimateInView className="mb-12 max-w-2xl">
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.18em] text-primary">About</p>
          <h2 className="text-3xl font-semibold tracking-tight text-slate-950 dark:text-white sm:text-4xl">
            A practical, research-minded technologist.
          </h2>
        </AnimateInView>

        <div className="grid gap-8 lg:grid-cols-[1.4fr_0.8fr] lg:gap-12">
          <AnimateInView animation="fade-right" className="space-y-8">
            <p className="max-w-3xl text-lg leading-8 text-slate-600 dark:text-slate-300">
              {profileData.about}
            </p>
            <div className="grid gap-4 sm:grid-cols-3">
              {[
                { label: "Education", value: "B.Sc. in Computer Science & Engineering", detail: "North South University" },
                { label: "Major", value: "Machine Learning", detail: "Artificial Intelligence" },
                { label: "Based in", value: "Dhaka", detail: "Bangladesh" },
              ].map((item) => (
                <div key={item.label} className="border-l-2 border-primary/40 pl-4">
                  <p className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                    {item.label}
                  </p>
                  <p className="mt-2 font-semibold leading-snug text-slate-900 dark:text-white">{item.value}</p>
                  <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">{item.detail}</p>
                </div>
              ))}
            </div>
          </AnimateInView>

          <AnimateInView animation="fade-left" delay={100}>
            <Card className="rounded-2xl border-slate-200 shadow-sm dark:border-slate-700">
              <CardContent className="p-6 sm:p-7">
                <h3 className="text-lg font-semibold text-slate-900 dark:text-white">Contact details</h3>
                <div className="mt-6 space-y-5">
                  <a
                    href={`mailto:${profileData.email}`}
                    className="flex items-center gap-3 text-sm text-slate-600 transition-colors hover:text-primary dark:text-slate-300"
                  >
                    <Mail className="h-4 w-4 shrink-0 text-primary" />
                    <span className="break-all">{profileData.email}</span>
                  </a>
                  <a
                    href={`tel:${profileData.phone.replace(/\s/g, "")}`}
                    className="flex items-center gap-3 text-sm text-slate-600 transition-colors hover:text-primary dark:text-slate-300"
                  >
                    <Phone className="h-4 w-4 shrink-0 text-primary" />
                    {profileData.phone}
                  </a>
                  <div className="flex items-center gap-3 text-sm text-slate-600 dark:text-slate-300">
                    <MapPin className="h-4 w-4 shrink-0 text-primary" />
                    {profileData.location}
                  </div>
                </div>
                <div className="mt-7 flex flex-wrap gap-3 border-t border-slate-200 pt-5 dark:border-slate-700">
                  {profileData.socialLinks.map((link) => (
                    <a
                      key={link.platform}
                      href={link.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-full border border-slate-200 px-4 py-2 text-sm font-medium text-slate-700 transition-colors hover:border-primary/40 hover:text-primary dark:border-slate-700 dark:text-slate-200"
                    >
                      {link.platform === "LinkedIn" ? <Linkedin className="h-4 w-4" /> : <Github className="h-4 w-4" />}
                      {link.platform}
                    </a>
                  ))}
                </div>
              </CardContent>
            </Card>
          </AnimateInView>
        </div>
      </div>
    </section>
  )
}

export default About
