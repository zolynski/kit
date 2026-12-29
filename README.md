# kit

The React components a few small apps are built from: the side column, the account menu,
the search field, buttons, switches, colours and faces.

It knows no app. Words, data and what happens next come in as props. It is TypeScript
and CSS as written, with no build of its own: the app's bundler compiles it.

| | |
| --- | --- |
| `Side`, `SideNav` | The column, and what is in it: also in a drawer or a sheet |
| `SideRow`, `SideTick`, `SideAdd`, `SideSection`, `SideNote` | What the column is made of |
| `Wordmark`, `AccountMenu`, `AccountItem`, `AccountLink` | Its head |
| `SearchField` | With `/` and ⌘K where it is the page's search |
| `Button`, `Segments`, `Swatch`, `Colours`, `Avatar` | Everywhere |

## Use it

```bash
pnpm add github:zolynski/kit#v1.0.0
```

```ts
import './styles/tokens.css';
import '@zolynski/kit/kit.css';
import './styles/app.css';
```

The order matters. The app's own stylesheet comes last and says only what is the app's
own; a rule about one of the kit's classes there is a difference between the apps, and
wants a reason.

The app gives it the tokens, which are the custom properties that `kit.css` reads, and
its mark:

```css
:root {
	--app-mark: url('./app-mark.svg');
}
```

## Change it

1. Try the change in an app first: `pnpm add file:<path to this folder>` in its web
   folder, again after each change. `pnpm link` would bring a second React with it
2. Raise `version` in `package.json` with the change. On `main` that makes the release
   and its tag, `v` and the version
3. In each app, `pnpm add github:zolynski/kit#v<version>`

A new major version is one that an app has to change something for: a prop, a class or a
token that is gone or new.
