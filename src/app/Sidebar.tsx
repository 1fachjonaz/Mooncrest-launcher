import { CircleHelp, Download, House, LayoutGrid, Newspaper, Settings, User, type LucideIcon } from "lucide-react";
import type { ReactNode } from "react";
import { BrandMark } from "../design/BrandMark";
import { ProductMark } from "../features/products/ProductMark";
import { productsResource } from "../lib/catalog";
import { useResource } from "../lib/resource";
import { useStrings } from "../lib/strings";
import { href, productHref, useRoute, type SimplePage } from "./router";

function NavLink({ to, current, label, children }: { to: string; current: boolean; label: string; children: ReactNode }) {
  return (
    <a
      href={to}
      title={label}
      aria-current={current ? "page" : undefined}
      className="relative flex h-10 items-center gap-3 rounded-md px-3 font-medium text-muted transition-colors duration-150 before:absolute before:inset-y-2.5 before:left-0 before:w-0.5 before:rounded-sm before:bg-transparent hover:bg-raised hover:text-ink aria-[current=page]:bg-raised aria-[current=page]:text-ink aria-[current=page]:before:bg-accent max-md:justify-center"
    >
      {children}
      <span className="truncate max-md:sr-only">{label}</span>
    </a>
  );
}

export function Sidebar() {
  const s = useStrings();
  const route = useRoute();
  const products = useResource(productsResource);

  const link = (page: SimplePage, label: string, Icon: LucideIcon) => (
    <NavLink to={href(page)} label={label} current={route.page === page}>
      <Icon size={18} strokeWidth={1.75} aria-hidden className="shrink-0" />
    </NavLink>
  );

  return (
    <nav aria-label={s.nav.label} className="flex w-60 shrink-0 flex-col overflow-y-auto border-r border-line bg-surface p-3 max-md:w-16">
      <a href={href("home")} aria-label="MoonCrest" className="mb-6 flex items-center gap-3 rounded-md px-3 py-3 max-md:justify-center max-md:px-0">
        <BrandMark className="w-8 shrink-0" />
        <span className="font-display text-[17px] max-md:hidden">MoonCrest</span>
      </a>

      {link("home", s.nav.home, House)}

      <div className="my-4 border-y border-line py-4">
        <h2 className="mb-2 px-3 text-[12px] font-semibold uppercase tracking-[0.06em] text-muted max-md:sr-only">{s.nav.products}</h2>
        {link("products", s.nav.allProducts, LayoutGrid)}
        {products.status === "ready" &&
          products.data.map((product) => (
            <NavLink key={product.id} to={productHref(product.id)} label={product.name} current={route.page === "product" && route.id === product.id}>
              <ProductMark product={product} size="small" />
            </NavLink>
          ))}
      </div>

      {link("downloads", s.nav.downloads, Download)}
      {link("news", s.nav.news, Newspaper)}

      <div className="mt-auto pt-4">
        {link("account", s.nav.account, User)}
        {link("settings", s.nav.settings, Settings)}
        {link("support", s.nav.support, CircleHelp)}
      </div>
    </nav>
  );
}
