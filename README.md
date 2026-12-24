<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="./.github/assets/logo-white.png" />
    <img src="./.github/assets/logo-black.png" alt="Corsair logo: a bearded pirate in a tricorn hat" width="120" />
  </picture>
</p>

<h1 align="center">Corsair Icons</h1>

<p align="center">
  <strong>The icon set for <a href="https://github.com/KevinGirelli/corsair-ui">Corsair UI</a>, for the web and for React Native.</strong>
</p>

<p align="center">
  <a href="https://github.com/KevinGirelli/corsair-icons/actions/workflows/ci.yml"><img alt="CI" src="https://github.com/KevinGirelli/corsair-icons/actions/workflows/ci.yml/badge.svg?branch=main" /></a>
</p>

1,865 icons on a 24 × 24 grid. You add the ones you need with the shadcn CLI, and each one lands in your project as a small React component that you own.

> **Status: preparing 0.1.0.** The icons, the components and the registry are in this repository. The registry is not published yet, so the commands below start to work with the 0.1.0 release.

## Add an icon

Tell the CLI where the icons are, once, in `components.json`:

```json
{
  "registries": {
    "@corsair-icons": "https://kevingirelli.github.io/corsair-icons/r/{name}.json"
  }
}
```

Then add icons by name:

```bash
npx shadcn add @corsair-icons/bell
npx shadcn add @corsair-icons/bell @corsair-icons/user-plus
npx shadcn add @corsair-icons/category-weather
npx shadcn add @corsair-icons/all
```

Each icon is one file in `components/icons`. The first one also brings `icon.tsx`, which they all share. There is no package to install, and your bundle only has the icons you import.

## Use it

```tsx
import { Bell } from "@/components/icons/bell";

<Bell />
<Bell className="size-4 text-red-500" />
<Bell variant="bold" size={32} />
```

Every file also exports the component with an `Icon` suffix, such as `BellIcon`, for when the short name is taken.

| Prop          | Default        | What it does                                                                                                                                                                                                  |
| ------------- | -------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `size`        | `24`           | Width and height. A class such as `size-4` wins over it.                                                                                                                                                      |
| `variant`     | `"regular"`    | `thin`, `light`, `regular` or `bold`: the stroke is 1, 1.5, 2 or 2.5. `sharp`: square ends and corners, `filled`: solid shapes, and `duotone`: a lighter layer behind the lines, on the icons that have them. |
| `strokeWidth` | from `variant` | Any other stroke width.                                                                                                                                                                                       |
| `title`       |                | A name for screen readers.                                                                                                                                                                                    |
| …             |                | Anything an `<svg>` takes: `className`, `style`, `color`, `onClick`, `ref`, etc.                                                                                                                              |

The icon has the colour of the text around it. In `duotone`, the layer behind is that colour at 20% opacity; the `--icon-tone-opacity` CSS variable changes it, such as `[--icon-tone-opacity:0.4]` in Tailwind. It works with React 18 and 19, with Tailwind CSS 3.4 and 4, and without Tailwind.

### Accessibility

An icon is hidden from screen readers unless you give it a name. Next to text, leave it without one. When it is the only content of a button, name the button:

```tsx
<button aria-label="Open notifications">
  <Bell />
</button>
```

When the icon says something by itself, name the icon: `<Bell title="New notifications" />`.

## Animated icons

An animated icon is a copy of the icon that moves, in its own file and item: `animated-search` next to `search`. It brings the static icon and the engine they share. Without `animate` it renders the same markup as the static one.

```bash
npx shadcn add @corsair-icons/animated-search
```

```tsx
import { Search } from "@/components/icons/animated/search";

<button type="button" aria-label="Search">
  <Search animate="hover" />
</button>;
```

They take the props of the icon and three more:

| Prop                  | What it does                                                                                                                                       |
| --------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------- |
| `animate`             | `"hover"`, `"click"`, `"focus"`, `"loop"` or `"active"`, or a list of them. Hover, click and focus run it once; a trigger during a run is ignored. |
| `active`              | With `animate="active"`, `true` holds the icon in its end state and `false` brings it back, from wherever it is.                                   |
| `onAnimationComplete` | Called when a run ends. Not called when nothing moves: with reduced motion, or in a style where the icon stays still.                              |

- **What starts it.** The nearest `button`, `a`, `[role=button]`, `[role=menuitem]` or `[data-icon-trigger]` around the icon, or the icon itself. A touch does not count as hover, and focus counts only from the keyboard.
- **Reduced motion.** When the system asks for less motion nothing moves, and `active` jumps to its end state.
- **Loops.** A loop stops while the icon is off screen or the tab is hidden. Keep it for state that is happening now, such as loading. WCAG 2.2.2 asks for a way to stop anything that moves for more than 5 seconds: `setIconLoops(true)` from `animated/icon` stops every loop of the page at the static icon, and `setIconLoops(false)` starts them again, together. `subscribeIconLoops` tells a pause button when it changes, and `iconLoopsPaused()` says where it is. An icon that also has `active` stops its loop while it holds the end state.

  ```tsx
  "use client";

  import {
    iconLoopsPaused,
    setIconLoops,
    subscribeIconLoops,
  } from "@/components/icons/animated/icon";
  import { useSyncExternalStore } from "react";

  export function PauseLoops() {
    const paused = useSyncExternalStore(subscribeIconLoops, iconLoopsPaused, () => false);
    return (
      // A toggle keeps its name; aria-pressed says whether it is on.
      <button type="button" aria-pressed={paused} onClick={() => setIconLoops(!paused)}>
        Pause animations
      </button>
    );
  }
  ```

- **Tuning.** `--icon-duration` sets the length of a run, from 150 to 1600 ms. A loop cycle goes from 800 to 3600 ms: it grows with the run in an icon that rests between runs, and is twice the run in the others. `--icon-ease` sets the easing.

Only icons with their own animation, made by hand for what each one shows, have an animated copy: an arrow hops where it points, the three dots of `ellipsis` make a little wave. The others stay static, with no `animated-<name>`. `docs/coverage.md` lists the ones that have one. In a style whose drawing does not have the parts an animation moves, such as some `filled` icons, the icon stays still.

Only `transform` and `opacity` move, with the Web Animations API, so nothing re-renders while an icon moves. React Native gets animated icons later.

## React Native

The same icons and the same props, drawn with `react-native-svg`. In an Expo app with a `components.json`:

```json
{
  "registries": {
    "@corsair-icons-native": "https://kevingirelli.github.io/corsair-icons/r/native/{name}.json"
  }
}
```

```bash
npx expo install react-native-svg
npx shadcn add @corsair-icons-native/bell
```

```tsx
<Bell size={20} color="tomato" variant="bold" />
<Bell accessibilityLabel="New notifications" />
```

There is no text colour to inherit here: without `color`, the icon is black, or white when the system is in dark mode. `toneOpacity` sets the opacity of the layer behind in `duotone`, 0.2 by default. Every release is installed and bundled in apps on Expo SDK 54 and 57.

## Why a separate repository

Corsair UI keeps components, hooks and utilities. The icons have their own pace (adding, renaming and fixing a drawing), so they live here and are consumed by Corsair UI like any other project would.

## Contributing

[CONTRIBUTING.md](./CONTRIBUTING.md) has the drawing and naming rules, and how to add an icon.

## License

[MIT](./LICENSE). The notices that go with the drawings are in [LICENSES](./LICENSES).
