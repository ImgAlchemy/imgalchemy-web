# Contributing to ImgAlchemy

Thanks for taking the time to help. Bug reports, format requests, translations and code are all
welcome. By taking part you agree to follow the [code of conduct](./CODE_OF_CONDUCT.md).

## Report a bug or ask for a feature

- Search the [existing issues](https://github.com/ImgAlchemy/imgalchemy-web/issues) first.
- Open a new one with the [issue templates](https://github.com/ImgAlchemy/imgalchemy-web/issues/new/choose).
  For a bug, give the browser, the input and output formats and the steps to reproduce it.
- Never attach private images. If a file is needed, share one without personal content.
- Security problems are reported privately, never in a public issue: see [SECURITY.md](./SECURITY.md).

## Set up the project

Requirements: Node.js 24 (`.nvmrc`) and pnpm through Corepack.

```bash
git clone https://github.com/ImgAlchemy/imgalchemy-web.git && cd imgalchemy-web
nvm use && corepack enable && pnpm install
cp .env.example .env
pnpm dev
```

The web app runs on http://localhost:3000 and the API on http://localhost:4000.

## Make a change

1. **Branch from `develop`** (Git Flow): `feature/<issue>-<slug>`, `fix/<issue>-<slug>`,
   `docs/…` or `chore/…`. `main` only receives releases.
2. **Commit** with [Conventional Commits](https://www.conventionalcommits.org/):
   `type(scope): description`, imperative and lowercase, 72 characters at most. Types: `feat`,
   `fix`, `docs`, `style`, `refactor`, `perf`, `test`, `build`, `ci`, `chore`, `revert`. Scopes:
   `web`, `api`, `formats`, `engine`, `seo`, `i18n`, `ui`, `docker`, `ci`, `deps`, `docs`.
   A Git hook (commitlint) checks the message.
3. **Run the checks** before you push:

   ```bash
   pnpm lint && pnpm typecheck && pnpm i18n:check && pnpm test
   pnpm build && pnpm test:e2e
   ```

4. **Open a pull request into `develop`**, filling in the template, with `Closes #<issue>` in
   the description. The PR title follows the same Conventional Commits format. CI must pass.

## Guidelines

- **Translations**: every string shown to users exists in the six languages (`en`, `fr`, `es`,
  `de`, `pt`, `ar`) in `apps/web/messages/*.json`; `en.json` is the reference. Adapt the text
  naturally rather than word for word. `pnpm i18n:check` fails on a missing or unused key.
- **Right to left**: use logical Tailwind utilities (`ms-*`, `pe-*`, `start-*`), never physical
  ones (`ml-*`, `pr-*`, `left-*`); ESLint enforces it. Check `/ar` after a UI change.
- **Formats**: `@imgalchemy/formats`, in the [library](https://github.com/ImgAlchemy/imgalchemy), is the
  single source of truth for what can be read and written, and where.
- **Privacy**: conversions must stay on the device unless the user consents to the server path.
  A new origin the browser talks to must be added to the content security policy
  (`apps/web/lib/security.ts`).
- **Accessibility**: keyboard reachable, visible focus, WCAG 2.2 AA (the e2e suite runs axe).
- **Performance**: the landing page JavaScript stays under 220 KB gzipped
  (`pnpm --filter @imgalchemy/web js-budget`); heavy code is loaded on demand.

## License

By contributing, you agree that your contributions are licensed under the [MIT License](./LICENSE).
