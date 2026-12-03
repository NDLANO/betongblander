import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { MixTrainer } from "@/components/MixTrainer";
import { localeFromUrl } from "@/lib/i18n";
import { syncStaticDocument } from "@/lib/static-document";
import "@/styles.css";

const locale = localeFromUrl(window.location.href);
syncStaticDocument(locale);

const root = document.getElementById("root");
if (root) {
  createRoot(root).render(
    <StrictMode>
      <MixTrainer locale={locale} />
    </StrictMode>,
  );
}
