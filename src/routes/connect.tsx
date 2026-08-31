import { useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { Check, Copy, ExternalLink, Terminal } from "lucide-react";

import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { breadcrumbScript } from "@/lib/breadcrumbs";

export const Route = createFileRoute("/connect")({
  head: () => ({
    meta: [
      { title: "Connect an AI Assistant | Venus AI Consulting" },
      {
        name: "description",
        content:
          "Connect ChatGPT, Claude, or Claude Code to the Venus AI Consulting MCP server to let your AI assistant read firm inquiries, representative matters, and practice-area guidance.",
      },
      { property: "og:title", content: "Connect an AI Assistant | Venus AI Consulting" },
      {
        property: "og:description",
        content:
          "Connect ChatGPT, Claude, or Claude Code to the Venus AI Consulting MCP server to let your AI assistant read firm inquiries, representative matters, and practice-area guidance.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    scripts: [breadcrumbScript([{ name: "Agent Connection Instructions", path: "/connect" }])],
  }),
  component: ConnectPage,
});

const APP_NAME = "Venus AI Consulting";
const APP_SLUG = "venus-law";

function useMcpUrl() {
  const [mcpUrl, setMcpUrl] = useState<string>("");
  if (typeof window !== "undefined" && !mcpUrl) {
    setMcpUrl(new URL("/mcp", window.location.origin).toString());
  }
  return mcpUrl || "/mcp";
}

function CopyButton({ value, label }: { value: string; label: string }) {
  const [copied, setCopied] = useState(false);
  return (
    <button
      type="button"
      onClick={async () => {
        try {
          await navigator.clipboard.writeText(value);
          setCopied(true);
          setTimeout(() => setCopied(false), 2000);
        } catch {
          // ignore
        }
      }}
      className="inline-flex items-center gap-1.5 rounded-md border border-input bg-background px-3 py-1.5 text-xs font-medium text-foreground transition-colors hover:bg-accent"
    >
      {copied ? <Check className="h-3.5 w-3.5 text-emerald-600" /> : <Copy className="h-3.5 w-3.5" />}
      {copied ? "Copied" : label}
    </button>
  );
}

function Step({ n, children }: { n: number; children: React.ReactNode }) {
  return (
    <li className="flex gap-3">
      <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-primary/10 text-xs font-semibold text-primary">
        {n}
      </span>
      <div className="pt-0.5 text-sm leading-relaxed text-muted-foreground">{children}</div>
    </li>
  );
}

function ClientSection({
  eyebrow,
  title,
  children,
}: {
  eyebrow: string;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <div className="rounded-lg border border-border bg-background p-6">
      <p className="font-display text-xs font-semibold uppercase tracking-wider text-primary">
        {eyebrow}
      </p>
      <h3 className="mt-1 font-display text-lg font-semibold text-foreground">{title}</h3>
      <ol className="mt-4 space-y-3">{children}</ol>
    </div>
  );
}

function ConnectPage() {
  const mcpUrl = useMcpUrl();
  const claudeCodeCmd = `claude mcp add --scope user --transport http ${APP_SLUG} '${mcpUrl.replace(/'/g, "'\\''")}'`;

  const chatgptCreateUrl =
    "https://chatgpt.com/plugins#settings/Connectors?create-connector=true&redirectAfter=%2Fplugins";
  const chatgptAppsUrl = "https://chatgpt.com/#settings/Connectors/Advanced";
  const claudeCreateUrl = `https://claude.ai/customize/connectors?modal=add-custom-connector&connectorName=${encodeURIComponent(
    APP_NAME,
  )}&connectorUrl=${encodeURIComponent(mcpUrl)}`;

  return (
    <div className="min-h-screen bg-background">
      <Header />

      {/* Hero */}
      <section className="bg-primary pt-16">
        <div className="mx-auto max-w-7xl px-4 pb-20 pt-20 sm:px-6 sm:pb-24 sm:pt-28 lg:px-8">
          <div className="max-w-3xl">
            <p className="font-display text-sm font-semibold uppercase tracking-wider text-primary-foreground/70">
              Agent Integrations
            </p>
            <h1 className="mt-3 font-display text-4xl font-bold tracking-tight text-primary-foreground sm:text-5xl">
              Connect an AI assistant to Venus AI Consulting
            </h1>
            <p className="mt-5 text-lg leading-relaxed text-primary-foreground/80">
              Venus AI Consulting exposes a Model Context Protocol (MCP) server that lets ChatGPT, Claude, and
              other AI assistants read firm inquiries, representative matters, and practice-area
              guidance. Copy the server URL below, paste it into your assistant, and you're ready
              to go.
            </p>
          </div>
        </div>
      </section>

      <main className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        {/* MCP server URL */}
        <div className="rounded-xl border border-border bg-secondary/40 p-6">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="min-w-0">
              <p className="font-display text-xs font-semibold uppercase tracking-wider text-primary">
                MCP server URL
              </p>
              <code className="mt-2 block break-all rounded-md bg-background px-3 py-2 font-mono text-sm text-foreground">
                {mcpUrl}
              </code>
            </div>
            <div className="flex shrink-0 items-center gap-2">
              <CopyButton value={mcpUrl} label="Copy URL" />
            </div>
          </div>
          <p className="mt-4 text-sm text-muted-foreground">
            The URL above matches the live deployment, so it stays correct whether you're on the
            preview or published site.
          </p>
        </div>

        {/* Connect steps */}
        <div className="mt-16">
          <h2 className="font-display text-2xl font-bold text-foreground">Connect</h2>
          <p className="mt-2 text-sm text-muted-foreground">
            Choose your assistant below and follow the steps. Each path ends by pasting the server
            URL above — except Claude Code, which connects with a one-line terminal command.
          </p>

          <div className="mt-8 grid gap-6 lg:grid-cols-2">
            {/* ChatGPT */}
            <ClientSection eyebrow="ChatGPT" title="Connect to ChatGPT">
              <Step n={1}>
                Open the{" "}
                <a
                  href={chatgptAppsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-medium text-primary underline-offset-4 hover:underline"
                >
                  ChatGPT Apps settings
                </a>{" "}
                and enable <strong>Developer mode</strong>. If it's unavailable, ask a ChatGPT
                admin to enable it for you.
              </Step>
              <Step n={2}>
                Open the{" "}
                <a
                  href={chatgptCreateUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-medium text-primary underline-offset-4 hover:underline"
                >
                  New plugin dialog
                </a>{" "}
                to start creating a custom MCP server.
              </Step>
              <Step n={3}>
                Enter <strong>{APP_NAME}</strong> as the name and paste the MCP server URL above
                into the URL field.
              </Step>
              <Step n={4}>
                Review the details, check <em>"I understand and want to continue"</em> (ChatGPT
                shows this for every custom MCP server), then click <strong>Create</strong>.
              </Step>
              <Step n={5}>
                Enable {APP_NAME} from the chat composer, then ask ChatGPT to use the app.
              </Step>
            </ClientSection>

            {/* Claude */}
            <ClientSection eyebrow="Claude" title="Connect to Claude">
              <Step n={1}>
                Open the{" "}
                <a
                  href={claudeCreateUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-medium text-primary underline-offset-4 hover:underline"
                >
                  custom connector dialog
                </a>{" "}
                — the name and URL are prefilled for you.
              </Step>
              <Step n={2}>Review the details and click <strong>Add</strong>.</Step>
              <Step n={3}>
                If the prefilled form doesn't open, go to Claude's{" "}
                <a
                  href="https://claude.ai/customize/connectors"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-medium text-primary underline-offset-4 hover:underline"
                >
                  Connectors page
                </a>
                , choose <em>Add custom connector</em>, name it {APP_NAME}, and paste the MCP
                server URL.
              </Step>
              <Step n={4}>
                Enable the connector from the chat composer, then ask Claude to use the app.
              </Step>
            </ClientSection>

            {/* Claude Code */}
            <ClientSection eyebrow="Claude Code" title="Connect to Claude Code">
              <Step n={1}>
                Run the one-line install command below in a terminal — this is the whole install,
                no config-file editing needed:
                <div className="mt-3 flex items-center justify-between gap-2 rounded-md bg-background px-3 py-2">
                  <code className="break-all font-mono text-xs text-foreground">
                    {claudeCodeCmd}
                  </code>
                  <CopyButton value={claudeCodeCmd} label="Copy" />
                </div>
              </Step>
              <Step n={2}>
                Start Claude Code and run <code className="font-mono text-xs">/mcp</code> to confirm{" "}
                {APP_NAME} is connected.
              </Step>
              <Step n={3}>
                Claude Code may ask you to sign in from that menu — the app protects its MCP tools
                behind authentication.
              </Step>
              <Step n={4}>Ask Claude Code to use the app.</Step>
            </ClientSection>

            {/* Other MCP clients */}
            <ClientSection eyebrow="Other MCP clients" title="Other AI assistants">
              <Step n={1}>Open your assistant's MCP server or custom connector settings.</Step>
              <Step n={2}>Create a new remote MCP server connection.</Step>
              <Step n={3}>Name the connection {APP_NAME} and paste the MCP server URL above.</Step>
              <Step n={4}>Finish any sign-in or authorization prompts.</Step>
              <Step n={5}>
                Enable the connection, then ask your assistant to use the app.
              </Step>
            </ClientSection>
          </div>
        </div>

        {/* Refresh steps */}
        <div className="mt-16">
          <h2 className="font-display text-2xl font-bold text-foreground">
            Refresh after the app changes
          </h2>
          <p className="mt-2 text-sm text-muted-foreground">
            A connected assistant caches the tool list, so after Venus AI Consulting ships updates you'll
            need to refresh the connection to get the latest tools.
          </p>

          <div className="mt-8 grid gap-6 lg:grid-cols-2">
            <ClientSection eyebrow="ChatGPT" title="Refresh in ChatGPT">
              <Step n={1}>
                Open ChatGPT's <strong>Plugins</strong> page and select {APP_NAME}.
              </Step>
              <Step n={2}>
                Scroll down to <strong>Information</strong> and click{" "}
                <strong>Refresh</strong>.
              </Step>
              <Step n={3}>
                ChatGPT can't update an existing app's URL — if it changed, delete the app from
                Plugins and repeat the connect steps above with the latest URL.
              </Step>
              <Step n={4}>Start a new chat and ask ChatGPT to use the app.</Step>
            </ClientSection>

            <ClientSection eyebrow="Claude" title="Refresh in Claude">
              <Step n={1}>
                Open the <strong>Connectors</strong> page and select the {APP_NAME} connector.
              </Step>
              <Step n={2}>Refresh or update the connector's tools.</Step>
              <Step n={3}>
                Claude can't update an existing connector's URL — if it changed, remove the
                connector and repeat the connect steps above with the latest URL.
              </Step>
              <Step n={4}>Ask Claude to use the app.</Step>
            </ClientSection>

            <ClientSection eyebrow="Claude Code" title="Refresh in Claude Code">
              <Step n={1}>
                Start a new Claude Code session — it loads the app's latest tools when it connects.
              </Step>
              <Step n={2}>
                If the URL changed, run{" "}
                <code className="font-mono text-xs">claude mcp remove {APP_SLUG}</code>, then run
                the install command again with the latest quoted URL.
              </Step>
              <Step n={3}>Ask Claude Code to use the app.</Step>
            </ClientSection>

            <ClientSection eyebrow="Other MCP clients" title="Refresh in other clients">
              <Step n={1}>Open your assistant's MCP server or connector settings.</Step>
              <Step n={2}>Select the connection created for {APP_NAME}.</Step>
              <Step n={3}>Refresh the tool list, reload the server, or reconnect it.</Step>
              <Step n={4}>If the URL changed, paste the latest URL from above.</Step>
              <Step n={5}>
                Start a new chat or session and ask the assistant to use the app.
              </Step>
            </ClientSection>
          </div>
        </div>

        {/* What the assistant can do */}
        <div className="mt-16 rounded-xl border border-border bg-secondary/40 p-6">
          <h2 className="font-display text-2xl font-bold text-foreground">
            What your assistant can do
          </h2>
          <p className="mt-2 text-sm text-muted-foreground">
            Once connected, your assistant can ask Venus AI Consulting to retrieve firm inquiries, browse
            representative matters, and pull practice-area guidance — useful for research,
            triage, and client intake support.
          </p>
          <div className="mt-6">
            <Link
              to="/"
              hash="contact"
              className="inline-flex items-center gap-2 rounded-md bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/90"
            >
              Contact Venus AI Consulting
              <ExternalLink className="h-4 w-4" />
            </Link>
          </div>
        </div>

        {/* Claude Code hint */}
        <div className="mt-6 flex items-start gap-3 rounded-lg border border-border bg-background p-4">
          <Terminal className="mt-0.5 h-5 w-5 shrink-0 text-primary" />
          <p className="text-sm text-muted-foreground">
            Prefer the terminal? Claude Code connects with a single command — find it in the
            Claude Code section above. Other assistants use the URL at the top of this page.
          </p>
        </div>
      </main>

      <Footer />
    </div>
  );
}
