import { TriangleAlert } from "lucide-react";
import type { ReactNode } from "react";
import { Button } from "../../design/Button";
import { Page, Section } from "../../design/Page";
import { SkeletonRows } from "../../design/Skeleton";
import { StateMessage } from "../../design/StateMessage";
import { productsResource, type Product } from "../../lib/catalog";
import { usePreferences } from "../../lib/preferences";
import { useResource } from "../../lib/resource";
import { formatDate, useStrings } from "../../lib/strings";
import { ProductMark } from "./ProductMark";

export function ProductPage({ id, notFound }: { id: string; notFound: ReactNode }) {
  const s = useStrings();
  const products = useResource(productsResource);

  if (products.status === "loading") {
    return (
      <Page>
        <SkeletonRows rows={1} label={s.common.loading} />
      </Page>
    );
  }
  if (products.status === "error") {
    return (
      <Page>
        <StateMessage
          tone="error"
          icon={TriangleAlert}
          title={s.errors.productsTitle}
          text={products.message}
          action={<Button onClick={() => void productsResource.load()}>{s.common.retry}</Button>}
        />
      </Page>
    );
  }
  const product = products.data.find((entry) => entry.id === id);
  return product ? <ProductDetails product={product} /> : notFound;
}

/** Sections without data are left out instead of being filled with guesses. */
function ProductDetails({ product }: { product: Product }) {
  const s = useStrings();
  const { language } = usePreferences();
  const { screenshots } = product.media;
  const latest = product.releases[0];

  return (
    <Page>
      <header className="flex items-center gap-7 border-b border-line pb-10 max-sm:flex-col max-sm:items-start">
        <ProductMark product={product} size="large" />
        <div>
          <h1 className="font-display text-[42px]">{product.name}</h1>
          <p className="mt-2 text-[16px] text-muted">{product.tagline[language]}</p>
        </div>
      </header>

      <div className="mt-10 grid gap-12 lg:grid-cols-[1fr_280px]">
        <div>
          <Section title={s.products.about}>
            <p className="max-w-[62ch] text-[16px]">{product.description[language]}</p>
            {!latest && <p className="mt-5 max-w-[62ch] border-l-2 border-accent pl-4 text-muted">{s.products.notReleased}</p>}
          </Section>

          {screenshots.length > 0 && (
            <Section title={s.products.screenshots}>
              <div className="grid gap-4 sm:grid-cols-2">
                {screenshots.map((shot) => (
                  <figure key={shot.src}>
                    <img src={shot.src} alt={shot.caption[language]} loading="lazy" className="rounded-md border border-line" />
                    <figcaption className="mt-2 text-muted">{shot.caption[language]}</figcaption>
                  </figure>
                ))}
              </div>
            </Section>
          )}

          {latest && (
            <Section title={s.products.changelog}>
              {product.releases.map((release) => (
                <article key={release.version} className="border-t border-line py-5">
                  <h3 className="font-semibold tabular-nums">{release.version}</h3>
                  <p className="text-muted">{formatDate(release.published_at, language)}</p>
                  <ul className="mt-3 list-disc space-y-1 pl-5">
                    {release.notes.map((note) => (
                      <li key={note[language]}>{note[language]}</li>
                    ))}
                  </ul>
                </article>
              ))}
            </Section>
          )}
        </div>

        <aside>
          <h2 className="mb-4 text-[17px] font-semibold">{s.products.details}</h2>
          <dl>
            <Fact label={s.products.statusLabel}>{s.status[product.status]}</Fact>
            <Fact label={s.products.version}>{latest?.version ?? s.products.noVersion}</Fact>
            {product.requirements && (
              <Fact label={s.products.requirements}>
                <ul className="space-y-1">
                  {product.requirements.map((item) => (
                    <li key={item[language]}>{item[language]}</li>
                  ))}
                </ul>
              </Fact>
            )}
          </dl>
        </aside>
      </div>
    </Page>
  );
}

function Fact({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className="border-t border-line py-3">
      <dt className="text-muted">{label}</dt>
      <dd className="font-medium">{children}</dd>
    </div>
  );
}
