import { User } from "lucide-react";
import { Page, PageHeader } from "../../design/Page";
import { StateMessage } from "../../design/StateMessage";
import { useStrings } from "../../lib/strings";

/** There is no account backend, so this page says so and offers no login. */
export function AccountPage() {
  const s = useStrings();
  return (
    <Page>
      <PageHeader title={s.account.title} />
      <StateMessage icon={User} title={s.account.emptyTitle} text={s.account.emptyText} />
    </Page>
  );
}
