import { usePreferences, type Language } from "./preferences";

const de = {
  nav: {
    label: "Hauptnavigation",
    home: "Home",
    products: "Your Products",
    allProducts: "Alle Produkte",
    downloads: "Downloads",
    news: "News",
    account: "Account",
    settings: "Einstellungen",
    support: "Support",
  },
  window: {
    minimize: "Minimieren",
    maximize: "Maximieren",
    restore: "Verkleinern",
    close: "Schließen",
  },
  common: {
    retry: "Erneut versuchen",
    loading: "Wird geladen",
    showProducts: "Produkte ansehen",
    backHome: "Zur Startseite",
  },
  errors: {
    crashTitle: "Hier ist etwas schiefgegangen",
    crashText: "Die Ansicht konnte nicht angezeigt werden. Lade sie neu, deine Einstellungen bleiben erhalten.",
    reload: "Neu laden",
    productsTitle: "Produkte konnten nicht geladen werden",
    newsTitle: "News konnten nicht geladen werden",
    linkFailed: "Der Link konnte nicht geöffnet werden. Kopiere die Adresse in deinen Browser:",
    notFoundTitle: "Diese Seite gibt es nicht",
    notFoundText: "Der Link führt zu nichts, das der Launcher kennt.",
  },
  status: {
    in_development: "In Entwicklung",
    available: "Verfügbar",
    retired: "Eingestellt",
  },
  home: {
    title: "Alles von MoonCrest an einem Ort.",
    text: "Entdecke die Produkte und behalte im Blick, woran gerade gearbeitet wird.",
    products: "Produkte",
    news: "Neuigkeiten",
    allNews: "Alle News",
  },
  products: {
    title: "Your Products",
    text: "Alle Produkte von MoonCrest.",
    about: "Über das Produkt",
    details: "Details",
    statusLabel: "Status",
    version: "Aktuelle Version",
    noVersion: "Noch keine veröffentlicht",
    requirements: "Systemanforderungen",
    screenshots: "Screenshots",
    changelog: "Änderungen",
    notReleased: "Noch nicht veröffentlicht. Sobald es einen Download gibt, findest du ihn hier.",
  },
  downloads: {
    title: "Downloads",
    emptyTitle: "Keine Downloads",
    emptyText: "Wenn du ein Produkt installierst, siehst du hier den Fortschritt.",
  },
  news: {
    title: "News",
    text: "Ankündigungen, Updates und Wartungen.",
    emptyTitle: "Noch keine News",
    emptyText: "Sobald es etwas Neues gibt, steht es hier.",
    kind: {
      announcement: "Ankündigung",
      product_update: "Produkt-Update",
      release: "Release",
      maintenance: "Wartung",
      development: "Entwicklung",
    },
  },
  account: {
    title: "Account",
    emptyTitle: "MoonCrest-Konten gibt es noch nicht",
    emptyText: "Du brauchst kein Konto, um den Launcher zu benutzen. Deine Einstellungen bleiben auf diesem PC.",
  },
  settings: {
    title: "Einstellungen",
    language: "Sprache",
    languageHint: "Gilt sofort für den ganzen Launcher.",
    motion: "Animationen",
    motionHint: "Mit „System“ gilt deine Windows-Einstellung.",
    motionSystem: "System",
    motionReduced: "Reduziert",
    about: "Über den Launcher",
    version: "Version",
    saveFailed: "Die Einstellung gilt jetzt, konnte aber nicht gespeichert werden.",
  },
  support: {
    title: "Support",
    text: "Antworten auf häufige Fragen.",
    faq: "Häufige Fragen",
    links: "Links",
    source: "Quellcode auf GitHub",
    items: [
      {
        q: "Warum kann ich noch nichts installieren?",
        a: "Alle Produkte sind noch in Entwicklung. Der Installieren-Button erscheint auf der Produktseite, sobald es eine veröffentlichte Version gibt.",
      },
      {
        q: "Brauche ich ein MoonCrest-Konto?",
        a: "Nein. Es gibt noch keine Konten, und der Launcher funktioniert ohne.",
      },
      {
        q: "Wie schalte ich Animationen aus?",
        a: "Öffne die Einstellungen und wähle bei Animationen „Reduziert“.",
      },
    ],
  },
};

