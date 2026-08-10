# Dough Joy Bakery

A Next.js bakery landing site built with React, TypeScript, Tailwind CSS, and Vercel Analytics.

## Local development

1. Install dependencies:

```bash
pnpm install
```

2. Start the development server:

```bash
pnpm dev
```

3. Open the app in your browser:

`http://localhost:3000`

## Build for production

```bash
pnpm build
```

## Preview production locally

```bash
pnpm start
```

## Vercel deployment

This project is ready for Vercel.

- Vercel will automatically detect this as a Next.js app.
- The default build command is `pnpm build`.
- The output directory is managed by Next.js and does not need manual configuration.
- The `packageManager` field is set to `pnpm@latest` for consistent installs.

### Deploy steps

1. Push your repository to GitHub, GitLab, or another Git provider.
2. Connect the repository to Vercel.
3. In Vercel build settings, verify:
   - Framework Preset: `Next.js`
   - Install Command: `pnpm install`
   - Build Command: `pnpm build`
   - Output Directory: (leave blank)

4. Deploy.

## Notes

- The app uses `next/font` for Google fonts and `@vercel/analytics` in production.
- Keep `next.config.mjs` unchanged unless you need custom image optimization or analytics behavior.
