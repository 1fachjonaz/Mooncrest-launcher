import { createStore, useStore } from "../lib/store";

export type Route =
  | { page: "home" | "products" | "downloads" | "news" | "account" | "settings" | "support" | "not-found" }
  | { page: "product"; id: string };

export type SimplePage = Exclude<Route["page"], "product" | "not-found">;

const PATHS: Record<SimplePage, string> = {
  home: "#/",
  products: "#/products",
  downloads: "#/downloads",
  news: "#/news",
  account: "#/account",
  settings: "#/settings",
  support: "#/support",
};

export const href = (page: SimplePage) => PATHS[page];
export const productHref = (id: string) => `${PATHS.products}/${encodeURIComponent(id)}`;

function parse(hash: string): Route {
  if (hash === "" || hash === "#") return { page: "home" };
  const page = (Object.keys(PATHS) as SimplePage[]).find((key) => PATHS[key] === hash);
  if (page) return { page };
  const id = /^#\/products\/([a-z0-9-]+)$/.exec(hash)?.[1];
  return id ? { page: "product", id } : { page: "not-found" };
}

const route = createStore<Route>(parse(location.hash));
window.addEventListener("hashchange", () => route.set(parse(location.hash)));

export const useRoute = () => useStore(route);
