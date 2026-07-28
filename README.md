# shadcn-vite

Boilerplate for a React SPA: Vite 8, React 19, TypeScript 6, Tailwind 4, TanStack
Router + Query, and a shadcn/ui kit ported from an internal ERP.

What is already wired: file-based routing with Next-style route groups, an
authenticated app shell with permission-gated navigation, and a single API gate
that attaches the access token, refreshes it on 401, and throws typed errors.

## Getting started

```bash
npm install
cp .env.example .env    # required — see Environment below
npm run dev
```

## Scripts

| Script | What it does |
| --- | --- |
| `npm run dev` | Vite dev server |
| `npm run build` | `tsc -b` then `vite build` |
| `npm run typecheck` | Types only. **Use this, not `tsc --noEmit`** — see below |
| `npm run lint` | ESLint |
| `npm run format` | Prettier over all `.ts`/`.tsx` |
| `npm run preview` | Serve the production build |
| `npm run bones` | Capture skeleton screens with boneyard |

`tsconfig.json` is a solution file (`"files": []`) that only holds project
references, so a bare `tsc --noEmit` checks **zero** files. `typecheck` runs
`tsc -b --noEmit` so the referenced projects are actually built.

## Environment

`VITE_API_URL` is required. A production build **fails** if it is unset rather
than silently shipping a bundle that calls `http://localhost:4000` — the dev
server keeps that fallback but warns.

Anything behind a `VITE_` prefix is inlined into the bundle and is therefore
public. Never put a secret there.

## Project structure

```
src/
  components/
    ui/                27 primitives — Radix/Base UI wrappers
    form/              14 field components — the `label`/`errorMessage`/`.WithRHF` contract
    app-sidebar.tsx    collapsible nav, gated by permission + module + feature
    app-header.tsx     sticky page header, hides on scroll
    route-error.tsx    router-wide error UI
    route-pending.tsx  router-wide loading UI
  config/navigation.ts sidebar entries, modules, permission/feature keys
  hooks/               use-mobile, use-hide-on-scroll, use-infinite-scroll
  lib/
    api/               the API gate (see below)
    query-client.ts    QueryClient defaults
    form-errors.ts     maps API field errors onto react-hook-form
  routes/              file-based routes
```

### Why `ui/` and `form/` are split

`form/` holds components whose API is a field contract — `label`, `description`,
`errorMessage`, and a `.WithRHF` variant bound to react-hook-form. `ui/` holds
the primitives they are built from.

The dependency direction is one-way and enforced by convention: `form/` imports
from `ui/` (31 imports today), `ui/` never imports from `form/`. Splitting on
"has it been modified?" was considered and rejected — that boundary moves every
time you tweak a class, and moving a shadcn-named file out of `ui/` breaks how
`shadcn add` resolves dependencies.

## Routing

Directories in parentheses are **route groups**, exactly like Next.js: they
organise files and provide a shared layout via `route.tsx`, but contribute
nothing to the URL.

```
routes/
  __root.tsx              global shell: TooltipProvider + Toaster, 404
  (app)/route.tsx         auth guard + sidebar layout
  (app)/index.tsx         →  /
  (app)/dashboard.tsx     →  /dashboard
  (auth)/route.tsx        redirects away if already signed in
  (auth)/login.tsx        →  /login
```

TanStack gives a group's `route.tsx` an empty path and keeps the group name in
its ID, so `(app)` and `(auth)` layouts do not collide at `/`.

`src/routeTree.gen.ts` is generated — never edit it, and note that the generator
runs during `vite build`, not `tsc`.

## The API gate

Every call goes through `lib/api/client.ts`, which:

- attaches the access token
- refreshes once on a 401, then retries the original request
- **coalesces concurrent refreshes** — six queries failing at once trigger one
  refresh, not six. On a backend that rotates refresh tokens, the second through
  sixth would present a consumed token and destroy the session
- retries a refresh that failed on *transport* once; never retries a *rejected*
  token
- throws `ApiError` on anything that is not a success envelope

It throws rather than returning `{ success: false }` so react-query, error
boundaries, and `try/catch` all see failures through one mechanism. A fetcher that
swallows errors would make react-query treat a failure as an empty result.

### Token model

The access token lives in a module variable — not localStorage, not a readable
cookie. XSS can still call the API as the user, but it cannot read the token out
and replay it elsewhere.

The trade-off: a reload starts with no token, so `ensureSession()` trades the
httpOnly refresh cookie for a fresh one on boot, once per page load. This requires
the API to answer with `Access-Control-Allow-Credentials: true` and an explicit
origin (not `*`); cross-site also needs `SameSite=None; Secure` on the cookie.

