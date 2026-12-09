"use client"

import type React from "react"

import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { profileData } from "@/data/profile-data"
import emailjs from '@emailjs/browser'
import { CheckCircle2, Linkedin, Loader2, Mail, MapPin, Phone, Send } from "lucide-react"
import { useState } from "react"
import { toast } from "sonner"
import AnimateInView from "./animate-in-view"

const Contact = () => {
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isSuccess, setIsSuccess] = useState(false)
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  })

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
    // Reset success state when user starts typing again
    if (isSuccess) {
      setIsSuccess(false)
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)
    setIsSuccess(false)

    try {
      // EmailJS configuration with your actual credentials
      const serviceId = 'service_mxe1pim'
      const templateId = 'portfolio_contact'
      const publicKey = 'd8HtsgrrQNWIbWhKj'

      // Initialize EmailJS
      emailjs.init(publicKey)

      // Template parameters for EmailJS
      const templateParams = {
        from_name: formData.name,
        from_email: formData.email,
        subject: formData.subject,
        message: formData.message,
        to_name: 'Rasel Ahmed Raju',
        to_email: profileData.email,
        reply_to: formData.email,
      }

      // Send email using EmailJS
      const response = await emailjs.send(
        serviceId,
        templateId,
        templateParams,
        publicKey
      )

      // Check for successful response
      if (response.status === 200 || response.text === 'OK') {
        // Set success state immediately
        setIsSuccess(true)
        
        // Show success toast
        toast.success("Message sent successfully! I'll get back to you soon.", {
          duration: 5000,
      })
        
        // Keep form filled for 1.5 seconds to show success state
        setTimeout(() => {
          // Auto-clear the form after 1.5 seconds
      setFormData({
        name: "",
        email: "",
        subject: "",
        message: "",
      })
          // Reset success state after form is cleared
          setTimeout(() => {
            setIsSuccess(false)
          }, 500)
        }, 1500)
      } else {
        throw new Error(`EmailJS returned status: ${response.status}`)
      }
    } catch (error) {
      console.error("Error sending email:", error)
      setIsSuccess(false)
      
      // Error handling
      if (error instanceof Error) {
        if (error.message.includes('Invalid')) {
          toast.error("Invalid EmailJS configuration. Please check your credentials.", {
            duration: 8000,
          })
        } else if (error.message.includes('rate limit')) {
          toast.error("Too many requests. Please wait a moment and try again.", {
            duration: 8000,
          })
        } else {
          toast.error(`Failed to send message: ${error.message}`, {
            duration: 8000,
          })
        }
      } else {
        toast.error("Failed to send message. Please try again later.", {
          duration: 5000,
      })
      }
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <section
      id="contact"
      className="bg-slate-50 py-20 dark:bg-slate-950 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <AnimateInView className="mb-12 max-w-2xl">
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.18em] text-primary">Contact</p>
          <h2 className="text-3xl font-semibold tracking-tight text-slate-950 dark:text-white sm:text-4xl">
            Let&apos;s connect
          </h2>
          <p className="mt-4 leading-7 text-slate-600 dark:text-slate-300">
            Have a question or want to discuss an opportunity? Send me a message.
          </p>
        </AnimateInView>

        <div className="grid gap-6 lg:grid-cols-[0.8fr_1.2fr] lg:gap-8">
          <AnimateInView animation="fade-right">
            <Card className="h-full rounded-2xl border-slate-200 shadow-sm dark:border-slate-800">
              <CardContent className="p-6 sm:p-8">
                <h3 className="text-lg font-semibold text-slate-900 dark:text-white">Contact details</h3>
                <p className="mt-2 text-sm leading-6 text-slate-600 dark:text-slate-300">
                  The best way to reach me is by email or LinkedIn.
                  </p>
                <div className="mt-7 space-y-5">
                  <div className="flex items-start gap-3">
                    <Mail className="mt-0.5 h-5 w-5 shrink-0 text-primary" />
                    <div>
                      <h4 className="text-sm font-medium text-slate-900 dark:text-white">Email</h4>
                      <a
                        href={`mailto:${profileData.email}`}
                        className="mt-1 inline-block break-all text-sm text-slate-600 transition-colors hover:text-primary dark:text-slate-300"
                      >
                        {profileData.email}
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Phone className="mt-0.5 h-5 w-5 shrink-0 text-primary" />
                    <div>
                      <h4 className="text-sm font-medium text-slate-900 dark:text-white">Phone</h4>
                      <a
                        href={`tel:${profileData.phone.replace(/\s/g, "")}`}
                        className="mt-1 inline-block text-sm text-slate-600 transition-colors hover:text-primary dark:text-slate-300"
                      >
                        {profileData.phone}
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-primary" />
                    <div>
                      <h4 className="text-sm font-medium text-slate-900 dark:text-white">Location</h4>
                      <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">{profileData.location}</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Linkedin className="mt-0.5 h-5 w-5 shrink-0 text-primary" />
                    <div>
                      <h4 className="text-sm font-medium text-slate-900 dark:text-white">LinkedIn</h4>
                      <a
                        href={profileData.socialLinks[0].url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-1 inline-block text-sm text-slate-600 transition-colors hover:text-primary dark:text-slate-300"
                      >
                        {profileData.socialLinks[0].username}
                      </a>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </AnimateInView>

          <AnimateInView animation="fade-left" delay={200}>
            <Card className="rounded-2xl border-slate-200 shadow-sm dark:border-slate-800">
              <CardContent className="p-6 sm:p-8">
                <h3 className="text-lg font-semibold text-slate-900 dark:text-white">Send a message</h3>
                <form onSubmit={handleSubmit} className="mt-6 space-y-5">
                  <div className="grid gap-4 sm:grid-cols-2">
                    <div className="space-y-2">
                      <label htmlFor="name" className="text-sm font-medium text-slate-700 dark:text-slate-300">
                        Your Name
                      </label>
                      <Input
                        id="name"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        placeholder="John Doe"
                        required
                        className="transition-all duration-300 focus:border-primary focus:ring-primary"
                        disabled={isSubmitting}
                      />
                    </div>
                    <div className="space-y-2">
                      <label htmlFor="email" className="text-sm font-medium text-slate-700 dark:text-slate-300">
                        Your Email
                      </label>
                      <Input
                        id="email"
                        name="email"
                        type="email"
                        value={formData.email}
                        onChange={handleChange}
                        placeholder="john@example.com"
                        required
                        className="transition-all duration-300 focus:border-primary focus:ring-primary"
                        disabled={isSubmitting}
                      />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <label htmlFor="subject" className="text-sm font-medium text-slate-700 dark:text-slate-300">
                      Subject
                    </label>
                    <Input
                      id="subject"
                      name="subject"
                      value={formData.subject}
                      onChange={handleChange}
                      placeholder="Project Inquiry"
                      required
                      className="transition-all duration-300 focus:border-primary focus:ring-primary"
                      disabled={isSubmitting}
                    />
                  </div>
                  <div className="space-y-2">
                    <label htmlFor="message" className="text-sm font-medium text-slate-700 dark:text-slate-300">
                      Message
                    </label>
                    <Textarea
                      id="message"
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      placeholder="Your message here..."
                      rows={6}
                      required
                      className="transition-all duration-300 focus:border-primary focus:ring-primary"
                      disabled={isSubmitting}
                    />
                  </div>
                  
                  {/* Send Message Button with all the requested features */}
                  <Button
                    type="submit"
                    disabled={isSubmitting}
                    className={`w-full rounded-xl transition-all duration-300 ${
                      isSuccess 
                        ? 'bg-emerald-600 text-white shadow-sm hover:bg-emerald-700'
                        : isSubmitting 
                        ? 'bg-primary opacity-75'
                        : 'bg-primary text-white hover:bg-primary/90'
                    }`}
                  >
                    {isSubmitting ? (
                      <>
                        <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                        Sending...
                      </>
                    ) : isSuccess ? (
                      <>
                        <CheckCircle2 className="h-4 w-4 mr-2 text-white" />
                        Message Sent!
                      </>
                    ) : (
                      <>
                        <Send className="h-4 w-4 mr-2" />
                        Send Message
                      </>
                    )}
                  </Button>
                </form>
              </CardContent>
            </Card>
          </AnimateInView>
        </div>
      </div>
    </section>
  )
}

export default Contact
