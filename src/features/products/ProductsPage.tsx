import { Page, PageHeader } from "../../design/Page";
import { useStrings } from "../../lib/strings";
import { ProductList } from "./ProductList";

export function ProductsPage() {
  const s = useStrings();
  return (
    <Page>
      <PageHeader title={s.products.title} text={s.products.text} />
      <ProductList />
    </Page>
  );
}
