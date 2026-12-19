# Jack Schaible – Portfolio

Personal portfolio for [jackschaible.ca](https://jackschaible.ca): Next.js (App Router), TypeScript, Tailwind CSS v4, static export.

## Editing a project

Every project lives once, in `app/content/projects.ts`. The home page and `/projects` both render from it.

- Edit the object's `title`, `dek`, `sections`, `links` or `stack`. Wrap words in `*asterisks*` for italics.
- `group` decides where it appears: `selected` (expandable stories), `recent` (cards with artwork) or `archive` (compact list).
- `id` is the stable anchor (`/projects#laika`). Don't rename it without a good reason.
- A new `recent` project needs artwork: add a case in `app/components/RecentProjects.tsx`.

The home-page shooting schedule (original art, fictional shots) is data in `app/content/schedule.ts`.

## Deployment

Merging a PR to `main` runs `.github/workflows/deploy-site.yml`: `cdk deploy` for `infra/`, then lint, typecheck and build, sync `out/` to S3 (hashed assets immutable, HTML revalidated) and invalidate CloudFront. The bucket and distribution are read from the stack outputs. PRs run `site-checks.yml` (build plus `cdk synth`).

AWS auth is GitHub OIDC (no stored keys): set repo variable `AWS_DEPLOY_ROLE_ARN` and secret `AWS_HOSTED_ZONE_ID`. Run `cdk bootstrap aws://<account>/us-east-1` once first. See `infra/README.md`. There is no GitHub Pages deploy.

## Theme, fonts, licences

One token set in `app/globals.css`; dark mode is `[data-theme="dark"]`. Fonts (DM Sans, DM Mono, Fraunces, Caveat) are SIL OFL 1.1; the licence text is in `app/fonts/LICENSES.txt` and served at `/licenses/fonts-OFL.txt`.

## Getting Started

### Prerequisites

- Node.js 18+ (LTS recommended)
- npm (comes with Node.js)

### Installation

1. Clone the repo:

   ```sh
   git clone https://github.com/JackSchaible/Profile.git
   cd Profile/App
   ```

2. Install dependencies:

   ```sh
   npm install
   ```

### Running Locally

Start the development server:

```sh
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Building for Production

To build and start in production mode:

```sh
npm run build
npm start
```

## Folder Structure

- `app/` – Main Next.js app directory (pages, components, styles)
- `public/` – Static assets (images, icons)
- `lib/` – FontAwesome icon config

## Customization

- Update your projects in `app/page.tsx` or move to a data file
- Edit theme colors in `app/globals.css`
- Add new pages in the `app/` directory

## License

MIT. See [LICENSE](LICENSE) for details.

---

Made with 🌮 by Jack Schaible
