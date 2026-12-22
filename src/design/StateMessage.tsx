import type { LucideIcon } from "lucide-react";
import type { ReactNode } from "react";

interface Props {
  icon: LucideIcon;
  title: string;
  text: string;
  action?: ReactNode;
  /** Errors are announced to screen readers right away. */
  tone?: "neutral" | "error";
}

/** Used for empty and error states, so both look the same everywhere. */
export function StateMessage({ icon: Icon, title, text, action, tone = "neutral" }: Props) {
  return (
    <div role={tone === "error" ? "alert" : undefined} className="flex items-start gap-5 border-t border-line py-8">
      <Icon size={22} strokeWidth={1.75} aria-hidden className={`mt-0.5 shrink-0 ${tone === "error" ? "text-accent" : "text-muted"}`} />
      <div>
        <h2 className="text-[17px] font-semibold">{title}</h2>
        <p className="mt-1 max-w-[56ch] text-muted">{text}</p>
        {action && <div className="mt-5">{action}</div>}
      </div>
    </div>
  );
}
