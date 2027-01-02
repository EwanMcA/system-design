# The big map of system design

An interactive map of system design. Each area is a region you can zoom into to
find its topics, and each topic opens notes on concepts, trade-offs and
interview tips. There are two maps, shown as tabs:

- **System:** the parts a request passes through, with arrows between them.
  Related areas are nested in an outer bubble, such as the API layer and
  business logic inside Application.
- **Concepts:** what applies to all of those parts, such as reliability and
  security.

It is a study tool for software engineering interviews, published at
<https://ewanmca.github.io/system-design/>.

## Development

Needs Node 22 (see `.nvmrc`).

```sh
npm install
npm run dev      # local dev server
npm test         # checks the map data and URL handling
npm run lint
npm run build    # type-check and build to dist/
```

## Adding content

All content is typed data in `src/data`:

- **A topic's notes:** edit its entry in `src/data/areas/<area>.ts`. Only `id`,
  `title` and `summary` are required; the panel shows whichever of `concepts`,
  `tradeoffs`, `interviewTips` and `related` are filled in. See
  `caching-strategies` in `caching.ts` for a complete example. An area has room
  for about eight topics at its current size.
- **A new area:** add a file in `src/data/areas`, choose its `map`,
  give it a free grid `cell`, and list it in `src/data/index.ts`.
- **An outer bubble:** add to `groups` in `src/data/index.ts` and set `group` on
  each area inside it. It is drawn around those areas, so give them adjacent
  cells.
- **An arrow between areas or groups:** add to `connections` in `src/data/index.ts`.

`npm test` catches broken links, duplicate ids and overlapping areas.

## How it works

- `src/lib/layout.ts` turns the data into [React Flow](https://reactflow.dev)
  nodes and edges.
- `src/components/SystemMap.tsx` picks the zoom level (overview or detail).
- `src/lib/location.ts` keeps the current area and topic in the URL hash, such
  as `#/caching/eviction`, so every place on the map can be linked to.
- `src/lib/useMapCamera.ts` moves the viewport to match.

## Deployment

Pushing to `main` builds and deploys to GitHub Pages through
`.github/workflows/deploy.yml`. This needs one setting, once: **Settings →
Pages → Build and deployment → Source → GitHub Actions**.
