import RootShell from "@/components/site/root-shell";

// English, at the site's root (/). The other languages have their own root
// layout, app/(intl)/[locale], so each page's <html lang> is its own.
export default function EnglishLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return <RootShell locale="en">{children}</RootShell>;
}
