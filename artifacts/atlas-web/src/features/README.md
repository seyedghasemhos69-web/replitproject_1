# features/

Vertical, self-contained feature modules. Each feature owns everything it
needs — components, hooks, services, types — and exposes a small public
surface to the rest of the app.

Suggested shape for a future feature module:

```text
features/
  <feature-name>/
    components/   # UI local to this feature only
    hooks/        # feature-specific hooks
    services/     # feature-specific API calls (or re-exports from services/)
    types.ts      # feature-specific types
    index.ts      # public exports other modules are allowed to import
```

TODO(product): no feature modules exist yet — this directory is intentionally
empty until healthcare workflows and product requirements are defined. Do not
add feature folders speculatively; create one per real, designed feature.

## Guidelines

- Features should not import from each other's internals — only from a
  feature's `index.ts` public surface, or better, through `services/`/`lib/`.
- Cross-cutting UI primitives (buttons, inputs, layout shells) belong in
  `components/`, not inside a feature.
- Cross-cutting logic used by multiple features belongs in `lib/` or
  `utils/`, not duplicated per feature.
