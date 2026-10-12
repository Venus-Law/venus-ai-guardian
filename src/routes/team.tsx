import { useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Mail, UserRound, Plus, Minus } from "lucide-react";

import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import philipHeadshot from "@/assets/philip-obermeyer.jpg.asset.json";
import micahHeadshot from "@/assets/micah-thorner.jpg.asset.json";

export const Route = createFileRoute("/team")({
  head: () => ({
    meta: [
      { title: "Leadership | Venus AI" },
      {
        name: "description",
        content:
"Meet the Venus AI founders: Micah Thorner, Co-Founder, CEO & CTO — AI, technology, privacy and governance, and Philip Obermeyer Jr., Co-Founder, COO & CBO.",
      },
      { property: "og:title", content: "Leadership | Venus AI" },
      {
        property: "og:description",
        content:
          "The people behind Venus AI: AI strategy, governance, privacy, and technology leadership paired with commercial and go-to-market experience.",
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
  subtitle?: string;
  email: string;
  photo?: string;
  summary: string;
  bio: string[];
  focus: string[];
  experience?: string[];
};

const founders: Founder[] = [
  {
    name: "Micah Thorner",
    title: "Co-Founder, CEO & CTO",
    subtitle: "AI, Technology, Privacy & Governance",
    email: "micah@venusaipros.com",
    photo: micahHeadshot.url,
    summary:
      "Technology, privacy, and AI leader with 15+ years of experience spanning Roku, Adobe, work with the legal teams at Meta and TikTok, international technology companies, and global regulatory environments.",
    focus: [
      "AI strategy and governance",
      "Privacy and data protection",
      "Emerging technology and product",
      "Regulatory and risk management",
    ],
    experience: [
      "Roku",
      "Adobe",
      "Meta",
      "TikTok",
      "DLA Piper",
      "Ingenico ePayments",
    ],
    bio: [
      "Micah Thorner is Co-Founder, CEO, and CTO of Venus AI and an internationally experienced technology, privacy, and regulatory attorney whose career has been built at the intersection of artificial intelligence, emerging technology, data, product development, and global regulation.",
      "Over more than 15 years, Micah has advised leading technology companies and executive teams on complex issues involving rapidly evolving digital products, artificial intelligence, privacy, governance, and regulation.",
      "Her in-house leadership experience includes serving as Associate General Counsel and Privacy & Product Counsel for the Roku platform and as Senior Privacy Counsel at Adobe, where she worked across global privacy, product development, data governance, regulated industries, and emerging technology.",
      "Micah has also worked directly with the legal teams at Meta and TikTok on artificial intelligence, emerging technologies, and related tools. This experience gives her a unique perspective on how some of the world\u2019s largest technology platforms approach innovation, AI governance, product development, regulatory risk, and responsible technology adoption at scale.",
      "Earlier in her career, Micah practiced privacy, e-commerce, and technology law at DLA Piper, served as a legal adviser to the Secretary General of the Hague Conference on Private International Law, and later became General Counsel and Vice President of Legal and Compliance for Ingenico ePayments, overseeing complex legal, regulatory, compliance, and data matters across an international technology and payments business.",
      "At Venus AI, Micah brings together Big Tech experience, international regulatory expertise, executive legal leadership, and hands-on work with emerging AI technologies.",
      "She works with organizations to move beyond theoretical discussions about artificial intelligence and into responsible implementation \u2014 helping leadership teams develop AI strategy, governance frameworks, privacy programs, product approaches, risk-management systems, and practical structures that allow businesses to innovate with confidence.",
      "Micah earned her J.D. from Georgetown University Law Center and holds the CIPP/E privacy credential.",
    ],
  },
  {
    name: "Philip Obermeyer Jr.",
    title: "Co-Founder, COO & CBO",
    email: "philip@venusaipros.com",
    photo: philipHeadshot.url,
    summary:
      "Business builder and commercial leader responsible for Venus AI\u2019s growth, partnerships, market expansion, and go-to-market execution, with a track record spanning technology scaling and operational leadership.",
    focus: [
      "Commercial strategy and revenue growth",
      "Strategic partnerships and alliances",
      "Market expansion and go-to-market execution",
      "Brand development and commercial infrastructure",
    ],
    bio: [
      "Philip Obermeyer Jr. is Co-Founder, Chief Operating Officer, and Chief Business Officer of Venus AI, where he leads the company\u2019s commercial strategy, revenue growth, strategic partnerships, market expansion, brand development, go-to-market execution, and day-to-day operations.",
      "Philip is a business builder with a track record of operating in fast-moving, high-pressure environments and turning relationships, strategy, and execution into growth. At Venus AI, he is responsible for building the commercial engine around the company\u2019s technology\u2014identifying new markets, developing strategic alliances, creating revenue opportunities, and positioning Venus AI as a long-term partner to founders, executives, investors, and technology companies.",
      "Before co-founding Venus AI, Philip held senior sales and growth leadership roles at Luxrally Travel, where he helped scale the company during a period of rapid growth. His work included expanding the organization\u2019s sales network, developing high-value partnerships, strengthening market relationships, and helping drive the business from an emerging company into a larger commercial operation.",
      "His leadership experience began long before the technology world. Philip spent more than a decade in emergency medical services and held command-level leadership roles, giving him firsthand experience managing teams, coordinating operations, making decisions under pressure, and leading in environments where accountability matters.",
      "That combination of commercial growth experience and operational leadership shapes how Philip approaches business today. He is equally comfortable in a boardroom, inside a startup ecosystem, or sitting across the table from a founder working through the next stage of a company\u2019s growth.",
      "Philip\u2019s approach is relationship-driven but results-focused. He believes the strongest partnerships are built by understanding where a business is going, finding where interests genuinely align, and creating opportunities that deliver value for both sides.",
      "As Chief Operating Officer and Chief Business Officer, Philip is helping turn Venus AI\u2019s technical capabilities into a scalable business\u2014building the partnerships, market presence, revenue strategy, operations, and commercial infrastructure required for the company\u2019s next stage of growth.",
    ],
  },
];

function FounderCard({ person }: { person: Founder }) {
  const [expanded, setExpanded] = useState(false);

  return (
    <article className="grid gap-8 rounded-xl border border-border bg-card p-8 shadow-sm sm:p-10 lg:grid-cols-[minmax(0,260px)_1fr] lg:gap-12">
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
        {person.subtitle && (
          <p className="mt-1 font-display text-base font-medium tracking-tight text-muted-foreground">
            {person.subtitle}
          </p>
        )}

        {person.experience && (
          <div className="mt-5 rounded-lg border border-border bg-secondary/30 px-4 py-3">
            <p className="font-display text-[0.65rem] font-semibold uppercase tracking-[0.15em] text-muted-foreground">
              Experience
            </p>
            <div className="mt-1.5 flex flex-wrap items-center gap-x-2.5 gap-y-1.5">
              {person.experience.map((company, i) => (
                <span key={company} className="flex items-center gap-x-2.5">
                  <span className="font-display text-sm font-medium tracking-tight text-foreground">
                    {company}
                  </span>
                  {i < person.experience!.length - 1 && (
                    <span className="text-muted-foreground/30" aria-hidden="true">
                      &middot;
                    </span>
                  )}
                </span>
              ))}
            </div>
          </div>
        )}

        <p className="mt-6 text-base leading-relaxed text-muted-foreground">
          {person.summary}
        </p>

        {expanded && (
          <div className="mt-4 space-y-4 text-base leading-relaxed text-muted-foreground">
            {person.bio.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
        )}

        <button
          type="button"
          onClick={() => setExpanded(!expanded)}
          className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-primary transition-opacity hover:opacity-80"
          aria-expanded={expanded}
        >
          {expanded ? (
            <>
              <Minus className="h-4 w-4" aria-hidden="true" />
              Show less
            </>
          ) : (
            <>
              <Plus className="h-4 w-4" aria-hidden="true" />
              Read full profile
            </>
          )}
        </button>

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
  );
}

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
              Venus AI is led by its founders — one side focused on AI strategy, technology,
              governance, privacy, and responsible implementation, the other on growth, partnerships,
              market development, and go-to-market execution.
            </p>
          </div>
        </div>
      </section>

      <section className="py-20 sm:py-28">
        <div className="mx-auto max-w-7xl space-y-12 px-4 sm:px-6 lg:px-8">
          {founders.map((person) => (
            <FounderCard key={person.name} person={person} />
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
