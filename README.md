# kit

The React components a few small apps are built from: the side column, the account menu,
the search field, cards, dialogs, buttons, switches, colours and faces.

It knows no app. Words, data and what happens next come in as props. It is TypeScript
and CSS as written, with no build of its own: the app's bundler compiles it.

| | |
| --- | --- |
| `Side`, `SideNav` | The column, and what is in it: also in a drawer or a sheet |
| `SideRow`, `SideTick`, `SideAdd`, `SideSection`, `SideNote` | What the column is made of |
| `Masthead` | The bar over the page, for an app without a column. `sticky` keeps it in sight |
| `Wordmark`, `AccountMenu`, `AccountItem`, `AccountLink` | The head of either |
| `SearchField` | With `/` and ⌘K where it is the page's search |
| `Button`, `ButtonLink`, `IconButton`, `RoundButton`, `AddButton` | What is pressed to do something |
| `Pill`, `Segments`, `Colours` | What is chosen |
| `Card` | What things lie on: plain, `raised` over the page, or `inset` in another. It has a shadow and no border, except in dark mode, and a picture in it reaches its edge. An app's own paper gets the same with `border: var(--border-paper)` |
| `Dialog`, `FormDialog` | A question, or something to fill in. `large` keeps its head and foot in sight |
| `Swatch`, `Avatar` | A colour, a person |
| `Toasts`, `StatusToast`, `Toast`, `toast()` | What the page says by itself |
| `SignInPage`, `Banner`, `KeyList` | What every app has once |

A field has no component, since an `input` needs all it can take: it gets the class
`field`, and `wide` to fill its row.

## Toasts

There are two. A **status** says how things are for as long as they are, such as having no
connection. It can be put aside until it is over. An **info** says what was just done and takes
it back. It goes after ten seconds, and Ctrl or ⌘ and Z does what its button does.

`<Toasts>` stands once in every app, at the end of the page, with the statuses in it:

```tsx
<Toasts>{offline && <StatusToast closeLabel="Close">No connection.</StatusToast>}</Toasts>
```

```ts
toast('Moved to the trash', { label: 'Undo', run: () => restore(id) });
```

A `Banner` is for what must be seen and answered, such as something lost.

## Hints

Whatever is pressed says what it does once the pointer has rested on it for a second, or Tab
has led to it. A finger gets none. `<Toasts>` brings them along, so there is nothing to set up.

What has a `label` and no words, such as an `IconButton`, shows that. What has words takes a
`hint`, and should have one that says more than the words do:

```tsx
<Button hint="Share it with a note in one of your columns" onClick={recommend}>Recommend</Button>
```

So do `SideRow`, `Pill`, the options of `Segments`, the `action` of a `SideNav` and the rest, and a
`FormDialog` takes a `submitHint`. What an app draws itself gets a `data-hint`. Nothing gets a
`title`: the browser would show its own beside this one.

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

## On the phone

`flutter/` is a Dart package with the bars that the phone apps have in common. It gets
the same version as the rest.

| | |
| --- | --- |
| `BarPage` | A page with a bar at the top. The bar turns to glass once something scrolls under it |
| `TitleBar` | What goes in it: a title, a way back, and `Plate`s on the right |
| `Plate`, `PlateLeading` | A button in a bar, and Flutter's `BackButton` or `CloseButton` looking like one |
| `FloatingBar` | The pill with the places of the app, and the + beside it |
| `KitTheme` | The app's colours, among the `extensions` of its `ThemeData` |

```yaml
zolynski_kit:
  git:
    url: https://github.com/zolynski/kit.git
    path: flutter
    ref: v2.6.0
```

What scrolls in a `BarPage` leaves room for the bar by itself, in a context below it:
`padding: const EdgeInsets.fromLTRB(18, 0, 18, 24).underBar(context)`.

## Use it

```bash
pnpm add github:zolynski/kit#v2.5.1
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
