"use client"

import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Eye } from "lucide-react"

type CertificatePreviewButtonProps = {
  title: string
  issuer: string
  description: string
  image?: string
  date?: string
  buttonLabel: string
}

const CertificatePreviewButton = ({
  title,
  issuer,
  description,
  image,
  date,
  buttonLabel,
}: CertificatePreviewButtonProps) => (
  <Dialog>
    <DialogTrigger asChild>
      <Button type="button" variant="outline" size="sm" className="mt-5 rounded-full">
        <Eye className="mr-2 h-4 w-4" />
        {buttonLabel}
      </Button>
    </DialogTrigger>
    <DialogContent className="max-h-[90vh] overflow-y-auto sm:max-w-3xl">
      <DialogHeader>
        <DialogTitle>{title}</DialogTitle>
        <DialogDescription>
          {issuer}
          {date ? ` · ${date}` : ""}
        </DialogDescription>
      </DialogHeader>
      {image ? (
        <img
          src={image}
          alt={`${title} certificate`}
          className="max-h-[70vh] w-full rounded-lg bg-slate-50 object-contain dark:bg-slate-900"
        />
      ) : (
        <div className="rounded-xl border border-slate-200 bg-slate-50 p-5 dark:border-slate-700 dark:bg-slate-900">
          <p className="font-medium text-slate-900 dark:text-white">{description}</p>
          <p className="mt-3 text-sm text-slate-500 dark:text-slate-400">
            Certificate image not uploaded yet.
          </p>
        </div>
      )}
    </DialogContent>
  </Dialog>
)

export default CertificatePreviewButton
