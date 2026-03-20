# Design Template

## What this template provides

- Multi-page build pipeline by scanning `src/pages/*.page.tsx`.
- Shared runtime contract through `window.App` in `src/core/app.ts`.
- Data/theme preload support from `src/data/*.json` with production inline optimization.
- Directory layout aligned:
  - `src/data/`
  - `src/components/`
  - `src/pages/`
  - `src/stores/`
  - `src/snapshots/`
  - `src/utils/`

## Runtime contract

Use the global runtime object:

- `window.App.store`
- `window.App.theme`
- `window.App.transitionTo(pageId, params?)`
- `window.App.goBack()`

Navigation page ids must be lowercase and match `[page]` in `src/pages/[page].page.tsx`.

## Store update bridge

When a page uses `zustand` from this template, store changes are broadcast to the host
through `window.parent.postMessage`.

- message type: `update`
- payload shape:

```ts
{
  type: 'update',
  name: 'state',
  data: {
    state: unknown,
    ts: number
  }
}
```

Notes:

- broadcasts run in browser context when `window.parent` is available
- the state payload is cloned before sending
- function fields (store actions) are excluded from payload
- `Map`/`Set`/`Date` and circular references are preserved
- symbol keys and function values are removed from payload

Host listener example:

```ts
window.addEventListener('message', (event) => {
  if (event.data?.type !== 'update') return;

  const { state, ts } = event.data.data || {};
  console.log('store updated at', ts, state);
});
```

## Quick start

```bash
pnpm install
pnpm run dev
```

## Validation commands

```bash
pnpm run typecheck
pnpm run build
```

## E2B template build (v2, no local Docker required)

This template includes E2B v2 build scripts that parse `e2b.Dockerfile` with
the SDK and build remotely.

Set your API key before building (SDK uses `E2B_API_KEY`).
Create a local `.env` from `.env.example` (do not commit the real `.env`):

```bash
cp .env.example .env
# edit .env and set E2B_API_KEY=...
```

```bash
pnpm run e2b:build:dev
pnpm run e2b:build:prod
```

Output template ids:

- dev: `design-v4-dev`
- prod: `design-v4`

## Notes

- `src/core/` is runtime kernel; treat it as template internals.
- `src/data/`, `src/components/`, `src/pages/`, `src/stores/`, `src/snapshots/`, and `src/utils/` are intentionally empty and use `.gitkeep` placeholders.
- To run `build`, add at least one page file using `src/pages/[page].page.tsx`.
