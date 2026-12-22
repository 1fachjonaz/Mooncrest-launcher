import { Compass } from "lucide-react";
import { useEffect, useRef } from "react";
import { ButtonLink } from "../design/Button";
import { Page } from "../design/Page";
import { StateMessage } from "../design/StateMessage";
import { AccountPage } from "../features/account/AccountPage";
import { DownloadsPage } from "../features/downloads/DownloadsPage";
import { HomePage } from "../features/home/HomePage";
import { NewsPage } from "../features/news/NewsPage";
import { ProductPage } from "../features/products/ProductPage";
import { ProductsPage } from "../features/products/ProductsPage";
import { SettingsPage } from "../features/settings/SettingsPage";
import { SupportPage } from "../features/support/SupportPage";
import { isDesktop } from "../lib/desktop";
import { useStrings } from "../lib/strings";
import { ErrorBoundary } from "./ErrorBoundary";
import { href, useRoute, type Route } from "./router";
import { Sidebar } from "./Sidebar";
import { TitleBar } from "./TitleBar";

export function NotFoundPage() {
  const s = useStrings();
  return (
    <Page>
      <StateMessage
        icon={Compass}
        title={s.errors.notFoundTitle}
        text={s.errors.notFoundText}
        action={<ButtonLink href={href("home")}>{s.common.backHome}</ButtonLink>}
      />
    </Page>
  );
}

function CurrentPage({ route }: { route: Route }) {
  switch (route.page) {
    case "home":
      return <HomePage />;
    case "products":
      return <ProductsPage />;
    case "product":
      return <ProductPage id={route.id} notFound={<NotFoundPage />} />;
    case "downloads":
      return <DownloadsPage />;
    case "news":
      return <NewsPage />;
    case "account":
      return <AccountPage />;
    case "settings":
      return <SettingsPage />;
    case "support":
      return <SupportPage />;
    case "not-found":
      return <NotFoundPage />;
  }
}

export function App() {
  const route = useRoute();
  const main = useRef<HTMLElement>(null);
  const key = route.page === "product" ? `product/${route.id}` : route.page;

  useEffect(() => {
    main.current?.scrollTo(0, 0);
  }, [key]);

  return (
    <div className="flex h-full flex-col">
      {isDesktop && <TitleBar />}
      <div className="flex min-h-0 flex-1">
        <Sidebar />
        <main ref={main} className="min-w-0 flex-1 overflow-y-auto">
          <ErrorBoundary key={key}>
            <CurrentPage route={route} />
          </ErrorBoundary>
        </main>
      </div>
    </div>
  );
}
