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

- All demos (publishing workflow, prospecting, assistant) are front-end only with deterministic local data in `src/lib/*`; never call external publishing, maps or AI APIs from them. Why: the site must never imply real uploads, live data or account access.
- Simulation and assistant logic lives in pure modules (`src/lib/publishing-sim.ts`, `assistant.ts`, `prospecting.ts`) covered by `src/test/rules.test.ts`; UI components only render state. Why: business rules stay testable.
- Prospecting goes through the `ProspectProvider` interface so an authorized data provider can replace `sampleProvider` later without UI changes.
- Each nav item is its own route that reuses section components from `src/components/site`; the home page composes all sections. Why: shareable pages with their own metadata.
- Site is dark-only: tokens in `src/styles.css`, `<html class="dark">`; no theme toggle.
- Editorial design system: Inter Tight + Geist Mono only, solid headings (no gradient text), numbered SectionHeading index, radius ≤ rounded-lg, 44px minimum tap targets. Why: premium agency look requested; avoid template feel.
- Contact service preselection and form validation live in `src/lib/site.ts` (`contactService`, `validInquiry`); the form only prepares WhatsApp/email messages, never claims sending. Why: no email backend.
- Homepage brand media uses CDN asset pointers and a native, user-initiated video player with a poster and no preloading. Why: preserve accessible playback without unexpected sound or unnecessary mobile downloads.
