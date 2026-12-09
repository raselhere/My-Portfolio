import { profileData } from "@/data/profile-data"
import { Github, Linkedin, Mail } from "lucide-react"
import Link from "next/link"

const Footer = () => {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="bg-slate-950 py-12 text-white">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-[1.4fr_0.8fr_1fr]">
          <div>
            <h2 className="text-lg font-semibold tracking-tight">Rasel Ahmed Raju</h2>
            <p className="mt-3 max-w-sm text-sm leading-6 text-slate-400">
              Operations analyst with a background in machine learning and full-stack development.
            </p>
            <div className="mt-5 flex items-center gap-4">
              {profileData.socialLinks.map((link) => (
                <a
                  key={link.platform}
                  href={link.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-slate-400 transition-colors hover:text-white"
                  aria-label={link.platform}
                >
                  {link.platform === "LinkedIn" ? <Linkedin className="h-5 w-5" /> : <Github className="h-5 w-5" />}
                </a>
              ))}
              <a
                href={`mailto:${profileData.email}`}
                className="text-slate-400 transition-colors hover:text-white"
                aria-label="Email"
              >
                <Mail className="h-5 w-5" />
              </a>
            </div>
          </div>

          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-slate-300">Explore</h3>
            <ul className="mt-4 space-y-2.5 text-sm text-slate-400">
              {[
                ["Experience", "/#experience"],
                ["Skills", "/#skills"],
                ["Publication", "/#publications"],
                ["Education", "/#education"],
                ["Projects", "/#projects"],
                ["Certificates & awards", "/#certificates"],
                ["Blog", "/blog"],
              ].map(([label, href]) => (
                <li key={href}>
                  <Link href={href} className="transition-colors hover:text-white">
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-slate-300">Contact</h3>
            <a
              href={`mailto:${profileData.email}`}
              className="mt-4 inline-block break-all text-sm text-slate-400 transition-colors hover:text-white"
            >
              {profileData.email}
            </a>
            <p className="mt-2 text-sm text-slate-400">{profileData.location}</p>
          </div>
        </div>

        <div className="mt-10 border-t border-slate-800 pt-6 text-sm text-slate-500">
          <p>&copy; {currentYear} Rasel Ahmed Raju. All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}

export default Footer
