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
                alt="Venus AI Consulting"
                width={971}
                height={947}
                loading="lazy"
                decoding="async"
                className="h-20 w-auto object-contain object-left"
              />
              <span className="mt-2 block font-display text-lg font-semibold tracking-tight text-foreground">
                Venus AI Consulting
              </span>
            </Link>
            <p className="mt-3 max-w-xs text-sm text-muted-foreground">
              Consulting and technical advisory for intellectual property, data privacy, and AI governance and deployment.
            </p>
          </div>

          <div>
            <h3 className="font-display text-sm font-semibold uppercase tracking-wider text-foreground">
              Services
            </h3>
            <ul className="mt-4 space-y-2 text-sm text-muted-foreground">
              <li>
                <Link to="/services/implementation" className="hover:text-foreground">
                  Implementation
                </Link>
              </li>
              <li>
                <Link to="/services/legal-tech" className="hover:text-foreground">
                  Legal Tech &amp; Tools
                </Link>
              </li>
              <li>
                <Link to="/services/governance" className="hover:text-foreground">
                  Governance
                </Link>
              </li>
              <li>
                <Link to="/services/strategy" className="hover:text-foreground">
                  Strategy
                </Link>
              </li>
              <li>
                <Link to="/matters" className="hover:text-foreground">
                  Representative Matters
                </Link>
              </li>
              <li>
                <Link to="/fees" className="hover:text-foreground">
                  Fee Structures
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
            </ul>
          </div>

          <div>
            <h3 className="font-display text-sm font-semibold uppercase tracking-wider text-foreground">Contact</h3>
            <ul className="mt-4 space-y-3 text-sm text-muted-foreground">
              <li className="flex items-start gap-3">
                <Mail className="mt-0.5 h-4 w-4 shrink-0" />
                <a href="mailto:mthorner@venusaiconsulting.com" className="hover:text-foreground">
                  mthorner@venusaiconsulting.com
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
            <Link to="/auth" className="hover:text-foreground">
              Administrator Sign In
            </Link>
          </div>

        </div>

        <p className="mt-8 max-w-4xl text-xs leading-relaxed text-muted-foreground/80">
          The information posted on this site does not constitute legal advice, including the work performed by our expert consultants. Please consult with our legal partners or your own counsel if you require the services of an attorney.
        </p>
      </div>
    </footer>
  );
}
