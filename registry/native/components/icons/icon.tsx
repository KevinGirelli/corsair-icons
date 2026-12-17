// The drawings this file renders carry the notices in
// https://github.com/KevinGirelli/corsair-icons/blob/main/LICENSES
import {
  forwardRef,
  type ForwardRefExoticComponent,
  type ReactNode,
  type RefAttributes,
} from "react";
import { Platform, useColorScheme, type ColorValue } from "react-native";
import Svg, { G, type SvgProps } from "react-native-svg";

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
