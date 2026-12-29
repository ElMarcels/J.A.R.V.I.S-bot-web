# J.A.R.V.I.S. Landing Page

A responsive, single-page introduction to J.A.R.V.I.S., built with Next.js App Router, TypeScript, Tailwind CSS, Framer Motion, and Lucide React.

## Getting started

1. Copy `.env.example` to `.env.local` and set the public URLs you want to enable.
2. Install dependencies with `npm install`.
3. Start the development server with `npm run dev`.

Set `NEXT_PUBLIC_DISCORD_INVITE_URL` to the Discord OAuth2 bot invite URL before launch. The landing page intentionally does not include an application ID or generate an invite URL. Until configured, invite controls are disabled and show a development notice.

Optional footer destinations are `NEXT_PUBLIC_DISCORD_SUPPORT_SERVER`, `NEXT_PUBLIC_SOCIAL_X_URL`, and `NEXT_PUBLIC_SOCIAL_GITHUB_URL`. `NEXT_PUBLIC_SITE_URL` is used as the metadata base for production sharing metadata.