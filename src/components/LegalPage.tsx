import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";

export type LegalSection = {
  heading: string;
  paragraphs?: string[];
  bullets?: string[];
};

type LegalPageProps = {
  eyebrow: string;
  title: string;
  intro: string;
  updated: string;
  sections: LegalSection[];
};

export function LegalPage({ eyebrow, title, intro, updated, sections }: LegalPageProps) {
  return (
    <div className="min-h-screen bg-background">
      <Header />

      <section className="bg-primary pt-16">
        <div className="mx-auto max-w-7xl px-4 pb-16 pt-20 sm:px-6 sm:pb-20 sm:pt-28 lg:px-8">
          <div className="max-w-3xl">
            <p className="font-display text-sm font-semibold uppercase tracking-wider text-primary-foreground/70">
              {eyebrow}
            </p>
            <h1 className="mt-4 font-display text-4xl font-semibold leading-tight tracking-tight text-primary-foreground sm:text-5xl">
              {title}
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-relaxed text-primary-foreground/80">{intro}</p>
            <p className="mt-8 inline-flex items-center rounded-full border border-primary-foreground/25 bg-primary-foreground/10 px-4 py-2 font-display text-sm font-semibold uppercase tracking-wider text-primary-foreground">
              Last updated: {updated}
            </p>
          </div>
        </div>
      </section>

      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <div className="space-y-12">
            {sections.map((section) => (
              <div key={section.heading}>
                <h2 className="font-display text-2xl font-semibold tracking-tight text-foreground">
                  {section.heading}
                </h2>
                {section.paragraphs?.map((paragraph) => (
                  <p key={paragraph} className="mt-4 leading-relaxed text-muted-foreground">
                    {paragraph}
                  </p>
                ))}
                {section.bullets ? (
                  <ul className="mt-4 space-y-2 text-muted-foreground">
                    {section.bullets.map((bullet) => (
                      <li key={bullet} className="flex gap-3 leading-relaxed">
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                ) : null}
              </div>
            ))}
          </div>

          <div className="mt-16 rounded-lg border border-border bg-secondary/40 p-6">
            <h2 className="font-display text-lg font-semibold text-foreground">Questions?</h2>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
              Contact Venus AI Consulting at{" "}
              <a href="mailto:mthorner@venusaiconsulting.com" className="text-foreground underline underline-offset-4">
                mthorner@venusaiconsulting.com
              </a>{" "}
              or +1 (224) 830-3120, Silicon Valley, CA.
            </p>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
