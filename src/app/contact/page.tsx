import { ArrowUpRight, Clock, MapPin } from "lucide-react";
import { ContactCard, type ContactCardIcon } from "@/components/contact/ContactCard";
import { CopyEmailButton } from "@/components/contact/CopyEmailButton";
import { Button } from "@/components/ui/Button";
import { PageContainer } from "@/components/ui/PageContainer";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { StatusBadge } from "@/components/ui/StatusBadge";
import { getProfile } from "@/lib/data";
import { createPageMetadata } from "@/lib/seo";

export const metadata = createPageMetadata({
  title: "Contato",
  description:
    "Entre em contato por e-mail, LinkedIn ou GitHub para conversar sobre oportunidades, projetos e desenvolvimento web.",
  path: "/contact",
});

const CONTACT_ICON_MAP: Record<string, ContactCardIcon> = {
  email: "mail",
  linkedin: "linkedin",
  github: "github",
};

function getContactIcon(type: string): ContactCardIcon {
  return CONTACT_ICON_MAP[type] ?? "mail";
}

export default function ContactPage() {
  const profile = getProfile();
  const emailContact = profile.contacts.find((contact) => contact.type === "email");
  const otherContacts = profile.contacts.filter((contact) => contact.type !== "email");

  return (
    <PageContainer className="py-10 sm:py-14">
      <header className="mb-10 sm:mb-12">
        <SectionHeading
          scale="page"
          eyebrow="Contato"
          as="h1"
          title="Vamos conversar"
          subtitle="Aberto a conversar sobre oportunidades, projetos e tecnologia. Escolha o canal que preferir."
        />
      </header>

      <section aria-label="Canais de contato e disponibilidade" className="space-y-5">
        <div className="grid gap-5 lg:grid-cols-12">
          {emailContact ? (
            <div className="lg:col-span-7">
              <ContactCard
                icon="mail"
                featured
                channel={emailContact.name}
                handle={emailContact.handle}
                description={emailContact.description}
                actions={
                  <>
                    <CopyEmailButton email={emailContact.handle} />
                    <Button href={emailContact.url} tone="outline" size="sm">
                      <span>Abrir e-mail</span>
                      <ArrowUpRight aria-hidden="true" className="h-3.5 w-3.5" />
                    </Button>
                  </>
                }
              />
            </div>
          ) : null}

          <article
            className={
              emailContact
                ? "flex h-full flex-col justify-between gap-6 rounded-2xl border border-border bg-surface p-6 sm:p-7 lg:col-span-5"
                : "flex h-full flex-col justify-between gap-6 rounded-2xl border border-border bg-surface p-6 sm:p-7 lg:col-span-12"
            }
          >
            <div className="space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-border bg-surface-subtle text-ink-secondary">
                  <MapPin aria-hidden="true" className="h-5 w-5" />
                </span>
                <StatusBadge label={profile.availability} />
              </div>

              <div>
                <p className="font-mono text-xs uppercase tracking-[0.06em] text-ink-muted">
                  Disponibilidade &amp; Localização
                </p>
                <h2 className="mt-1.5 font-display text-xl font-semibold tracking-tight text-ink">
                  {profile.location}
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-ink-secondary">
                  {profile.availabilityDetail.description}
                </p>
              </div>
            </div>

            <p className="flex items-center gap-2 border-t border-border pt-4 font-mono text-xs text-ink-muted">
              <Clock aria-hidden="true" className="h-3.5 w-3.5 shrink-0 text-accent" />
              <span>{profile.availabilityDetail.timezone}</span>
            </p>
          </article>
        </div>

        {otherContacts.length > 0 ? (
          <ul className="grid gap-5 sm:grid-cols-2">
            {otherContacts.map((contact) => {
              const isExternal =
                contact.url.startsWith("http://") || contact.url.startsWith("https://");

              return (
                <li key={contact.type}>
                  <ContactCard
                    icon={getContactIcon(contact.type)}
                    channel={contact.name}
                    handle={contact.handle}
                    description={contact.description}
                    href={contact.url}
                    external={isExternal}
                  />
                </li>
              );
            })}
          </ul>
        ) : null}
      </section>
    </PageContainer>
  );
}
