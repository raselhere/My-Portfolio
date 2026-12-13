export interface EmailData {
  name: string
  email: string
  subject: string
  message: string
}

export interface ProfileData {
  name: string
  title: string
  email: string
  phone: string
  location: string
  about: string
  socialLinks: {
    platform: string
    url: string
    username: string
  }[]
}

export interface ExperienceData {
  title: string
  company: string
  companyUrl: string
  location: string
  period: string
  description: string
  achievements?: string[]
  technologies?: string[]
}

export interface EducationData {
  degree: string
  institution: string
  period: string
  description: string
  achievements?: string[]
}

export interface SkillCategory {
  category: string
  description: string
  skills: string[]
}

export interface ProjectData {
  title: string
  description: string
  technologies: string[]
  image?: string
  github?: string
  demo?: string
}

export interface CertificateData {
  title: string
  issuer: string
  date?: string
  description: string
  url?: string
  image?: string
}

export interface PublicationData {
  title: string
  status: string
  authors: string
  description: string
  venue?: string
}

export interface BlogPostData {
  slug: string
  title: string
  date?: string
  location?: string
  category: string
  excerpt: string
  coverImage: string
  coverImageAlt: string
  content: string[]
  gallery?: {
    src: string
    alt: string
  }[]
}
