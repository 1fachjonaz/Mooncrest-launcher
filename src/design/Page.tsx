import type { ReactNode } from "react";

/** Common frame of every page: width, padding and the entry transition. */
export function Page({ children }: { children: ReactNode }) {
  return <div className="animate-enter mx-auto w-full max-w-[1080px] px-6 py-10 lg:px-12">{children}</div>;
}

export function PageHeader({ title, text }: { title: string; text?: string }) {
  return (
    <header className="mb-9">
      <h1 className="font-display text-[30px]">{title}</h1>
      {text && <p className="mt-2 text-muted">{text}</p>}
    </header>
  );
}

export function Section({ title, action, children }: { title: string; action?: ReactNode; children: ReactNode }) {
  return (
    <section className="mt-12 first:mt-0">
      <div className="mb-4 flex items-baseline justify-between gap-4">
        <h2 className="text-[17px] font-semibold">{title}</h2>
        {action}
      </div>
      {children}
    </section>
  );
}
