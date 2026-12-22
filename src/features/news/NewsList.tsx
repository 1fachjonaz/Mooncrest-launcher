import { Newspaper, TriangleAlert } from "lucide-react";
import { Button } from "../../design/Button";
import { SkeletonRows } from "../../design/Skeleton";
import { StateMessage } from "../../design/StateMessage";
import { newsResource } from "../../lib/catalog";
import { usePreferences } from "../../lib/preferences";
import { useResource } from "../../lib/resource";
import { formatDate, useStrings } from "../../lib/strings";

export function NewsList({ limit }: { limit?: number }) {
  const s = useStrings();
  const { language } = usePreferences();
  const news = useResource(newsResource);

  if (news.status === "loading") return <SkeletonRows rows={2} label={s.common.loading} />;
  if (news.status === "error") {
    return (
      <StateMessage
        tone="error"
        icon={TriangleAlert}
        title={s.errors.newsTitle}
        text={news.message}
        action={<Button onClick={() => void newsResource.load()}>{s.common.retry}</Button>}
      />
    );
  }
  if (news.data.length === 0) return <StateMessage icon={Newspaper} title={s.news.emptyTitle} text={s.news.emptyText} />;

  return (
    <div>
      {news.data.slice(0, limit).map((entry) => (
        <article key={entry.id} className="border-t border-line py-6">
          <p className="text-muted">
            {s.news.kind[entry.kind]}, <time dateTime={entry.published_at}>{formatDate(entry.published_at, language)}</time>
          </p>
          <h3 className="mt-1 text-[17px] font-semibold">{entry.title[language]}</h3>
          <p className="mt-1 max-w-[62ch] text-muted">{entry.summary[language]}</p>
        </article>
      ))}
    </div>
  );
}
