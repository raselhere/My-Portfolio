import { Badge } from "@/components/ui/badge"
import { Card, CardContent } from "@/components/ui/card"
import { certificatesData } from "@/data/certificates-data"
import CertificatePreviewButton from "./certificate-preview-button"
import AnimateInView from "./animate-in-view"

const trainingCertificates = [
  { title: "Module 1 Training Certificate", image: "/Module 1.png" },
  { title: "Module 2 Training Certificate (2023)", image: "/Module 2.png" },
  { title: "Module 3 Training Certificate (2023)", image: "/Module 3.png" },
]

const Certificates = () => {
  const ethicalResearch = certificatesData.find((certificate) => certificate.title === "Ethical Research Training")
  const awards = certificatesData.filter((certificate) => certificate.title !== "Ethical Research Training")
  const mcsocIssuer = "19th IEEE International Symposium on Embedded Multicore/Many-core Systems-on-Chip"
  const mcsocCertificates = awards.filter((certificate) => certificate.issuer === mcsocIssuer)
  const acmAwards = awards.filter((award) => award.issuer === "NSU ACM Student Chapter")
  const otherAwards = awards.filter(
    (award) => award.issuer !== "NSU ACM Student Chapter" && award.issuer !== mcsocIssuer,
  )

  return (
    <section id="certificates" className="bg-white py-20 dark:bg-slate-900 sm:py-24">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <AnimateInView className="mb-12 max-w-2xl">
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.18em] text-primary">Recognition</p>
          <h2 className="text-3xl font-semibold tracking-tight text-slate-950 dark:text-white sm:text-4xl">
            Certificates & awards
          </h2>
          <p className="mt-4 leading-7 text-slate-600 dark:text-slate-300">
            Awards and training certificates recognizing professional contributions and continued learning.
          </p>
        </AnimateInView>

        <div className="space-y-6">
          {ethicalResearch && (
            <AnimateInView animation="fade-up">
              <Card className="overflow-hidden rounded-2xl border-slate-200 shadow-sm dark:border-slate-800">
                <CardContent className="p-6 sm:p-8">
                  <div className="flex flex-wrap items-start justify-between gap-4">
                    <div className="max-w-2xl">
                      {ethicalResearch.date && (
                        <Badge variant="secondary" className="mb-3 rounded-full bg-primary/10 text-primary">
                          {ethicalResearch.date}
                        </Badge>
                      )}
                      <h3 className="text-xl font-semibold text-slate-900 dark:text-white">
                        {ethicalResearch.title}
                      </h3>
                      <p className="mt-1 font-medium text-primary">{ethicalResearch.issuer}</p>
                      <p className="mt-3 text-sm leading-6 text-slate-600 dark:text-slate-300">
                        {ethicalResearch.description}
                      </p>
                    </div>
                    <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-medium text-slate-600 dark:bg-slate-800 dark:text-slate-300">
                      3 module certificates
                    </span>
                  </div>

                  <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                    {trainingCertificates.map((certificate) => (
                      <div
                        key={certificate.title}
                        className="flex min-w-0 flex-col rounded-xl border border-slate-200 p-3 dark:border-slate-700"
                      >
                        <div className="flex h-40 items-center justify-center rounded-lg bg-slate-100 p-2 dark:bg-slate-900">
                          <img
                            src={certificate.image}
                            alt={`${certificate.title} preview`}
                            className="h-full w-full object-contain"
                          />
                        </div>
                        <h4 className="mt-3 text-sm font-semibold text-slate-900 dark:text-white">
                          {certificate.title}
                        </h4>
                        <CertificatePreviewButton
                          title={certificate.title}
                          issuer={ethicalResearch.issuer}
                          date={ethicalResearch.date}
                          description={ethicalResearch.description}
                          image={certificate.image}
                          buttonLabel="Preview certificate"
                        />
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </AnimateInView>
          )}

          {mcsocCertificates.length > 0 && (
            <AnimateInView animation="fade-up">
              <Card className="overflow-hidden rounded-2xl border-slate-200 shadow-sm dark:border-slate-800">
                <CardContent className="p-5 sm:p-7">
                  <h3 className="text-xl font-semibold text-slate-900 dark:text-white">IEEE MCSoC 2026</h3>
                  <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">
                    Certificates for the same conference and paper.
                  </p>
                  <div className="mt-5 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                    {mcsocCertificates.map((certificate) => (
                      <div
                        key={certificate.title}
                        className="flex min-w-0 flex-col rounded-xl border border-slate-200 p-3 dark:border-slate-700"
                      >
                        {certificate.image && (
                          <div className="flex h-40 items-center justify-center rounded-lg bg-slate-100 p-2 dark:bg-slate-900">
                            <img
                              src={certificate.image}
                              alt={`${certificate.title} preview`}
                              className="h-full w-full object-contain"
                            />
                          </div>
                        )}
                        {certificate.date && (
                          <Badge variant="secondary" className="mt-3 w-fit rounded-full bg-primary/10 text-primary">
                            {certificate.date}
                          </Badge>
                        )}
                        <h4 className="mt-2 text-sm font-semibold text-slate-900 dark:text-white">
                          {certificate.title}
                        </h4>
                        <CertificatePreviewButton
                          title={certificate.title}
                          issuer={certificate.issuer}
                          date={certificate.date}
                          description={certificate.description}
                          image={certificate.image}
                          buttonLabel="Preview certificate"
                        />
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </AnimateInView>
          )}

          <div className="grid gap-5 md:grid-cols-2">
            {otherAwards.map((award, index) => (
              <AnimateInView key={award.title} animation="fade-up" delay={index * 50}>
                <Card className="h-full overflow-hidden rounded-2xl border-slate-200 shadow-sm dark:border-slate-800">
                  {award.image && (
                    <div className="flex h-56 items-center justify-center bg-slate-100 p-3 dark:bg-slate-900">
                      <img
                        src={award.image}
                        alt={`${award.title} certificate`}
                        className="h-full w-full object-contain"
                      />
                    </div>
                  )}
                  <CardContent className="p-6">
                    {award.date && (
                      <Badge variant="secondary" className="mb-3 rounded-full bg-primary/10 text-primary">
                        {award.date}
                      </Badge>
                    )}
                    <h3 className="text-lg font-semibold text-slate-900 dark:text-white">{award.title}</h3>
                    <p className="mt-1 font-medium text-primary">{award.issuer}</p>
                    <p className="mt-3 text-sm leading-6 text-slate-600 dark:text-slate-300">
                      {award.description}
                    </p>
                    <CertificatePreviewButton
                      title={award.title}
                      issuer={award.issuer}
                      date={award.date}
                      description={award.description}
                      image={award.image}
                      buttonLabel={award.title.includes("Award") ? "Preview award" : "Preview certificate"}
                    />
                  </CardContent>
                </Card>
              </AnimateInView>
            ))}

            {acmAwards.length > 0 && (
              <AnimateInView animation="fade-up" className="md:col-span-2">
                <Card className="overflow-hidden rounded-2xl border-slate-200 shadow-sm dark:border-slate-800">
                  <CardContent className="p-6 sm:p-8">
                    <h3 className="text-xl font-semibold text-slate-900 dark:text-white">
                      NSU ACM Student Chapter
                    </h3>
                    <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">
                      Two recognitions from the same organization.
                    </p>
                    <div className="mt-5 grid gap-4 sm:grid-cols-2">
                      {acmAwards.map((award) => (
                        <div
                          key={award.title}
                          className="rounded-xl border border-slate-200 bg-slate-50 p-5 dark:border-slate-700 dark:bg-slate-900"
                        >
                          {award.date && (
                            <Badge variant="secondary" className="mb-3 rounded-full bg-primary/10 text-primary">
                              {award.date}
                            </Badge>
                          )}
                          <h4 className="font-semibold text-slate-900 dark:text-white">{award.title}</h4>
                          <p className="mt-3 text-sm leading-6 text-slate-600 dark:text-slate-300">
                            {award.description}
                          </p>
                          <CertificatePreviewButton
                            title={award.title}
                            issuer={award.issuer}
                            date={award.date}
                            description={award.description}
                            image={award.image}
                            buttonLabel="Preview award"
                          />
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </AnimateInView>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}

export default Certificates
