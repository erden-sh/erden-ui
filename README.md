# Erden UI

`@erden-sh/ui` is the shared UI library for Erden projects. It provides 25 React component families, seven visual themes, and the Quick actions and Access review patterns. The interactive components use Radix for keyboard navigation, focus management and portals. A consumer supplies its routing, data, permissions and persistence.

## Install in a React project

Install the public release from npmjs.com.

```sh
npm install @erden-sh/ui react@19 react-dom@19
```

### GitHub Packages prereleases

Add the GitHub Packages registry for the Erden scope to the consuming project's `.npmrc`.

```ini
@erden-sh:registry=https://npm.pkg.github.com/
```

Sign in with a GitHub account that has access to the package. Use a personal access token (classic) with `read:packages` as the password.

```sh
npm login --scope=@erden-sh --registry=https://npm.pkg.github.com/ --auth-type=legacy
npm install @erden-sh/ui react@19 react-dom@19
```

In GitHub Actions, use the workflow's `GITHUB_TOKEN` if the consuming repository has read access to the package. Otherwise, use a personal access token (classic) with `read:packages`. [GitHub Packages authentication](https://docs.github.com/en/packages/working-with-a-github-packages-registry/working-with-the-npm-registry#authenticating-to-github-packages)

### Use the components

Import the compiled stylesheet once at the application entry. The consuming project can use its existing CSS tooling.

```tsx
import { Badge, Button, Card, CardAction, CardHeader, CardTitle } from '@erden-sh/ui';
import '@erden-sh/ui/styles.css';

export function WorkspaceCard({ onInvite }: { onInvite: () => void }) {
    return (
        <Card>
            <CardHeader>
                <CardTitle>Workspace members</CardTitle>
                <Badge variant="success">Active</Badge>
                <CardAction>
                    <Button onClick={onInvite}>Invite people</Button>
                </CardAction>
            </CardHeader>
        </Card>
    );
}
```

Each family also has an entry such as `@erden-sh/ui/components/button`. The archive includes the license, the notice and the third-party notices. Erden UI is licensed under Apache-2.0.

## Apply a theme

Set the palette on `<html>` so content portalled to `document.body` inherits the same tokens. Render the resolved scheme in the initial HTML for SSR, then update both values in place to switch appearance.

```html
<html lang="en" data-theme="erden-glass" class="dark">
    <!-- Application -->
</html>
```

Use `socio`, `indigo`, `erden`, `erden-glass`, `cobalt`, `plum` or `clay`. Include `dark` for dark mode and remove it for light mode. For a system setting, resolve `matchMedia('(prefers-color-scheme: dark)')` and listen for changes. The host decides how to store settings and what theme to set for its users. With no `data-theme` the library uses the default palette.

`styles.css` ships the utilities used by the library, theme variables and reset rules for component markup. The host styles its own layout. Erden Glass falls back to solid surfaces with reduced transparency, increased contrast or forced colors.

## Compose product interactions

- **Quick actions** renders a searchable command dialog. Provide a trigger, translated labels and `CommandItem` or `CommandGroup` children. Use `open` and `onOpenChange` when an action also closes the dialog or an application shortcut opens it.
- **Access review** renders a sheet with a title, description and review content. Set `state` to `loading`, `ready`, `partial` or `error`. Supply a `stateMessage` for loading, partial and error. The host performs the review and can use `SheetClose` for actions that close the panel.

## Develop and release

Use Node.js 24 and npm 11.

```sh
npm ci
npm run typecheck
npm pack
```

Install the generated `erden-sh-ui-0.1.0.tgz` with `npm install /absolute/path/to/erden-sh-ui-0.1.0.tgz` from a separate React project to test a release candidate.

### Public releases on npm

Bump the version in `package.json` and `package-lock.json` and merge to `main`. The **Publish to npm** workflow publishes the new version automatically and skips versions already on npmjs.com.

The package's Trusted Publishing configuration on npmjs.com authorizes direct publishing from the GitHub organization `erden-sh`, repository `erden-ui`, workflow `publish-npm.yml`, and environment `npm`. [npm Trusted Publishing](https://docs.npmjs.com/trusted-publishers/)

### Internal prereleases on GitHub Packages

Every push to `main`, including a merged pull request, runs type checking and publishes to GitHub Packages with the repository's `GITHUB_TOKEN`. The workflow appends `-main.<run-number>` to the base version in `package.json` and publishes that prerelease with the `latest` tag. For example, run 42 publishes `0.1.0-main.42` when the base version is `0.1.0`.

New packages default to private visibility. Manage consumer access in the package settings. [Publishing to GitHub Packages](https://docs.github.com/en/packages/working-with-a-github-packages-registry/working-with-the-npm-registry#publishing-a-package)
