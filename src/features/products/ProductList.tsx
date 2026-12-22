import { ChevronRight, TriangleAlert } from "lucide-react";
import { productHref } from "../../app/router";
import { Button } from "../../design/Button";
import { SkeletonRows } from "../../design/Skeleton";
import { StateMessage } from "../../design/StateMessage";
import { productsResource } from "../../lib/catalog";
import { usePreferences } from "../../lib/preferences";
import { useResource } from "../../lib/resource";
import { useStrings } from "../../lib/strings";
import { ProductMark } from "./ProductMark";

/** All products as rows. Used on Home and on the product overview. */
export function ProductList() {
  const s = useStrings();
  const { language } = usePreferences();
  const products = useResource(productsResource);

  if (products.status === "loading") return <SkeletonRows rows={3} label={s.common.loading} />;
  if (products.status === "error") {
    return (
      <StateMessage
        tone="error"
        icon={TriangleAlert}
        title={s.errors.productsTitle}
        text={products.message}
        action={<Button onClick={() => void productsResource.load()}>{s.common.retry}</Button>}
      />
    );
  }

  return (
    <ul className="border-b border-line">
      {products.data.map((product) => (
        <li key={product.id} className="border-t border-line">
          <a href={productHref(product.id)} className="group flex items-center gap-5 px-3 py-5 transition-colors duration-150 hover:bg-surface">
            <ProductMark product={product} size="medium" />
            <span className="min-w-0 flex-1">
              <span className="font-display block text-[19px]">{product.name}</span>
              <span className="mt-1 block text-muted">{product.tagline[language]}</span>
            </span>
            <span className="text-muted max-sm:hidden">{s.status[product.status]}</span>
            <ChevronRight size={18} aria-hidden className="shrink-0 text-muted transition-transform duration-150 group-hover:translate-x-1 group-hover:text-accent" />
          </a>
        </li>
      ))}
    </ul>
  );
}
