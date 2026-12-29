# kit

The React components a few small apps are built from: the side column, the account menu,
the search field, cards, dialogs, buttons, switches, colours and faces.

It knows no app. Words, data and what happens next come in as props. It is TypeScript
and CSS as written, with no build of its own: the app's bundler compiles it.

| | |
| --- | --- |
| `Side`, `SideNav` | The column, and what is in it: also in a drawer or a sheet |
| `SideRow`, `SideTick`, `SideAdd`, `SideSection`, `SideNote` | What the column is made of |
| `Wordmark`, `AccountMenu`, `AccountItem`, `AccountLink` | Its head |
| `SearchField` | With `/` and ⌘K where it is the page's search |
| `Button`, `ButtonLink`, `IconButton`, `RoundButton`, `AddButton` | What is pressed to do something |
| `Pill`, `Segments`, `Colours` | What is chosen |
| `Card` | What things lie on: plain, `raised` over the page, or `inset` in another |
| `Dialog`, `FormDialog` | A question, or something to fill in. `large` keeps its head and foot in sight |
| `Swatch`, `Avatar` | A colour, a person |
| `SignInPage`, `Banner`, `KeyList` | What every app has once |

A field has no component, since an `input` needs all it can take: it gets the class
`field`, and `wide` to fill its row.

## Under the pointer

Whatever can be pressed darkens a little under the pointer, gives way while it is pressed,
and springs back. The components do so by themselves. What an app draws itself gets a class,
and no `:hover` of its own:

| | |
| --- | --- |
| `tints` | A row, or anything flat |
| `lifts` | Paper that leads somewhere, such as a card |
| `pops` | Something small: a face, a dot of colour. With `tints` for a square with an icon |
| `swells`, `turns`, `tilts` | The icon in one of those |

A dialog springs up by itself.

Something in a `lifts` that is pressed on its own is marked `data-keeps-click`. Whoever
asked for less motion gets the colours and the fading without the movement, and a finger, which does not
hover, gets the press.

## Use it

```bash
pnpm add github:zolynski/kit#v2.2.0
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
