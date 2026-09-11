import { createFileRoute, Link } from "@tanstack/react-router";
import { UserRound } from "lucide-react";

export const Route = createFileRoute("/team")({
  head: () => ({
    meta: [
      { title: "Our Team | Venus AI" },
      {
        name: "description",
        content:
          "Meet the co-founders of Venus AI: Micah Thorner and Philip C. Obermeyer Jr. Full bios and photos coming soon.",
      },
      { property: "og:title", content: "Our Team | Venus AI" },
      {
        property: "og:description",
        content:
          "Meet the co-founders of Venus AI: Micah Thorner and Philip C. Obermeyer Jr.",
      },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "https://venusaipros.com/team" },
      { name: "twitter:card", content: "summary" },
    ],
    links: [{ rel: "canonical", href: "https://venusaipros.com/team" }],
  }),
  component: TeamPage,
});

const founders = [
  {
    name: "Micah Thorner",
    title: "Co-Founder",
    email: "micah@venusaipros.com",
  },
  {
    name: "Philip C. Obermeyer Jr.",
    title: "Co-Founder & Chief Business Officer",
    email: "philip@venusaipros.com",
  },
];

function TeamPage() {
  return (
    <main className="bg-background">
      <section className="border-b border-border bg-primary">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
          <p className="font-display text-sm font-semibold uppercase tracking-wider text-primary-foreground/70">
            About Us
          </p>
          <h1 className="mt-4 font-display text-4xl font-semibold leading-tight tracking-tight text-primary-foreground sm:text-5xl">
            Our team.
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-primary-foreground/80">
            Venus AI is led by its co-founders, combining deep experience across intellectual
            property, data privacy and protection, and AI operations and governance.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid gap-8 md:grid-cols-2">
          {founders.map((person) => (
            <article
              key={person.name}
              className="rounded-lg border border-border bg-card p-8 shadow-sm"
            >
              <div className="flex h-28 w-28 items-center justify-center rounded-full bg-secondary">
                <UserRound aria-hidden="true" className="h-14 w-14 text-muted-foreground/60" />
              </div>
              <h2 className="mt-6 font-display text-2xl font-semibold tracking-tight text-foreground">
                {person.name}
              </h2>
              <p className="mt-1 font-display text-sm font-semibold uppercase tracking-wider text-accent-foreground">
                {person.title}
              </p>
              <p className="mt-4 leading-relaxed text-muted-foreground">
                Photo and full biography coming soon.
              </p>
              <a
                href={`mailto:${person.email}`}
                className="mt-4 inline-block text-sm font-medium text-primary underline-offset-4 hover:underline"
              >
                {person.email}
              </a>
            </article>
          ))}
        </div>

        <div className="mt-12 rounded-lg border border-border bg-secondary/40 p-8 text-center">
          <h2 className="font-display text-xl font-semibold tracking-tight text-foreground">
            Want to work with us?
          </h2>
          <p className="mx-auto mt-2 max-w-xl text-muted-foreground">
            Tell us about your IP, privacy, or AI governance challenge and we will follow up
            promptly.
          </p>
          <Link
            to="/"
            hash="contact"
            className="mt-6 inline-block rounded-md bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/90"
          >
            Contact us
          </Link>
        </div>
      </section>
    </main>
  );
}
