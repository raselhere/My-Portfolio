import { Button } from "@/components/ui/button"
import Image from "next/image"
import Link from "next/link"
import AnimateInView from "./animate-in-view"

const Hero = () => {
  return (
    <section id="home" className="relative overflow-hidden bg-slate-50 py-20 dark:bg-slate-950 sm:py-28 lg:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-8">
        <div className="grid items-center gap-14 md:grid-cols-[1.2fr_0.8fr]">
          <AnimateInView animation="fade-right" className="min-w-0 space-y-7">
            <p className="max-w-full text-xs font-semibold uppercase tracking-[0.12em] text-primary sm:text-sm sm:tracking-[0.18em]">
              Operations · Machine Learning · Full-Stack Development
            </p>
            <h1 className="max-w-full break-words text-4xl font-semibold leading-[1.08] tracking-tight text-slate-950 dark:text-white sm:text-6xl lg:text-7xl">
              Rasel Ahmed Raju
            </h1>
            <p className="max-w-2xl text-base leading-7 text-slate-600 dark:text-slate-300 sm:text-xl sm:leading-8">
              Computer Science graduate building practical web applications and machine-learning solutions, with hands-on experience in operations analysis.
            </p>
            <div className="flex flex-wrap gap-3 pt-1">
              <Button
                asChild
                size="lg"
                className="rounded-full bg-primary px-6 text-white shadow-sm transition-all hover:bg-primary/90 hover:shadow-md"
              >
                <Link href="#projects">Projects</Link>
              </Button>
              <Button
                asChild
                variant="outline"
                size="lg"
                className="rounded-full border-slate-300 px-6 dark:border-slate-700"
              >
                <Link href="#contact">Contact</Link>
              </Button>
              <Button
                asChild
                variant="outline"
                size="lg"
                className="rounded-full border-slate-300 px-6 dark:border-slate-700"
              >
                <a href="/Rasel-Ahmed-Raju-CV.pdf" download>
                  Download CV
                </a>
              </Button>
              <Button
                asChild
                variant="outline"
                size="lg"
                className="rounded-full border-slate-300 px-6 dark:border-slate-700"
              >
                <Link href="/blog">My blog</Link>
              </Button>
            </div>
          </AnimateInView>
          <AnimateInView animation="fade-left" delay={150} className="flex min-w-0 justify-center md:justify-end">
            <div className="relative aspect-square w-full max-w-[18rem] overflow-hidden rounded-[2rem] border-8 border-white bg-slate-200 shadow-2xl shadow-slate-900/10 dark:border-slate-800 sm:max-w-[20rem] lg:max-w-[26rem]">
              <Image
                src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Rasel%20Ahmed%20Raju-n7r0hysrD1mPaQYZGIodSesvtDnLX4.jpeg"
                alt="Rasel Ahmed Raju"
                fill
                className="object-cover"
                priority
              />
            </div>
          </AnimateInView>
        </div>
      </div>
    </section>
  )
}

export default Hero
