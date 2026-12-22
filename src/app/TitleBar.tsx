import { getCurrentWindow } from "@tauri-apps/api/window";
import { Copy, Minus, Square, X, type LucideIcon } from "lucide-react";
import { useEffect, useState } from "react";
import { useStrings } from "../lib/strings";

const report = (error: unknown) => console.error("Window action failed.", error);

function useMaximized(): boolean {
  const [maximized, setMaximized] = useState(false);

  useEffect(() => {
    const appWindow = getCurrentWindow();
    const update = () => appWindow.isMaximized().then(setMaximized).catch(report);
    void update();
    const listener = appWindow.onResized(() => void update());
    listener.catch(report);
    return () => void listener.then((stop) => stop()).catch(report);
  }, []);

  return maximized;
}

function WindowButton({ label, icon: Icon, size, onClick, close = false }: { label: string; icon: LucideIcon; size: number; onClick: () => void; close?: boolean }) {
  return (
    <button
      type="button"
      title={label}
      aria-label={label}
      onClick={onClick}
      className={`grid w-12 place-items-center text-muted transition-colors duration-150 focus-visible:-outline-offset-2 ${close ? "hover:bg-accent hover:text-on-accent" : "hover:bg-raised hover:text-ink"}`}
    >
      <Icon size={size} strokeWidth={1.75} aria-hidden />
    </button>
  );
}

/** Replaces the Windows title bar. Only shown inside the desktop app. */
export function TitleBar() {
  const s = useStrings();
  const maximized = useMaximized();
  const appWindow = getCurrentWindow();

  return (
    <header className="flex h-9 shrink-0 border-b border-line bg-surface select-none">
      <div data-tauri-drag-region className="flex flex-1 items-center px-4 text-[12px] text-muted">
        MoonCrest Launcher
      </div>
      <WindowButton label={s.window.minimize} icon={Minus} size={16} onClick={() => void appWindow.minimize().catch(report)} />
      <WindowButton
        label={maximized ? s.window.restore : s.window.maximize}
        icon={maximized ? Copy : Square}
        size={13}
        onClick={() => void appWindow.toggleMaximize().catch(report)}
      />
      <WindowButton close label={s.window.close} icon={X} size={17} onClick={() => void appWindow.close().catch(report)} />
    </header>
  );
}
