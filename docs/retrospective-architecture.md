# Long-form retrospective: component architecture (proposal)

Status: proposal. Nothing below is implemented.

## Constraints from the current site
- Next.js 15 App Router, `output: "export"` to S3/CloudFront. No server code, no image optimisation.
- Projects are plain strings in `app/content/projects.ts`, rendered inside `<details>` rows. No figures, no per-project pages.
- One global stylesheet with theme tokens (`globals.css`).
- `infra/cloudfront-url-rewrite.js` redirects any extensionless path not in `ROUTES` to `/`.

## Proposal
The retrospective gets its own route. The `projects.ts` entry shrinks to a teaser that links to it.

```
App/app/a-boy-named-ethan/
  page.tsx                 metadata + <Article chapters={...}/>
  retrospective.css        scoped styles, reusing the global tokens
  content/chapters/*.ts    one file per chapter: typed blocks
  content/media.ts         media registry
  components/
    Article.tsx ChapterNav.tsx Blocks.tsx Figure.tsx
    exhibits/
      registry.ts          id -> lazy component
      ExhibitFrame.tsx     title, credit, instructions, fallback
      Compare/ Timeline/ SpriteTurntable/ Gallery/ LayeredScene/
App/public/media/a-boy-named-ethan/   approved web derivatives only
```

### Content model
```ts
type Block =
  | { kind: "prose"; paragraphs: string[] }
  | { kind: "figure"; media: MediaId; caption?: string }
  | { kind: "exhibit"; id: ExhibitId };

interface Chapter { id: string; title: string; period?: string; blocks: Block[] }

interface MediaAsset {
  src: string;
  width: number;
  height: number;
  alt: string;
  credit: string;               // required: no uncredited media
  sources?: { src: string; width: number }[];
}
```
Typed TS rather than MDX: it matches the existing content convention and adds no dependency. Revisit if prose
editing becomes painful.

### Exhibit contract
- Client component, loaded on demand when near the viewport.
- Server-rendered still + caption, so the page reads completely without JS.
- Keyboard and touch operable; honours `prefers-reduced-motion`.
- Takes its data as props; no exhibit knows about the article around it.

| Primitive | Behaviour |
|---|---|
| Compare | Switch or wipe between aligned or side-by-side stages |
| Timeline | Dated steps through versions |
| SpriteTurntable | N directional frames, drag and arrow keys |
| Gallery | Pick a variant, then a stage |
| LayeredScene | Composited layers with a small interaction state machine |

Five primitives cover the planned exhibits. No canvas engine or animation library until one of them needs it.

### Asset pipeline
A small `sharp` script, run by hand, reads originals from outside this repository and writes AVIF/WebP at two or
three widths plus dimensions for `media.ts`. Derivatives are committed only after approval. Originals never are.

## Changes needed outside the new folder
- Add the route to `ROUTES` in the CloudFront function and to `sitemap.ts`.
- `deploy-site.yml` marks non-HTML files immutable for a year, so derivative filenames need a content hash.

## Order
1. Route, content model, Figure, ChapterNav (text only).
2. SpriteTurntable and Compare.
3. Gallery.
4. LayeredScene, built and tested separately before it is embedded.
