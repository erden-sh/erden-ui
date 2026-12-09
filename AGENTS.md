# AGENTS.md

## Scope

This repository owns `@erden-sh/ui`, the shared React UI package for Erden projects. Keep routing, data fetching, permissions, persistence and localization in the consumer.

## Source and public API

- Put components and component hooks in `src/components/`. Export public components from `src/index.ts` and maintain component subpath exports under `@erden-sh/ui/components/*`.
- Use relative imports with `.js` extensions so emitted ESM resolves in Node. Keep client directives on modules that need them.
- Keep React and React DOM as peer dependencies. Declare libraries imported at runtime as dependencies.
- Keep tokens and palettes in `src/styles/`. Maintain light and dark modes, including for components rendered in portals.
- Preserve keyboard handling, focus behavior, accessible names and supported component variants when editing primitives.

## Verification and releases

- Use Node.js 26 and npm 11. Run `npm ci`, then `gate`: it runs `check:cached` (the typecheck) and `test:cached` (a dry-run pack, which builds the package).
- For changes to exports, styles or dependencies, install the tarball in a separate React 19 project and check root imports, component subpaths and `@erden-sh/ui/styles.css`.
- Keep the lockfile current. The build generates `dist/`.
- Follow semver for public exports, component props and theme tokens. Publish only when requested.