export type Strings = typeof de;

const en: Strings = {
  nav: {
    label: "Main navigation",
    home: "Home",
    products: "Your Products",
    allProducts: "All products",
    downloads: "Downloads",
    news: "News",
    account: "Account",
    settings: "Settings",
    support: "Support",
  },
  window: {
    minimize: "Minimize",
    maximize: "Maximize",
    restore: "Restore",
    close: "Close",
  },
  common: {
    retry: "Try again",
    loading: "Loading",
    showProducts: "View products",
    backHome: "Go to Home",
  },
  errors: {
    crashTitle: "Something went wrong here",
    crashText: "This view could not be shown. Reload it, your settings are kept.",
    reload: "Reload",
    productsTitle: "Products could not be loaded",
    newsTitle: "News could not be loaded",
    linkFailed: "The link could not be opened. Copy the address into your browser:",
    notFoundTitle: "This page does not exist",
    notFoundText: "The link does not lead to anything the launcher knows.",
  },
  status: {
    in_development: "In development",
    available: "Available",
    retired: "Discontinued",
  },
  home: {
    title: "Everything MoonCrest in one place.",
    text: "Explore the products and see what is being worked on.",
    products: "Products",
    news: "Latest news",
    allNews: "All news",
  },
  products: {
    title: "Your Products",
    text: "Every MoonCrest product.",
    about: "About",
    details: "Details",
    statusLabel: "Status",
    version: "Current version",
    noVersion: "None released yet",
    requirements: "System requirements",
    screenshots: "Screenshots",
    changelog: "Changelog",
    notReleased: "Not released yet. As soon as there is a download, you will find it here.",
  },
  downloads: {
    title: "Downloads",
    emptyTitle: "No downloads",
    emptyText: "When you install a product, its progress shows up here.",
  },
  news: {
    title: "News",
    text: "Announcements, updates and maintenance.",
    emptyTitle: "No news yet",
    emptyText: "As soon as there is something new, it will be here.",
    kind: {
      announcement: "Announcement",
      product_update: "Product update",
      release: "Release",
      maintenance: "Maintenance",
      development: "Development",
    },
  },
  account: {
    title: "Account",
    emptyTitle: "MoonCrest accounts do not exist yet",
    emptyText: "You do not need an account to use the launcher. Your settings stay on this PC.",
  },
  settings: {
    title: "Settings",
    language: "Language",
    languageHint: "Applies to the whole launcher right away.",
    motion: "Animations",
    motionHint: "“System” follows your Windows setting.",
    motionSystem: "System",
    motionReduced: "Reduced",
    about: "About the launcher",
    version: "Version",
    saveFailed: "The setting is active now but could not be saved.",
  },
  support: {
    title: "Support",
    text: "Answers to common questions.",
    faq: "Frequently asked questions",
    links: "Links",
    source: "Source code on GitHub",
    items: [
      {
        q: "Why can't I install anything yet?",
        a: "All products are still in development. The install button appears on the product page once a version has been released.",
      },
      {
        q: "Do I need a MoonCrest account?",
        a: "No. Accounts do not exist yet, and the launcher works without one.",
      },
      {
        q: "How do I turn off animations?",
        a: "Open Settings and choose “Reduced” under Animations.",
      },
    ],
  },
};

const STRINGS: Record<Language, Strings> = { de, en };

export function useStrings(): Strings {
  return STRINGS[usePreferences().language];
}

export function formatDate(iso: string, language: Language): string {
  return new Intl.DateTimeFormat(language, { dateStyle: "long" }).format(new Date(iso));
}
