<!-- LOVABLE:BEGIN -->

> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.

<!-- LOVABLE:END -->

- Use the existing NDLA primitives for app UI; do not retain an unused parallel component library, to keep maintenance and dependencies small.
- Self-host NDLA fonts (Satoshi in `src/assets/fonts/`, Source Serif 4 and Source Code Pro via `@fontsource-variable/*`) instead of linking Google Fonts or external CDNs, so page loads make no third-party font requests and fonts bundle with relative paths for static hosting.
- Keep the shared `MixTrainer` UI in `src/components/MixTrainer.tsx` so both the TanStack Start route (`src/routes/index.tsx`) and the S3 static build (`vite.static.config.ts` → `dist-static/` with `base: "./"`) render identical app code without duplicating logic or breaking Lovable preview.
- Land changes through Pull Requests merged with _Squash and merge_ and a descriptive title (e.g. «Legg til tilfeldig startmengde vann»), never a bare «Changes» and never direct pushes to `main`, so the history stays readable and each change is reviewable.
- Keep recipe scaling and sand/stone totals in `src/lib/mix.ts`; derive UI totals and illustrative loose volume from them so the diagram cannot redefine the recipe or finished concrete yield.
- Keep all user-facing copy in `src/lib/i18n.ts` keyed by `Locale` (`nb` / `nn`), selected via the root `?lang=` search param, so Bokmål and Nynorsk stay complete and in sync.
- Render mathematical symbols with hidden visible glyphs and localized screen-reader words in the reading order, so pronunciation does not depend on the screen reader's symbol language.
- Keep fill announcements in a persistent live region before the main content and expire its messages; this preserves automatic feedback without leaving duplicate ingredient text in the reading path after the tally.
- After completion, expose the streak once to screen readers immediately before the retry button via visually hidden text; hide its visual duplicate from accessibility without moving either visible element.
