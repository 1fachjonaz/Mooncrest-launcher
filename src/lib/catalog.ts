import { createResource } from "./resource";
import type { Language } from "./preferences";

export type Localized = Record<Language, string>;

const PRODUCT_STATUSES = ["in_development", "available", "retired"] as const;
export type ProductStatus = (typeof PRODUCT_STATUSES)[number];

export interface Release {
  version: string;
  channel: "stable" | "beta";
  published_at: string;
  notes: Localized[];
}

export interface Screenshot {
  src: string;
  caption: Localized;
}

export interface Product {
  id: string;
  name: string;
  status: ProductStatus;
  tagline: Localized;
  description: Localized;
  media: { logo: string | null; screenshots: Screenshot[] };
  /** null while the requirements are not known yet. */
  requirements: Localized[] | null;
  /** Newest first. */
  releases: Release[];
}

export interface NewsEntry {
  id: string;
  kind: "announcement" | "product_update" | "release" | "maintenance" | "development";
  published_at: string;
  title: Localized;
  summary: Localized;
}

const SCHEMA = 2;

function assertSchema(name: string, schema: number) {
  if (schema !== SCHEMA) throw new Error(`${name}: unsupported schema ${schema}`);
}

/**
 * The catalog that ships with the launcher. Signature checks and the online
 * refresh belong to the Rust core and will replace these two loaders.
 */
async function loadProducts(): Promise<Product[]> {
  const { default: file } = await import("../../catalog/products.json");
  assertSchema("products.json", file.schema);
  for (const { id, status } of file.products) {
    if (!(PRODUCT_STATUSES as readonly string[]).includes(status)) {
      throw new Error(`products.json: unknown status "${status}" for ${id}`);
    }
  }
  return file.products as Product[];
}

async function loadNews(): Promise<NewsEntry[]> {
  const { default: file } = await import("../../catalog/news.json");
  assertSchema("news.json", file.schema);
  return file.entries as NewsEntry[];
}

export const productsResource = createResource(loadProducts);
export const newsResource = createResource(loadNews);
