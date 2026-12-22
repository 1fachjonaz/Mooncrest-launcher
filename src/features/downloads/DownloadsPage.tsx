import { Download } from "lucide-react";
import { href } from "../../app/router";
import { ButtonLink } from "../../design/Button";
import { Page, PageHeader } from "../../design/Page";
import { StateMessage } from "../../design/StateMessage";
import { useStrings } from "../../lib/strings";

/** The download engine follows in phase 4. Until then nothing can be queued. */
export function DownloadsPage() {
  const s = useStrings();
  return (
    <Page>
      <PageHeader title={s.downloads.title} />
      <StateMessage
        icon={Download}
        title={s.downloads.emptyTitle}
        text={s.downloads.emptyText}
        action={<ButtonLink href={href("products")}>{s.common.showProducts}</ButtonLink>}
      />
    </Page>
  );
}
