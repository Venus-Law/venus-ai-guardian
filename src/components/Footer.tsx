import { Link } from "@tanstack/react-router";
import { Mail, MapPin, Phone } from "lucide-react";
import logo from "@/assets/venus-flagship-logo.png.asset.json";

export function Footer() {
  return (
    <footer className="dark border-t border-border bg-background text-foreground">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
          <div>
            <Link to="/" className="inline-block">
              <img
                src={logo.url}
                alt="Venus AI"
                width={320}
                height={312}
                loading="lazy"
                decoding="async"
                className="h-20 w-auto object-contain object-left"
              />
              <span className="mt-2 block font-display text-lg font-semibold tracking-tight text-foreground">
                Venus AI
              </span>
            </Link>
            <p className="mt-3 max-w-xs text-sm text-muted-foreground">
              AI strategy, implementation, governance, and intelligent systems for organizations turning AI into an
              operating advantage.
            </p>
          </div>

          <div>
            <h3 className="font-display text-sm font-semibold uppercase tracking-wider text-foreground">
              Capabilities
            </h3>
            <ul className="mt-4 space-y-2 text-sm text-muted-foreground">
              <li>
                <Link to="/services/strategy" className="hover:text-foreground">
                  AI Strategy
                </Link>
              </li>
              <li>
                <Link to="/services/implementation" className="hover:text-foreground">
                  AI Implementation
                </Link>
              </li>
              <li>
                <Link to="/services/governance" className="hover:text-foreground">
                  AI Governance
                </Link>
              </li>
              <li>
                <Link to="/services/tools" className="hover:text-foreground">
                  AI Tools &amp; Solutions
                </Link>
              </li>
              <li>
                <Link to="/matters" className="hover:text-foreground">
                  How We Help
                </Link>
              </li>
              <li>
                <Link to="/industries" className="hover:text-foreground">
                  Industries
                </Link>
              </li>
              <li>
                <Link to="/venus-shield" className="hover:text-foreground">
                  Venus Shield (pilot testing phase)
                </Link>
              </li>
              <li>
                <Link to="/fees" className="hover:text-foreground">
                  Engagement Models
                </Link>
              </li>
              <li>
                <Link to="/partners" className="hover:text-foreground">
                  Partner Program
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-display text-sm font-semibold uppercase tracking-wider text-foreground">
              AI Tools
            </h3>
            <ul className="mt-4 space-y-2 text-sm text-muted-foreground">
              <li>
                <Link to="/ai-tools" className="hover:text-foreground">
                  AI Tools Overview
                </Link>
              </li>
              <li>
                <Link to="/tools" className="hover:text-foreground">
                  Tool Directory
                </Link>
              </li>
              <li>
                <Link to="/policy-generator" className="hover:text-foreground">
                  Policy Builder
                </Link>
              </li>
              <li>
                <Link to="/knowledge" className="hover:text-foreground">
                  Knowledge Assistant
                </Link>
              </li>
              <li>
                <Link to="/connect" className="hover:text-foreground">
                  Connect an AI Assistant
                </Link>
              </li>
              <li>
                <Link to="/insights" className="hover:text-foreground">
                  Venus Intelligence
                </Link>
              </li>
              <li>
                <Link to="/team" className="hover:text-foreground">
                  Our Team
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-display text-sm font-semibold uppercase tracking-wider text-foreground">Contact</h3>
            <ul className="mt-4 space-y-3 text-sm text-muted-foreground">
              <li className="flex items-start gap-3">
                <Mail className="mt-0.5 h-4 w-4 shrink-0" />
                <a href="mailto:micah@venusaipros.com" className="hover:text-foreground">
                  micah@venusaipros.com
                </a>
              </li>
              <li className="flex items-start gap-3">
                <Phone className="mt-0.5 h-4 w-4 shrink-0" />
                <a href="tel:+12248303120" className="hover:text-foreground">
                  +1 (224) 830-3120
                </a>
              </li>
              <li className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0" />
                <span>Silicon Valley, CA</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-border pt-8 text-sm text-muted-foreground sm:flex-row">
          <p>© {new Date().getFullYear()} Venus AI LLC. All rights reserved.</p>
          <div className="flex flex-wrap justify-center gap-x-6 gap-y-2">
            <Link to="/privacy" className="hover:text-foreground">
              Privacy Policy
            </Link>
            <Link to="/cookie-policy" className="hover:text-foreground">
              Cookie Policy
            </Link>
            <Link to="/terms" className="hover:text-foreground">
              Terms of Use
            </Link>
            <Link to="/portal" className="hover:text-foreground">
              Client Portal
            </Link>
            <Link to="/auth" className="hover:text-foreground">
              Administrator Sign In
            </Link>
          </div>

        </div>

        <p className="mt-8 max-w-4xl text-xs leading-relaxed text-muted-foreground/80">
          Venus AI provides strategic, operational, technology, and governance consulting. When an engagement requires
          formal legal advice or representation, legal services are provided separately by qualified legal counsel.
          Nothing on this site is legal advice or creates an attorney-client relationship.
        </p>
      </div>
    </footer>
  );
}
