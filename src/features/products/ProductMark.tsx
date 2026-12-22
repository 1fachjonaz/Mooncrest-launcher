import type { Product } from "../../lib/catalog";

const SIZES = {
  small: "size-[18px] text-[8px] rounded-sm",
  medium: "size-12 text-[15px] rounded-md",
  large: "size-20 text-[24px] rounded-lg",
};

/** "Crest AI" -> "CA", "MoonCrest Engine" -> "ME" */
const initials = (name: string) => name.split(/\s+/).map((word) => word.charAt(0)).join("").slice(0, 2).toUpperCase();

/** The product logo, or its initials while there is no logo yet. */
export function ProductMark({ product, size }: { product: Product; size: keyof typeof SIZES }) {
  if (product.media.logo) {
    return <img src={product.media.logo} alt="" className={`${SIZES[size]} shrink-0 object-contain`} />;
  }
  return (
    <span aria-hidden className={`${SIZES[size]} font-display grid shrink-0 place-items-center border border-line-strong text-ink`}>
      {initials(product.name)}
    </span>
  );
}
