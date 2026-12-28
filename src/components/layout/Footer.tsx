import { ArrowUpRight } from "lucide-react";
import { getProfile } from "@/lib/data";

const FOOTER_CONTACT_TYPES = new Set(["linkedin", "github", "email"]);

export function Footer() {
  const { name, role, location, contacts } = getProfile();
  const footerContacts = contacts.filter((contact) => FOOTER_CONTACT_TYPES.has(contact.type));

  return (
    <footer className="mt-auto w-full border-t border-border bg-ground">
      <div className="mx-auto flex w-full max-w-[1040px] flex-col gap-5 px-5 py-8 sm:px-6 md:flex-row md:items-center md:justify-between">
        <div className="flex flex-col gap-1">
          <p className="text-sm font-medium text-ink">© 2026 {name}</p>
          <p className="font-mono text-xs text-ink-muted">
            {role} · {location}
          </p>
        </div>

        <nav aria-label="Links de contato no rodapé">
          <ul className="flex flex-wrap items-center gap-x-6 gap-y-2">
            {footerContacts.map((contact) => {
              const opensNewTab =
                contact.url.startsWith("https://") || contact.url.startsWith("http://");

              return (
                <li key={contact.type}>
                  <a
                    href={contact.url}
                    target={opensNewTab ? "_blank" : undefined}
                    rel={opensNewTab ? "noreferrer" : undefined}
                    className="inline-flex items-center gap-1 rounded-sm font-mono text-xs text-ink-secondary underline-offset-4 transition-colors hover:text-accent hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-ground"
                  >
                    <span>{contact.name}</span>
                    {opensNewTab ? (
                      <>
                        <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                        <span className="sr-only"> (abre em nova aba)</span>
                      </>
                    ) : null}
                  </a>
                </li>
              );
            })}
          </ul>
        </nav>
      </div>
    </footer>
  );
}
