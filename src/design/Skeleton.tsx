/** Placeholder rows while data is loading. */
export function SkeletonRows({ rows, label }: { rows: number; label: string }) {
  return (
    <div role="status" aria-label={label}>
      {Array.from({ length: rows }, (_, index) => (
        <div key={index} className="flex items-center gap-5 border-t border-line py-5">
          <div className="animate-pulse-soft size-12 rounded-md bg-raised" />
          <div className="flex-1 space-y-2">
            <div className="animate-pulse-soft h-4 w-40 rounded-sm bg-raised" />
            <div className="animate-pulse-soft h-3 w-72 max-w-full rounded-sm bg-raised" />
          </div>
        </div>
      ))}
    </div>
  );
}
