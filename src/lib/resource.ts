import { useEffect } from "react";
import { createStore, useStore, type Store } from "./store";

/** Data that has to be loaded first. Pages must handle all three states. */
export type ResourceState<T> =
  | { status: "loading" }
  | { status: "ready"; data: T }
  | { status: "error"; message: string };

export interface Resource<T> {
  store: Store<ResourceState<T>>;
  load(): Promise<void>;
}

export function createResource<T>(fetcher: () => Promise<T>): Resource<T> {
  const store = createStore<ResourceState<T>>({ status: "loading" });
  let pending: Promise<void> | null = null;

  async function run() {
    store.set({ status: "loading" });
    try {
      store.set({ status: "ready", data: await fetcher() });
    } catch (error) {
      console.error(error);
      store.set({ status: "error", message: error instanceof Error ? error.message : String(error) });
    }
  }

  return {
    store,
    load() {
      pending ??= run().finally(() => {
        pending = null;
      });
      return pending;
    },
  };
}

/** Loads the resource on first use and returns its current state. */
export function useResource<T>(resource: Resource<T>): ResourceState<T> {
  const state = useStore(resource.store);
  useEffect(() => {
    if (resource.store.get().status === "loading") void resource.load();
  }, [resource]);
  return state;
}
