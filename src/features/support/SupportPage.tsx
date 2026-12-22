import { ChevronDown } from "lucide-react";
import { ExternalLink } from "../../design/ExternalLink";
import { Page, PageHeader, Section } from "../../design/Page";
import { useStrings } from "../../lib/strings";

const SOURCE_URL = "https://github.com/1fachjonaz/Mooncrest-launcher";

export function SupportPage() {
  const s = useStrings();
  return (
    <Page>
      <PageHeader title={s.support.title} text={s.support.text} />
      <Section title={s.support.faq}>
        <div className="border-b border-line">
          {s.support.items.map((item) => (
            <details key={item.q} className="group border-t border-line">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-4 font-medium hover:text-accent-hover">
                {item.q}
                <ChevronDown size={18} aria-hidden className="shrink-0 text-muted transition-transform duration-150 group-open:rotate-180" />
              </summary>
              <p className="max-w-[62ch] pb-5 text-muted">{item.a}</p>
            </details>
          ))}
        </div>
      </Section>
      <Section title={s.support.links}>
        <ExternalLink url={SOURCE_URL} label={s.support.source} />
      </Section>
    </Page>
  );
}
