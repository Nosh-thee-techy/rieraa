import { ArrowUpRight, BriefcaseBusiness, CodeXml, Mail, Phone, type LucideIcon } from "lucide-react";
import { contactLinks, type ContactChannel } from "@/config/contact";

const icons: Record<ContactChannel, LucideIcon> = {
  email: Mail,
  phone: Phone,
  linkedin: BriefcaseBusiness,
  github: CodeXml,
};

/**
 * The four contact links, read from `src/config/contact.ts`.
 * `compact` is the footer list; `rows` is the larger list in the hub band.
 */
export function ContactLinks({ variant, className }: { variant: "compact" | "rows"; className?: string }) {
  if (variant === "compact") {
    return (
      <ul className={`small grid gap-x-8 gap-y-4 sm:grid-cols-2 lg:grid-cols-4 ${className ?? ""}`}>
        {contactLinks.map((item) => {
          const Icon = icons[item.channel];
          return (
            <li key={item.channel} className="min-w-0">
              <a
                href={item.href}
                className="group flex items-start gap-3 no-underline"
                {...(item.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
              >
                <Icon size={18} className="mt-0.5 flex-none text-fg-muted" aria-hidden="true" />
                <span className="min-w-0">
                  <span className="fine muted block">{item.label}</span>
                  <span className="link [overflow-wrap:anywhere]">{item.value}</span>
                  {item.external ? <span className="sr-only"> (opens in a new tab)</span> : null}
                </span>
              </a>
            </li>
          );
        })}
      </ul>
    );
  }

  return (
    <ul className={`flex flex-col border-b border-rule ${className ?? ""}`}>
      {contactLinks.map((item, index) => {
        const Icon = icons[item.channel];
        return (
          <li key={item.channel} data-reveal style={{ "--i": index } as React.CSSProperties}>
            <a
              href={item.href}
              className="tile group flex items-center gap-4 border-t border-rule py-5 no-underline"
              {...(item.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
            >
              <Icon size={22} className="flex-none text-accent-text" aria-hidden="true" />
              <span className="min-w-0 flex-1">
                <span className="label block">{item.label}</span>
                <span className="mt-1 block font-serif text-[clamp(1.125rem,1rem+0.7vw,1.5rem)] leading-tight [overflow-wrap:anywhere]">
                  {item.value}
                </span>
                {item.external ? <span className="sr-only"> (opens in a new tab)</span> : null}
              </span>
              <ArrowUpRight size={20} className="tile-arrow flex-none text-fg-muted" aria-hidden="true" />
            </a>
          </li>
        );
      })}
    </ul>
  );
}
