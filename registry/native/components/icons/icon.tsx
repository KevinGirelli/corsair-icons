import {
  forwardRef,
  type ForwardRefExoticComponent,
  type ReactNode,
  type RefAttributes,
} from "react";
import { Platform, useColorScheme, type ColorValue } from "react-native";
import Svg, { G, type SvgProps } from "react-native-svg";

// Below the imports: the shadcn CLI drops a comment that is above them.
/*
The drawings of these icons carry the notices below. Keep them with the icons.

ISC License

Copyright (c) 2026 Lucide Icons and Contributors

Permission to use, copy, modify, and/or distribute this software for any
purpose with or without fee is hereby granted, provided that the above
copyright notice and this permission notice appear in all copies.

THE SOFTWARE IS PROVIDED "AS IS" AND THE AUTHOR DISCLAIMS ALL WARRANTIES
WITH REGARD TO THIS SOFTWARE INCLUDING ALL IMPLIED WARRANTIES OF
MERCHANTABILITY AND FITNESS. IN NO EVENT SHALL THE AUTHOR BE LIABLE FOR
ANY SPECIAL, DIRECT, INDIRECT, OR CONSEQUENTIAL DAMAGES OR ANY DAMAGES
WHATSOEVER RESULTING FROM LOSS OF USE, DATA OR PROFITS, WHETHER IN AN
ACTION OF CONTRACT, NEGLIGENCE OR OTHER TORTIOUS ACTION, ARISING OUT OF
OR IN CONNECTION WITH THE USE OR PERFORMANCE OF THIS SOFTWARE.

---

The following Lucide icons are derived from the Feather project:

airplay, alert-circle, alert-octagon, alert-triangle, aperture, arrow-down-circle, arrow-down-left, arrow-down-right, arrow-down, arrow-left-circle, arrow-left, arrow-right-circle, arrow-right, arrow-up-circle, arrow-up-left, arrow-up-right, arrow-up, at-sign, calendar, cast, check, chevron-down, chevron-left, chevron-right, chevron-up, chevrons-down, chevrons-left, chevrons-right, chevrons-up, circle, clipboard, clock, code, columns, command, compass, corner-down-left, corner-down-right, corner-left-down, corner-left-up, corner-right-down, corner-right-up, corner-up-left, corner-up-right, crosshair, database, divide-circle, divide-square, dollar-sign, download, external-link, feather, frown, hash, headphones, help-circle, info, italic, key, layout, life-buoy, link-2, link, loader, lock, log-in, log-out, maximize, meh, minimize, minimize-2, minus-circle, minus-square, minus, monitor, moon, more-horizontal, more-vertical, move, music, navigation-2, navigation, octagon, pause-circle, percent, plus-circle, plus-square, plus, power, radio, rss, search, server, share, shopping-bag, sidebar, smartphone, smile, square, table-2, tablet, target, terminal, trash-2, trash, triangle, tv, type, upload, x-circle, x-octagon, x-square, x, zoom-in, zoom-out

The MIT License (MIT) (for the icons listed above)

Copyright (c) 2013-present Cole Bemis

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
*/

// Metro replaces `process.env.NODE_ENV`; a project without Node's types would
// not know `process`.
declare const process: { env: { NODE_ENV?: string } };

/** Styles every icon has, because only the stroke changes. */
type IconWeight = "thin" | "light" | "regular" | "bold";

/** One drawing per style. A key exists only when the icon has that style. */
export interface IconDrawings {
  regular: ReactNode;
  /** `true` draws the regular shapes with square ends and corners. */
  sharp?: ReactNode | true;
  /** Inherits the icon's colour as fill: an open stroke in it needs `fill="none"`. */
  filled?: ReactNode;
  /** The layer `duotone` paints behind the regular drawing. */
  tone?: ReactNode;
}

/** The `variant` values an icon with these drawings accepts. */
export type IconVariantOf<Drawings> =
  | IconWeight
  | ("sharp" extends keyof Drawings ? "sharp" : never)
  | ("filled" extends keyof Drawings ? "filled" : never)
  | ("tone" extends keyof Drawings ? "duotone" : never);

export interface IconProps<Variant extends string = IconWeight> extends SvgProps {
  /** Width and height. Defaults to 24. */
  size?: number | string;
  /** Defaults to black, or white when the system is in dark mode. */
  color?: ColorValue;
  /** The style of the icon. Defaults to `"regular"`. */
  variant?: Variant;
  /** Wins over the width that comes with `variant`. */
  strokeWidth?: number | string;
  /** Opacity of the back layer of `duotone`. Defaults to 0.2. */
  toneOpacity?: number;
  /** Names the icon for screen readers. Without a name it is hidden from them. */
  title?: string;
}

const STROKE_WIDTH: Partial<Record<string, number>> = { thin: 1, light: 1.5, bold: 2.5 };

/** The SVG view passes these straight to the platform, so each one gets its own props. */
function accessibilityProps(label: string | undefined): SvgProps {
  if (Platform.OS === "web") {
    return label ? { role: "img", "aria-label": label } : { "aria-hidden": true };
  }
  return label
    ? { accessible: true, accessibilityRole: "image", accessibilityLabel: label }
    : { accessibilityElementsHidden: true, importantForAccessibility: "no-hide-descendants" };
}

/** Makes the component of one icon. The icon files call it; apps do not need to. */
export function createIcon<const Drawings extends IconDrawings>(
  name: string,
  drawings: Drawings
): ForwardRefExoticComponent<IconProps<IconVariantOf<Drawings>> & RefAttributes<Svg>> {
  const { regular, sharp, filled, tone }: IconDrawings = drawings;
  const available: Partial<Record<string, unknown>> = {
    thin: true,
    light: true,
    regular: true,
    bold: true,
    sharp,
    filled,
    duotone: tone,
  };

  const Icon = forwardRef<Svg, IconProps<IconVariantOf<Drawings>>>(function Icon(
    {
      size = 24,
      color,
      variant = "regular",
      strokeWidth,
      toneOpacity = 0.2,
      title,
      accessibilityLabel,
      "aria-label": ariaLabel,
      children,
      ...props
    },
    ref
  ) {
    const scheme = useColorScheme();
    const paint = color ?? (scheme === "dark" ? "#ffffff" : "#000000");

    const style = available[variant] ? variant : "regular";
    if (process.env.NODE_ENV !== "production" && style !== variant) {
      console.warn(`The "${name}" icon has no "${variant}" style; showing "regular".`);
    }
    const square = style === "sharp";

    return (
      <Svg
        ref={ref}
        viewBox="0 0 24 24"
        width={size}
        height={size}
        // What `currentColor` means inside the drawing.
        color={paint}
        fill={style === "filled" ? paint : "none"}
        stroke={paint}
        strokeWidth={strokeWidth ?? STROKE_WIDTH[style] ?? 2}
        strokeLinecap={square ? "square" : "round"}
        strokeLinejoin={square ? "miter" : "round"}
        {...accessibilityProps(accessibilityLabel ?? ariaLabel ?? title)}
        {...props}
      >
        {style === "duotone" ? (
          <G fill={paint} fillOpacity={toneOpacity} stroke="none">
            {tone}
          </G>
        ) : null}
        {style === "filled" ? filled : square && sharp !== true ? sharp : regular}
        {children}
      </Svg>
    );
  });
  Icon.displayName = name;
  return Icon;
}
