import { TriangleAlert } from "lucide-react";
import { Component, type ErrorInfo, type ReactNode } from "react";
import { Button } from "../design/Button";
import { Page } from "../design/Page";
import { StateMessage } from "../design/StateMessage";
import { useStrings } from "../lib/strings";

function CrashMessage() {
  const s = useStrings();
  return (
    <Page>
      <StateMessage
        tone="error"
        icon={TriangleAlert}
        title={s.errors.crashTitle}
        text={s.errors.crashText}
        action={<Button onClick={() => location.reload()}>{s.errors.reload}</Button>}
      />
    </Page>
  );
}

/** Keeps the sidebar usable when a page fails to render. */
export class ErrorBoundary extends Component<{ children: ReactNode }, { failed: boolean }> {
  state = { failed: false };

  static getDerivedStateFromError() {
    return { failed: true };
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    console.error("Page crashed", error, info.componentStack);
  }

  render() {
    return this.state.failed ? <CrashMessage /> : this.props.children;
  }
}