### Expected endpoints

| Endpoint | Used for |
| --- | --- |
| `POST /auth/login` | `{ data: { access_token } }` |
| `POST /auth/register` | Signs in if it returns a token, else sends to `/login` |
| `POST /auth/forgot-password` | — |
| `POST /auth/refresh-token` | Reads the refresh cookie, returns a new access token |
| `POST /auth/logout` | Best-effort revocation |
| `GET /me` | `{ data: { id, name, email, role: { permissionCodes } } }` |
| `GET /context` | `{ data: { modules, permissions, features } }` |

`/context` is best-effort — if it fails, the user's global role is used and a
warning is logged, because the sidebar can degrade without it. `/me` is required.

To adapt to a different API shape, change **only** `fetchSessionContext` in
`lib/api/session.ts`; nothing else knows how identity and context are split.

## Sidebar navigation

Entries live in `src/config/navigation.ts` and are gated on three axes:

- `permission` — the user must hold this code
- `module` — the module must be enabled; also groups the entry, ordered by `MODULES`
- `feature` — a flag must be on, for dark-launching

`href` is typed against the generated route tree, so a typo fails `tsc` instead
of producing a dead link.

A feature flag hides the **nav entry**, not the route. `/audit-log` stays
reachable by URL while its flag is off — that is the point of dark-launching.

## Theming

Tokens are CSS variables in `src/index.css`, with `.dark` overrides. `d` toggles
dark mode.

`index.html` contains a small blocking script that applies the persisted theme
before the first paint. Without it the page paints light before
`ThemeProvider`'s effect runs, which shows as a white flash on reload. If you
change `storageKey` on the provider, change it in that script too.

## Modified shadcn components — read before `shadcn add`

Everything in `src/components/ui` is treated as **ours**, not as a folder shadcn
owns. These 13 files share a name with a registry component **and have been
modified**. Running `npx shadcn add <name>` overwrites them without asking:

`button` · `calendar` · `combobox` · `dialog` · `dropdown-menu` · `field` ·
`label` · `select` · `sheet` · `sidebar` · `sonner` · `spinner` · `table`

`button` alone would lose `isLoading`, `loadingText`, `startContent`, and
`endContent`. Add new components to a scratch location, diff, then port
deliberately.

The other 11 registry components in `ui/` match upstream and are safe to
regenerate: `checkbox` · `input` · `input-group` · `popover` · `radio-group` ·
`separator` · `skeleton` · `slider` · `switch` · `textarea` · `tooltip`.

`components.json` is set to style `radix-vega`, base colour `neutral`.

## Skeleton screens (boneyard)

`npm run bones` drives a headless browser through the routes in
`boneyard.config.json`, measures every named `<Skeleton>`, and writes
`.bones.json` files plus a registry to `src/bones`.

Two things are required before it produces anything:

1. **A session.** Every route under `(app)` is auth-gated, so the crawler needs
   one or it only ever captures `/login`. Set `BONEYARD_REFRESH_TOKEN` in `.env`
   and update the cookie `name`/`domain` in `boneyard.config.json` to match what
   your API sets.
2. **At least one `<Skeleton name="...">`** in the app. There are none yet.

`boneyard.config.json` cannot hold comments — it is parsed with `JSON.parse`.
`src/bones` is committed on purpose: the registry is imported by app code, so
ignoring it would break production builds unless CI ran the capture.

## Conventions

- Prettier owns formatting **and** import order (`@trivago/prettier-plugin-sort-imports`).
  `prettier-plugin-tailwindcss` must stay **last** in the `plugins` array or class
  sorting silently stops working.
- `verbatimModuleSyntax` is on — type-only imports need the `type` keyword.
- `erasableSyntaxOnly` is on — no enums, no parameter properties.
- `react-hooks` v7 rejects `setState` inside an effect; reach for
  `useSyncExternalStore` instead.

## Not done yet

- No test runner. The API gate's refresh coalescing has been verified manually,
  not by a committed test.
- No CI, though `lint` / `typecheck` / `build` are ready to wire up.
- No `registry.json`, so this kit cannot be consumed by `shadcn add` yet.
- `table`, `dialog`, and `use-infinite-scroll` have no reference usage — the two
  most common app patterns (data table, modal form) lack an example.
- Route changes do not move or announce focus, a common SPA accessibility gap.
- `<title>` and the favicon are still Vite defaults.
