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
- Consulting and Venus Shield alpha inquiries share `contact_inquiries`, separated by `inquiry_type` (`consulting` | `shield_alpha`); the form auto-captures `source_page` and page `inquiry_context`. Why: one delivery pipeline, separable leads.

- Match all SEO and discovery URLs to the verified hosting primary domain; redirects and canonical signals must agree. Why: conflicting hostnames split search signals.

- Fonts are self-hosted: `@font-face` in `src/styles.css` points at CDN assets under `src/assets/fonts/`; never add a third-party font stylesheet. Why: a cross-origin stylesheet blocks first paint.
- The home hero paints a high-priority `<img>` first and mounts the background video only after window load. Why: the video must not compete with first paint/LCP.
- Keep governance-specific inquiry placement and calls to action scoped by service slug in the shared service page; other services retain their journey. Why: conversion changes must not reroute unrelated services.

- Keep desktop and mobile header link trees memoized and the mobile menu mounted but hidden when closed; subscribe to pathname rather than the full location for path-only UI. Why: menu toggles and contact anchors must not rebuild navigation or inquiry forms.
