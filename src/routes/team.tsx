import { useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Mail, Plus, Minus } from "lucide-react";

import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import micahHeadshot from "@/assets/micah-thorner.jpg.asset.json";
import yogeshHeadshot from "@/assets/yogesh-bhandari-headshot.png.asset.json";

export const Route = createFileRoute("/team")({
  head: () => ({
    meta: [
      { title: "Leadership | Venus AI" },
      {
        name: "description",
        content:
          "Meet Venus AI co-founders Micah Thorner, CEO, and Yogesh Bhandari, CTO, bringing together AI governance, privacy, engineering leadership, and cloud architecture.",
      },
      { property: "og:title", content: "Leadership | Venus AI" },
      {
        property: "og:description",
        content:
          "Meet Micah Thorner, Co-Founder and CEO, and Yogesh Bhandari, Co-Founder and CTO: complementary leadership across responsible AI strategy and technical implementation.",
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
  email?: string;
  website?: string;
  photo?: string;
  summary: string;
  bio: string[];
  focus: string[];
  experience?: string[];
};

const founders: Founder[] = [
  {
    name: "Micah Thorner",
    title: "Co-Founder and CEO",
    subtitle: "AI, Technology, Privacy & Governance",
    email: "micah@venusaipros.com",
    photo: micahHeadshot.url,
    summary:
      "Technology, privacy, and AI leader with more than 18 years of experience across in-house, intergovernmental, and law firm roles. Micah brings executive leadership and practical governance experience to help organizations connect AI strategy, responsible implementation, and business priorities.",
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
      "Micah Thorner is Co-Founder and CEO of Venus AI. Her career brings together technology leadership, privacy, product development, and global regulation, with a focus on helping organizations translate complex requirements into practical decisions about artificial intelligence and emerging technology.",
      "Over more than 18 years, Micah has advised technology companies and executive teams on rapidly evolving digital products, privacy, governance, and regulation. She brings experience across corporate, intergovernmental, and law firm settings to the challenges leadership teams face when adopting AI.",
      "Her in-house leadership experience includes serving as Associate General Counsel and Privacy & Product Counsel for the Roku platform and as Senior Privacy Counsel at Adobe, where she worked across global privacy, product development, data governance, regulated industries, and emerging technology.",
      "Micah has also worked directly with the legal teams at Meta and TikTok on artificial intelligence, emerging technologies, and related tools. This experience gives her a unique perspective on how some of the world\u2019s largest technology platforms approach innovation, AI governance, product development, regulatory risk, and responsible technology adoption at scale.",
      "Earlier in her career, Micah practiced privacy, e-commerce, and technology law at DLA Piper, served as a legal adviser to the Secretary General of the Hague Conference on Private International Law, and later became General Counsel and Vice President of Legal and Compliance for Ingenico ePayments, overseeing complex legal, regulatory, compliance, and data matters across an international technology and payments business.",
      "At Venus AI, Micah brings together Big Tech experience, international regulatory expertise, executive legal leadership, and hands-on work with emerging AI technologies.",
      "She works with organizations to move beyond theoretical discussions about artificial intelligence and into responsible implementation \u2014 helping leadership teams develop AI strategy, governance frameworks, privacy programs, product approaches, risk-management systems, and practical structures that allow businesses to innovate with confidence.",
      "Her consulting approach connects executive priorities with the work of product, technology, security, and compliance teams. She helps organizations clarify where AI can create value, identify the decisions that require oversight, and build governance into implementation rather than treating it as a separate exercise.",
      "As CEO, Micah brings that perspective to Venus AI's strategy and client engagements, working alongside technical leadership to align AI adoption with business objectives, privacy expectations, and accountable decision-making.",
      "Micah earned her J.D. from Georgetown University Law Center and holds the CIPP/E privacy credential.",
    ],
  },
  {
    name: "Yogesh Bhandari",
    title: "Co-Founder and CTO",
    photo: yogeshHeadshot.url,
    subtitle: "Engineering Leadership, Cloud Architecture & Applied AI",
    email: "yogesh@venusaipros.com",
    summary:
      "Engineering leader and systems architect with experience building technology teams, modernizing cloud platforms, and designing AI systems. Yogesh combines hands-on software engineering with technical leadership across infrastructure, distributed systems, and reliable delivery.",
    experience: ["CloudCheers", "Gamemano", "Veda Studios", "AITC International", "Numeric Mind"],
    focus: [
      "Applied AI and retrieval systems",
      "Cloud architecture and reliability",
      "Engineering leadership and delivery",
      "Secure systems and automation",
    ],
    bio: [
      "Yogesh Bhandari is Co-Founder and CTO of Venus AI. His professional background spans engineering leadership, cloud infrastructure, distributed backends, and applied AI architecture, combining technical strategy with hands-on development.",
      "He co-founded CloudCheers, where his work includes advising growing companies on AI architecture, cloud infrastructure, cost optimization, and system reliability. His approach emphasizes matching technical decisions to business priorities and the capacity of the team that will operate the systems.",
      "Previously, Yogesh served as CTO at Gamemano and Veda Studios, leading engineering teams and platform development. His experience includes modernizing backend architectures, establishing automated delivery practices, and building the engineering standards that support growing organizations.",
      "At AITC International, he led an enterprise technology division as Chief Operations Officer. Earlier, as Python Team Lead at Numeric Mind, he worked on clinical research data and analytics platforms, gaining experience with engineering in a regulated research environment.",
      "His technical focus includes retrieval-augmented generation, AI tool-calling boundaries, model deployment, and inference cost management. He also works across cloud platforms, container orchestration, infrastructure automation, database optimization, and event-driven systems.",
      "At Venus AI, Yogesh brings this engineering perspective to the CTO role, complementing Micah's strategy, privacy, and governance background with a focus on practical architecture, dependable implementation, and technical oversight.",
    ],
  },
];

function FounderCard({ person }: { person: Founder }) {
  const [expanded, setExpanded] = useState(false);

  return (
    <article className="grid gap-8 rounded-xl border border-border bg-card p-6 shadow-sm sm:p-8 md:grid-cols-[minmax(0,220px)_minmax(0,1fr)] lg:grid-cols-[minmax(0,260px)_minmax(0,1fr)] lg:gap-12 lg:p-10">
      <div className="min-w-0">
        <div className="flex aspect-square w-full max-w-[260px] items-center justify-center overflow-hidden rounded-xl bg-secondary">
          {person.photo ? (
            <img
              src={person.photo}
              alt={`Portrait of ${person.name}`}
              className="h-full w-full object-cover"
              loading="lazy"
            />
          ) : (
            <span aria-hidden="true" className="font-display text-6xl font-semibold tracking-tight text-primary">
              {person.name.split(" ").map((part) => part.charAt(0)).join("")}
            </span>
          )}
        </div>
        {person.email && (
          <a
            href={`mailto:${person.email}`}
            className="mt-3 inline-flex min-h-11 max-w-full items-center gap-2 rounded-sm text-sm font-medium text-primary underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary"
          >
            <Mail className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span className="break-all">{person.email}</span>
          </a>
        )}
        {person.website && (
          <a href={person.website} target="_blank" rel="noreferrer" className="mt-5 inline-flex items-center gap-2 text-sm font-medium text-primary underline-offset-4 hover:underline">
            Professional background
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </a>
        )}
      </div>

      <div className="min-w-0">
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
        <div className="mx-auto max-w-7xl px-4 pb-16 pt-12 sm:px-6 sm:pb-20 sm:pt-20 lg:px-8">
          <div className="max-w-3xl">
            <p className="font-display text-sm font-semibold uppercase tracking-wider text-primary-foreground/70">
              Leadership
            </p>
            <h1 className="mt-4 font-display text-4xl font-semibold leading-tight tracking-tight text-primary-foreground sm:text-5xl">
              Leadership
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-relaxed text-primary-foreground/80">
              Venus AI is led by co-founders Micah Thorner and Yogesh Bhandari, bringing complementary expertise across AI strategy, governance, privacy, engineering, and cloud architecture to turn complex capabilities into practical business outcomes.
            </p>
          </div>
        </div>
      </section>

      <section className="py-12 sm:py-20">
        <div className="mx-auto max-w-7xl space-y-8 px-4 sm:space-y-12 sm:px-6 lg:px-8">
          {founders.map((person) => (
            <FounderCard key={person.name} person={person} />
          ))}
          <div className="mx-auto max-w-4xl border-t border-border pt-10 sm:pt-12">
            <h2 className="mb-6 text-center font-display text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
              Learn more about our Founders in this short video
            </h2>
            <div className="aspect-video overflow-hidden rounded-xl border border-border bg-primary shadow-sm">
              <iframe
                src="https://www.youtube-nocookie.com/embed/ebxqq8qn2i8?rel=0"
                title="Meet the Venus AI co-founders"
                className="h-full w-full border-0"
                loading="lazy"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                referrerPolicy="strict-origin-when-cross-origin"
                allowFullScreen
              />
            </div>
          </div>
        </div>
      </section>

      <section className="border-t border-border bg-secondary/40 py-20 sm:py-24">
        <div className="mx-auto max-w-3xl px-4 text-center sm:px-6 lg:px-8">
          <h2 className="font-display text-3xl font-semibold tracking-tight text-foreground">
            Work directly with our co-founders.
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-lg leading-relaxed text-muted-foreground">
            Start a conversation with our co-founders about your AI strategy, governance, and implementation needs.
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
