/**
 * The Home header: the MoonCrest mark at full size. The crescent sits on the
 * lower edge, and that edge is the orange horizon line.
 */
export function Horizon({ title, text }: { title: string; text: string }) {
  return (
    <header className="relative flex min-h-[300px] flex-col justify-end overflow-hidden border-b-2 border-accent bg-surface">
      <svg viewBox="12 12 40 32" className="absolute bottom-0 right-[6%] h-[250px] max-lg:right-[-60px] max-lg:opacity-40" aria-hidden>
        <mask id="horizon-crescent">
          <rect width="64" height="64" fill="#fff" />
          <circle cx="38.5" cy="25" r="16" fill="#000" />
        </mask>
        <circle cx="32" cy="32" r="19" className="fill-ink" mask="url(#horizon-crescent)" />
      </svg>
      <div className="animate-enter relative mx-auto w-full max-w-[1080px] px-6 pt-10 pb-11 lg:px-12">
        <h1 className="font-display max-w-[13ch] text-[46px] max-sm:text-[34px]">{title}</h1>
        <p className="mt-4 max-w-[44ch] text-[16px] text-muted">{text}</p>
      </div>
    </header>
  );
}
