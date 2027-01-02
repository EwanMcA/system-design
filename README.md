# The big map of system design

An interactive map of system design, made of bubbles inside bubbles. Zoom into an
area to find its topics, into a topic to find its concepts, trade-offs and
interview tips, and on into each of those. There are two maps, shown as tabs:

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
  `title` and `summary` are required; each of `concepts`, `tradeoffs`,
  `interviewTips` and `related` that is filled in becomes a bubble inside the
  topic. See `caching-strategies` in `caching.ts` for a complete example.
- **Deeper layers:** a note is either a line of text or
  `{ title, text, notes }`, where `notes` holds more of the same. Nest them as
  deep as you like; sizes and positions are worked out for you. Up to about
  eight bubbles side by side stay readable.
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
- `src/lib/bubbles.ts` turns an area into a tree of bubbles, each scaled down into
  its parent, and decides which are large enough on screen to open.
- `src/components/Bubble.tsx` draws a bubble and, once open, those inside it.
- `src/lib/location.ts` keeps the current place in the URL hash, such as
  `#/caching/caching-strategies/trade-offs`, so every bubble can be linked to.
- `src/lib/useMapCamera.ts` moves the viewport to match, and updates the
  place when you zoom or pan by hand.

## Deployment

Pushing to `main` builds and deploys to GitHub Pages through
`.github/workflows/deploy.yml`. This needs one setting, once: **Settings →
Pages → Build and deployment → Source → GitHub Actions**.
