// The drawings this file renders carry the notices in
// https://github.com/KevinGirelli/corsair-icons/blob/main/LICENSES
import {
  forwardRef,
  type ForwardRefExoticComponent,
  type ReactNode,
  type RefAttributes,
  type SVGProps,
} from "react";

// Bundlers replace `process.env.NODE_ENV`; a project without Node's types
// would not know `process`.
declare const process: { env: { NODE_ENV?: string } };

/** Styles every icon has, because only the stroke changes. */
type IconWeight = "thin" | "light" | "regular" | "bold";

/** One drawing per style. A key exists only when the icon has that style. */
export interface IconDrawings {
  regular: ReactNode;
  /** `true` draws the regular shapes with square ends and corners. */
  sharp?: ReactNode | true;
  /** Inherits `fill="currentColor"`: an open stroke in it needs `fill="none"`. */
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

export interface IconProps<Variant extends string = IconWeight> extends Omit<
  SVGProps<SVGSVGElement>,
  "ref"
> {
  /** Width and height. A class such as `size-4` wins over it. Defaults to 24. */
  size?: number | string;
  /** The style of the icon. Defaults to `"regular"`. */
  variant?: Variant;
  /** Wins over the width that comes with `variant`. */
  strokeWidth?: number | string;
  /** Names the icon for screen readers. Without a name it is hidden from them. */
  title?: string;
  /** For the animated copies: puts the drawing in an element that moves as one. */
  wrap?: (drawing: ReactNode) => ReactNode;
}

const STROKE_WIDTH: Partial<Record<string, number>> = { thin: 1, light: 1.5, bold: 2.5 };

/** Makes the component of one icon. The icon files call it; apps do not need to. */
export function createIcon<const Drawings extends IconDrawings>(
  name: string,
  drawings: Drawings
): ForwardRefExoticComponent<IconProps<IconVariantOf<Drawings>> & RefAttributes<SVGSVGElement>> {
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

  const Icon = forwardRef<SVGSVGElement, IconProps<IconVariantOf<Drawings>>>(function Icon(
    { size = 24, variant = "regular", strokeWidth, title, wrap, children, ...props },
    ref
  ) {
    const style = available[variant] ? variant : "regular";
    if (process.env.NODE_ENV !== "production" && style !== variant) {
      console.warn(`The "${name}" icon has no "${variant}" style; showing "regular".`);
    }

    const named = title || props["aria-label"] || props["aria-labelledby"];
    const square = style === "sharp";
    const drawing = (
      <>
        {style === "duotone" ? (
          <g fill="currentColor" stroke="none" style={{ opacity: "var(--icon-tone-opacity, 0.2)" }}>
            {tone}
          </g>
        ) : null}
        {style === "filled" ? filled : square && sharp !== true ? sharp : regular}
      </>
    );

    return (
      <svg
        ref={ref}
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 24 24"
        width={size}
        height={size}
        fill={style === "filled" ? "currentColor" : "none"}
        stroke="currentColor"
        strokeWidth={strokeWidth ?? STROKE_WIDTH[style] ?? 2}
        strokeLinecap={square ? "square" : "round"}
        strokeLinejoin={square ? "miter" : "round"}
        role={named ? "img" : undefined}
        aria-hidden={named ? undefined : true}
        data-slot="icon"
        data-icon={name}
        data-variant={style}
        {...props}
      >
        {title ? <title>{title}</title> : null}
        {wrap ? wrap(drawing) : drawing}
        {children}
      </svg>
    );
  });
  Icon.displayName = name;
  return Icon;
}
