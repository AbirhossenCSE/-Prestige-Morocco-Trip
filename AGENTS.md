<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.

## What Lovable manages

Rules outside this block are the project's own. Change the pieces below in
Lovable, not by hand. With the [Lovable MCP](https://mcp.lovable.dev)
connected, `send_message` asks Lovable to do it; otherwise ask the user to
use the editor.

- **Database.** Do not add or edit `supabase/migrations/` or `drizzle/`.
  Ask Lovable to change the schema.
- **Generated files.** Do not edit a file whose header says it is automatically
  generated.
- **AI gateway.** Keep model calls on Lovable's gateway, and keep
  `LOVABLE_API_KEY` out of browser code.
- **Connectors.** Lovable provides native connectors. `list_connectors` shows
  which are enabled; `add_connector` only returns the dashboard link. When a
  connector is enabled, calls go through the connector gateway and need
  `LOVABLE_API_KEY`. When Lovable does not provide one, users can bring their
  own key and store it in Secrets.
- **Secrets.** Lovable manages them. Do not put secret values in the repo.
<!-- LOVABLE:END -->

## Project rules

- Site content lives in `src/content/*.json` (tours, faq, blog, legal, images) and `src/lib/site.ts`; pages read from there and never hard-code tour or business data. Why: one source keeps listings, details, booking options and sitemap consistent.
- Photos are referenced by name through `image()` / `<SiteImg name>` from `src/content/images.json`, which mirrors the pointers in `src/assets/pm/`. Why: reserved dimensions and one fallback path.
- Tour filters live in the URL and go through `parseTourSearch` / `filterTours` in `src/lib/catalog.ts`. Why: listing pages and the homepage search share one behaviour.
- Form submissions are validated by the schemas in `src/lib/inquiry-schema.ts` and stored only by the server functions in `src/lib/inquiries.functions.ts`; tables have no public access. Why: customer data must not be readable from the browser.
- Route paths keep the original WordPress slugs; blog posts are served by `src/routes/$slug.tsx`. Why: preserves existing search-engine addresses.
