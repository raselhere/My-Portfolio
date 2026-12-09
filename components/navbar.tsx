"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { Menu, X } from "lucide-react"
import { Button } from "@/components/ui/button"
import ThemeToggle from "./theme-toggle"

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [activeSection, setActiveSection] = useState("home")
  const pathname = usePathname()

  useEffect(() => {
    if (pathname !== "/") {
      setActiveSection("")
      return
    }

    const handleScroll = () => {
      if (window.scrollY > 10) {
        setScrolled(true)
      } else {
        setScrolled(false)
      }

      // Update active section based on scroll position
      const sections = document.querySelectorAll("section[id]")
      const scrollPosition = window.scrollY + 100

      sections.forEach((section) => {
        const sectionTop = (section as HTMLElement).offsetTop
        const sectionHeight = (section as HTMLElement).offsetHeight
        const sectionId = section.getAttribute("id") || ""

        if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
          setActiveSection(sectionId)
        }
      })
    }

    handleScroll()
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [pathname])

  const toggleMenu = () => {
    setIsOpen(!isOpen)
  }

  const navLinks = [
    { name: "About", href: "/#about", section: "about" },
    { name: "Experience", href: "/#experience", section: "experience" },
    { name: "Skills", href: "/#skills", section: "skills" },
    { name: "Publications", href: "/#publications", section: "publications" },
    { name: "Education", href: "/#education", section: "education" },
    { name: "Projects", href: "/#projects", section: "projects" },
    { name: "Awards", href: "/#certificates", section: "certificates" },
    { name: "Blog", href: "/blog", section: "blog" },
  ]
  const isActive = (link: (typeof navLinks)[number]) =>
    link.section === "blog" ? pathname === "/blog" : pathname === "/" && activeSection === link.section

  return (
    <nav
      className={`fixed z-50 w-full border-b transition-all duration-300 ${
        scrolled
          ? "border-slate-200 bg-white/95 shadow-sm backdrop-blur-md dark:border-slate-800 dark:bg-slate-950/95"
          : "border-transparent bg-white/90 backdrop-blur-md dark:bg-slate-950/90"
      }`}
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="flex h-[4.5rem] items-center justify-between">
          <div className="shrink-0 text-sm font-semibold tracking-tight sm:text-base">
            <Link
              href="/"
              className="text-slate-900 transition-colors hover:text-primary dark:text-white"
            >
              <span className="sm:hidden">Rasel Raju</span>
              <span className="hidden sm:inline">Rasel Ahmed Raju</span>
            </Link>
          </div>

          <div className="hidden items-center gap-1 xl:flex">
            <div className="flex items-center gap-1">
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  href={link.href}
                  className={`rounded-lg px-2.5 py-2 text-sm font-medium transition-colors ${
                    isActive(link)
                      ? "bg-primary/10 text-primary"
                      : "text-slate-600 hover:bg-slate-100 hover:text-slate-950 dark:text-slate-300 dark:hover:bg-slate-800 dark:hover:text-white"
                  }`}
                >
                  {link.name}
                </Link>
              ))}
              <ThemeToggle />
            </div>
            <Button asChild size="sm" className="ml-2 rounded-full bg-primary text-white hover:bg-primary/90">
              <Link href="/#contact">Contact</Link>
            </Button>
          </div>

          <div className="flex items-center gap-2 xl:hidden">
            <ThemeToggle />
            <Button
              variant="ghost"
              size="icon"
              onClick={toggleMenu}
              aria-label="Toggle menu"
              aria-expanded={isOpen}
              aria-controls="mobile-navigation"
            >
              {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </Button>
          </div>
        </div>
      </div>

      {/* Mobile Navigation Menu */}
      <div
        id="mobile-navigation"
        className={`overflow-hidden border-t border-slate-200 bg-white transition-all duration-300 ease-in-out dark:border-slate-800 dark:bg-slate-950 xl:hidden ${
          isOpen ? "max-h-[30rem]" : "max-h-0 border-t-0"
        }`}
      >
        <div className="space-y-1 px-5 py-3 sm:px-8">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              className={`block rounded-lg px-3 py-2.5 text-sm font-medium transition-colors ${
                isActive(link)
                  ? "bg-primary/10 text-primary"
                  : "text-slate-700 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800"
              }`}
              onClick={() => setIsOpen(false)}
            >
              {link.name}
            </Link>
          ))}
          <Link
            href="/#contact"
            className="block rounded-lg px-3 py-2.5 text-sm font-semibold text-primary"
            onClick={() => setIsOpen(false)}
          >
            Contact
          </Link>
        </div>
      </div>
    </nav>
  )
}

export default Navbar
