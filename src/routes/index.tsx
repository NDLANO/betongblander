import { createFileRoute } from "@tanstack/react-router";
import { MixTrainer } from "@/components/MixTrainer";
import { getCopy, resolveLocale } from "@/lib/i18n";

export const Route = createFileRoute("/")({
  head: ({ match }) => {
    const t = getCopy(resolveLocale(match.search.lang)).indexMeta;
    return {
      meta: [
        { title: t.title },
        { name: "description", content: t.description },
        { property: "og:title", content: t.title },
        { property: "og:description", content: t.ogDescription },
        { property: "og:type", content: "website" },
        { name: "twitter:card", content: "summary" },
      ],
    };
  },
  component: IndexRoute,
});

function IndexRoute() {
  const { lang } = Route.useSearch();
  return <MixTrainer locale={resolveLocale(lang)} />;
}
