# services/

The data-access layer. Services wrap outbound calls (REST/API clients, SDKs,
third-party integrations) so the rest of the app never talks to a network
client directly.

TODO(architecture): the API contract (OpenAPI spec, generated client/hooks in
`@workspace/api-client-react`) has not been designed yet. Once it exists,
services in this folder should wrap the generated hooks — don't hand-roll
`fetch` calls that duplicate generated types.

## Guidelines

- One file (or subfolder) per external domain/resource, not per UI screen.
- Services return typed data — no `any`. Prefer types generated from the API
  contract when they exist; otherwise define them in `types/`.
- Keep services framework-agnostic where practical (no direct React imports)
  so they can be tested and reused independent of the component tree.
- Do not put business logic here — a service fetches/sends data, it doesn't
  decide what the data means for the product.
