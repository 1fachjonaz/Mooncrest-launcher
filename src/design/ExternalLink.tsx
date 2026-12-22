import { ExternalLink as ExternalLinkIcon } from "lucide-react";
import { useState } from "react";
import { openExternal } from "../lib/desktop";
import { useStrings } from "../lib/strings";
import { Button } from "./Button";

/** Opens a web page in the default browser and shows the address if that fails. */
export function ExternalLink({ url, label }: { url: string; label: string }) {
  const s = useStrings();
  const [failed, setFailed] = useState(false);

  const open = async () => {
    try {
      await openExternal(url);
      setFailed(false);
    } catch (error) {
      console.error("Link could not be opened.", error);
      setFailed(true);
    }
  };

  return (
    <div>
      <Button role="link" onClick={() => void open()}>
        {label}
        <ExternalLinkIcon size={16} aria-hidden />
      </Button>
      {failed && (
        <p role="alert" className="mt-3 text-muted">
          {s.errors.linkFailed} <span className="text-ink select-all">{url}</span>
        </p>
      )}
    </div>
  );
}
