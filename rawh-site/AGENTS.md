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

## Theme (light/dark)
- Dark mode is the `.dark` class on `<html>`, set before paint by `themeInitScript` in `__root.tsx` and flipped by `src/components/ThemeToggle.tsx` (choice kept in localStorage, system preference when unset). Why: no flash on load and no hydration mismatch; render both variants and switch with `dark:` classes instead of reading the theme in React state.
- Use `bg-ink text-ink-foreground` for solid buttons that must flip with the theme; `navy` and `brand` are always-dark panels paired with `navy-foreground` / `brand-foreground`. Why: `bg-navy text-background` becomes unreadable in dark mode.
- Logos: render through the `Logo` component in `src/routes/index.tsx` (navy mark on light, light mark on dark).
- Add the `light-surface` class (plus `bg-background text-foreground`) to an element that must keep the light palette in dark mode, and give it plain images rather than `dark:` swaps. Why: it re-declares the light tokens next to `:root`, so there is one palette to maintain.
