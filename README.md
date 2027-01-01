# nathanaelcherrier.dev

Personal site of Nathanaël Cherrier, in English and French. Built with Next.js (App Router) and
next-intl, and hosted on Vercel.

## Development

Requires Node.js 24 and pnpm (`corepack enable`).

```bash
pnpm install
pnpm dev        # http://localhost:3000
pnpm lint
pnpm test
pnpm build
pnpm typecheck  # after a first `pnpm dev` or `pnpm build`
```

## Where things are

- `messages/`: all translated copy. Both languages must have the same keys; a test checks it.
- `src/app/[locale]/`: one folder per page. Experiences and reviews are at the bottom of each page.
- `src/styles/page.module.css`: styles shared by all pages except the home page.
- `src/components/Consent/`: cookie banner. Google Analytics only loads once a visitor accepts.
