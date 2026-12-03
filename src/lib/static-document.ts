import { getCopy, type Locale } from "@/lib/i18n";

export function syncStaticDocument(locale: Locale, doc: Document = document): void {
  const meta = getCopy(locale).indexMeta;
  doc.documentElement.lang = locale;
  doc.title = meta.title;
  doc.querySelector('meta[name="description"]')?.setAttribute("content", meta.description);
  doc.querySelector('meta[property="og:title"]')?.setAttribute("content", meta.title);
  doc.querySelector('meta[property="og:description"]')?.setAttribute("content", meta.ogDescription);
}
