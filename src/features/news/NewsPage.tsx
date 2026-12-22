import { Page, PageHeader } from "../../design/Page";
import { useStrings } from "../../lib/strings";
import { NewsList } from "./NewsList";

export function NewsPage() {
  const s = useStrings();
  return (
    <Page>
      <PageHeader title={s.news.title} text={s.news.text} />
      <NewsList />
    </Page>
  );
}
