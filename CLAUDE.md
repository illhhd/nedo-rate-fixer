# nedo-rate-fixer

NEDO 委託業務の再委託先労務費明細を、所定単価表に合わせて修正するローカル Web tool。

## Stack

- Next.js + React + TypeScript
- Tailwind CSS
- xlsx for spreadsheet handling
- Vitest for tests
- `next.config.mjs` uses static export with optional `NEXT_PUBLIC_BASE_PATH`

## Key commands

- `npm run dev` - Next.js dev server
- `npm run build` - static export build
- `npm start` - Next.js start
- `npm run lint` - Next lint
- `npm run typecheck` - `tsc --noEmit`
- `npm test` - `vitest run`

## Structure

- `src/app/` - Next.js routes
- `src/components/` - UI components
- `src/data/` - rate/table data
- `src/lib/` - calculation and parsing logic
- `out/` - generated static output currently present

## Notes

- Core invariant from README: keep the original total amount fixed and adjust hours/quantity to match official rates.
- Static export/base path settings matter for GitHub Pages-style hosting.
