# app/

Top-level application shell: routing, providers, layout composition. This is
where routes are wired together and where app-wide providers (query client,
theming, auth context, etc.) are composed.

Currently `src/App.tsx` holds the router and provider setup directly (kept at
the `src/` root because the scaffold tooling expects it there). As routing
grows beyond a placeholder home route, move route definitions and layout
shells into this folder (e.g. `app/router.tsx`, `app/providers.tsx`,
`app/layout.tsx`) and have `src/App.tsx` simply compose them.

TODO(architecture): no routes exist yet beyond the scaffold placeholder and
the 404 page. Do not add page routes speculatively — add them once product
requirements define real pages.
