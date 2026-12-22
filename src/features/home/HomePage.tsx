import { href } from "../../app/router";
import { Page, Section } from "../../design/Page";
import { useStrings } from "../../lib/strings";
import { NewsList } from "../news/NewsList";
import { ProductList } from "../products/ProductList";
import { Horizon } from "./Horizon";

export function HomePage() {
  const s = useStrings();
  return (
    <>
      <Horizon title={s.home.title} text={s.home.text} />
      <Page>
        <Section title={s.home.products}>
          <ProductList />
        </Section>
        <Section
          title={s.home.news}
          action={
            <a href={href("news")} className="font-medium text-muted underline-offset-4 hover:text-ink hover:underline">
              {s.home.allNews}
            </a>
          }
        >
          <NewsList limit={3} />
        </Section>
      </Page>
    </>
  );
}
