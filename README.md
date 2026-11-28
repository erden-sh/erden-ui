# Erden UI

`@erden-sh/ui` is the shared UI library for Erden projects. It provides 25 React component families, seven visual themes, and the Quick actions and Access review patterns. The interactive components use Radix for keyboard navigation, focus management and portals. A consumer supplies its routing, data, permissions and persistence.

## Install in a React project

Use an npm account with read access to the package.

```sh
npm install @erden-sh/ui react@19 react-dom@19
```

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

Each family also has an entry such as `@erden-sh/ui/components/button`. The archive includes the license and third-party notices.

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

To release, update the version and run `npm publish` with an account authorized to publish under `@erden-sh`. The package uses restricted access on npmjs.com. Grant read access to the consuming accounts and CI tokens.
