import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Mail, UserRound } from "lucide-react";

import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import philipHeadshot from "@/assets/philip-obermeyer.jpg.asset.json";

export const Route = createFileRoute("/team")({
  head: () => ({
    meta: [
      { title: "Leadership | Venus AI" },
      {
        name: "description",
        content:
          "Meet the Venus AI founders: Micah Thorner, Co-Founder, and Philip C. Obermeyer Jr., Co-Founder & Chief Business Officer.",
      },
      { property: "og:title", content: "Leadership | Venus AI" },
      {
        property: "og:description",
        content:
          "The people behind Venus AI: AI strategy, governance and technology leadership paired with commercial and go-to-market experience.",
      },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "https://venusaipros.com/team" },
      { name: "twitter:card", content: "summary" },
    ],
    links: [{ rel: "canonical", href: "https://venusaipros.com/team" }],
  }),
  component: TeamPage,
});

type Founder = {
  name: string;
  title: string;
  email: string;
  photo?: string;
  focus: string[];
  bio: string[];
};

const founders: Founder[] = [
  {
    name: "Micah Thorner",
    title: "Co-Founder",
    email: "micah@venusaipros.com",
    focus: [
      "AI strategy and technical leadership",
      "Systems and workflow implementation",
      "AI governance and risk",
      "Responsible deployment",
    ],
    bio: [
       "Micah leads Venus AI's strategy, technology, governance, implementation, and systems work. She helps leadership teams identify where AI creates value and turn that opportunity into working, responsible operations.",
       "She brings technical and governance leadership to each engagement, connecting architecture, workflows, model and vendor decisions, privacy, controls, and the realities of moving from pilot to production.",
    ],
  },
  {
    name: "Philip Obermeyer Jr.",
    title: "Co-Founder & Chief Business Officer",
    email: "philip@venusaipros.com",
    photo: philipHeadshot.url,
    focus: [
      "Commercial strategy and revenue growth",
      "Strategic partnerships and alliances",
      "Market expansion and go-to-market execution",
      "Brand development and commercial infrastructure",
    ],
    bio: [
      "Philip Obermeyer Jr. is Co-Founder and Chief Business Officer of Venus AI, where he leads the company’s commercial strategy, revenue growth, strategic partnerships, market expansion, brand development, and go-to-market execution.",
      "Philip is a business builder with a track record of operating in fast-moving, high-pressure environments and turning relationships, strategy, and execution into growth. At Venus AI, he is responsible for building the commercial engine around the company’s technology—identifying new markets, developing strategic alliances, creating revenue opportunities, and positioning Venus AI as a long-term partner to founders, executives, investors, and technology companies.",
      "Before co-founding Venus AI, Philip held senior sales and growth leadership roles at Luxrally Travel, where he helped scale the company during a period of rapid growth. His work included expanding the organization’s sales network, developing high-value partnerships, strengthening market relationships, and helping drive the business from an emerging company into a larger commercial operation.",
      "His leadership experience began long before the technology world. Philip spent more than a decade in emergency medical services and held command-level leadership roles, giving him firsthand experience managing teams, coordinating operations, making decisions under pressure, and leading in environments where accountability matters.",
      "That combination of commercial growth experience and operational leadership shapes how Philip approaches business today. He is equally comfortable in a boardroom, inside a startup ecosystem, or sitting across the table from a founder working through the next stage of a company’s growth.",
      "Philip’s approach is relationship-driven but results-focused. He believes the strongest partnerships are built by understanding where a business is going, finding where interests genuinely align, and creating opportunities that deliver value for both sides.",
      "As Chief Business Officer, Philip is helping turn Venus AI’s technical capabilities into a scalable business—building the partnerships, market presence, revenue strategy, and commercial infrastructure required for the company’s next stage of growth.",
    ],
  },
];

function TeamPage() {
  return (
    <div className="min-h-screen bg-background">
      <Header />

      <section className="bg-primary pt-16">
        <div className="mx-auto max-w-7xl px-4 pb-20 pt-20 sm:px-6 sm:pb-24 sm:pt-28 lg:px-8">
          <div className="max-w-3xl">
            <p className="font-display text-sm font-semibold uppercase tracking-wider text-primary-foreground/70">
              Leadership
            </p>
            <h1 className="mt-4 font-display text-4xl font-semibold leading-tight tracking-tight text-primary-foreground sm:text-5xl">
              The people behind Venus AI.
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-relaxed text-primary-foreground/80">
              Venus AI is led by its founders — one side focused on AI strategy, governance and
              technology, the other on growth, partnerships and how organizations actually adopt
              new capability.
            </p>
          </div>
        </div>
      </section>

      <section className="py-20 sm:py-28">
        <div className="mx-auto max-w-7xl space-y-12 px-4 sm:px-6 lg:px-8">
          {founders.map((person) => (
            <article
              key={person.name}
              className="grid gap-8 rounded-xl border border-border bg-card p-8 shadow-sm sm:p-10 lg:grid-cols-[minmax(0,260px)_1fr] lg:gap-12"
            >
              <div>
                <div className="flex aspect-square w-full max-w-[260px] items-center justify-center overflow-hidden rounded-xl bg-secondary">
                  {person.photo ? (
                    <img
                      src={person.photo}
                      alt={`Portrait of ${person.name}`}
                      className="h-full w-full object-cover"
                      loading="lazy"
                    />
                  ) : (
                    <UserRound aria-hidden="true" className="h-20 w-20 text-muted-foreground/50" />
                  )}
                </div>
                <a
                  href={`mailto:${person.email}`}
                  className="mt-5 inline-flex items-center gap-2 text-sm font-medium text-primary underline-offset-4 hover:underline"
                >
                  <Mail className="h-4 w-4" aria-hidden="true" />
                  {person.email}
                </a>
              </div>

              <div>
                <h2 className="font-display text-3xl font-semibold tracking-tight text-foreground">
                  {person.name}
                </h2>
                <p className="mt-2 font-display text-sm font-semibold uppercase tracking-wider text-accent-foreground">
                  {person.title}
                </p>

                <div className="mt-6 space-y-4 text-base leading-relaxed text-muted-foreground">
                  {person.bio.map((paragraph) => (
                    <p key={paragraph}>{paragraph}</p>
                  ))}
                </div>

                <ul className="mt-8 grid gap-2 sm:grid-cols-2">
                  {person.focus.map((item) => (
                    <li
                      key={item}
                      className="rounded-md border border-border bg-secondary/40 px-4 py-2 text-sm font-medium text-foreground"
                    >
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="border-t border-border bg-secondary/40 py-20 sm:py-24">
        <div className="mx-auto max-w-3xl px-4 text-center sm:px-6 lg:px-8">
          <h2 className="font-display text-3xl font-semibold tracking-tight text-foreground">
            Work with us directly.
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-lg leading-relaxed text-muted-foreground">
            Every engagement starts with a conversation with a founder, not an intake queue.
          </p>
          <Link
            to="/"
            hash="contact"
            className="mt-8 inline-flex items-center justify-center gap-2 rounded-md bg-primary px-6 py-3 text-base font-semibold text-primary-foreground transition-opacity hover:opacity-90"
          >
             Talk With a Founder
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </section>

      <Footer />
    </div>
  );
}
