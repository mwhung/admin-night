# Admin Night

**A nightly ritual for brains that stall.**

Shared time for the boring, dreaded life-admin tasks — reimbursements, forms, the unopened mail, the email you've been avoiding. With company, and without being watched.

It comes from a real behavior: a few friends agree to meet at a café and each grind through their own admin. Nobody helps anybody. Being in the same room is the whole mechanism.

Admin Night is not a productivity tool, a focus app, or an accountability tool. It does not optimize output; it reduces the cost of starting.

### Documentation

| Document | Purpose |
|---|---|
| [`docs/strategy/POSITIONING.v1.0.0.md`](docs/strategy/POSITIONING.v1.0.0.md) | Positioning, target user, excluded paths. Source of truth for *why*. |
| [`PRD.md`](PRD.md) | Product requirements |
| [`docs/design/voice-and-tone.md`](docs/design/voice-and-tone.md) | Governs all user-facing copy |
| [`docs/prd/features/`](docs/prd/features/) | Feature-level PRDs |
| [`BACKLOG.md`](BACKLOG.md) | Quick inbox for bugs and ideas |
| [`AGENTS.md`](AGENTS.md) | Agent working rules |

---

## Development

This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

## Development Mock Auth

To bypass Supabase login locally and jump directly to authenticated UI flows:

1. Set `NEXT_PUBLIC_MOCK_AUTH="true"` in your `.env`.
2. Run `npm run dev`.
3. Open `/login` and use `Continue with Mock Auth (Dev)` (or you will be auto-treated as logged in for guarded flows).

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
