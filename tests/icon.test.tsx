/// <reference types="vite/client" />
import { readFileSync } from "node:fs";

import { render, screen } from "@testing-library/react";
import axe from "axe-core";
import { createRef, type ComponentType, type ReactElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { expect, test, vi } from "vitest";

import { Bell, BellIcon } from "@/registry/default/components/icons/bell";
import { createIcon, type IconProps } from "@/registry/default/components/icons/icon";
import { LayoutGrid } from "@/registry/default/components/icons/layout-grid";
import manifest from "../icons/manifest.json" with { type: "json" };

const LINE = <path d="M3 12h18" fill="none" />;
const Plain = createIcon("plain", { regular: <path d="M1 1" /> });
const Full = createIcon("full", {
  regular: <path data-testid="regular" d="M1 1" />,
  sharp: true,
  filled: (
    <>
      <path data-testid="filled" d="M2 2" />
      {LINE}
    </>
  ),
  tone: <path data-testid="tone" d="M3 3" />,
});

const drawn = (element: ReactElement) => {
  const { container, unmount } = render(element);
  const svg = container.querySelector("svg");
  if (!svg) throw new Error("no svg");
  return { svg, unmount };
};

test.each(["default", "native"])("the base file in %s carries the notices", (style) => {
  const read = (file: string) => readFileSync(file, "utf8");
  expect(read(`registry/${style}/components/icons/icon.tsx`)).toContain(read("LICENSES").trim());
});

test("every icon of the manifest renders", () => {
  const modules = import.meta.glob<Record<string, ComponentType<IconProps>>>(
    ["/registry/default/components/icons/*.tsx", "!**/icon.tsx"],
    { eager: true }
  );
  expect(Object.keys(modules)).toHaveLength(manifest.icons.length);

  for (const { name, component } of manifest.icons) {
    const module = modules[`/registry/default/components/icons/${name}.tsx`];
    const Icon = module?.[component];
    if (!Icon) throw new Error(`${name} does not export ${component}`);
    expect(module[`${component}Icon`]).toBe(Icon);
    const html = renderToStaticMarkup(<Icon />);
    expect(html).toContain(`data-icon="${name}"`);
    expect(html).toMatch(/<(path|rect|circle|ellipse|line|polyline|polygon) /);
    expect(html).not.toMatch(/NaN|undefined/);
  }
});

test("the markup of an icon", () => {
  expect(drawn(<Bell />).svg).toMatchInlineSnapshot(`
    <svg
      aria-hidden="true"
      data-icon="bell"
      data-slot="icon"
      data-variant="regular"
      fill="none"
      height="24"
      stroke="currentColor"
      stroke-linecap="round"
      stroke-linejoin="round"
      stroke-width="2"
      viewBox="0 0 24 24"
      width="24"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M10.268 21a2 2 0 0 0 3.464 0"
      />
      <path
        d="M3.262 15.326A1 1 0 0 0 4 17h16a1 1 0 0 0 .74-1.673C19.41 13.956 18 12.499 18 8A6 6 0 0 0 6 8c0 4.499-1.411 5.956-2.738 7.326"
      />
    </svg>
  `);
  expect(drawn(<LayoutGrid size={16} variant="bold" className="text-red-500" />).svg)
    .toMatchInlineSnapshot(`
      <svg
        aria-hidden="true"
        class="text-red-500"
        data-icon="layout-grid"
        data-slot="icon"
        data-variant="bold"
        fill="none"
        height="16"
        stroke="currentColor"
        stroke-linecap="round"
        stroke-linejoin="round"
        stroke-width="2.5"
        viewBox="0 0 24 24"
        width="16"
        xmlns="http://www.w3.org/2000/svg"
      >
        <rect
          height="7"
          rx="1"
          width="7"
          x="3"
          y="3"
        />
        <rect
          height="7"
          rx="1"
          width="7"
          x="14"
          y="3"
        />
        <rect
          height="7"
          rx="1"
          width="7"
          x="14"
          y="14"
        />
        <rect
          height="7"
          rx="1"
          width="7"
          x="3"
          y="14"
        />
      </svg>
    `);
});

test("size, colour, stroke, class, events and ref reach the svg", () => {
  const ref = createRef<SVGSVGElement>();
  const onClick = vi.fn();
  const { svg } = drawn(
    <Bell ref={ref} size="2em" color="red" strokeWidth={1.25} className="mr-2" onClick={onClick} />
  );
  expect(ref.current).toBe(svg);
  expect(svg).toMatchObject({ tagName: "svg" });
  expect(svg.getAttribute("width")).toBe("2em");
  expect(svg.getAttribute("height")).toBe("2em");
  expect(svg.getAttribute("color")).toBe("red");
  expect(svg.getAttribute("stroke-width")).toBe("1.25");
  expect(svg.getAttribute("class")).toBe("mr-2");
  svg.dispatchEvent(new MouseEvent("click", { bubbles: true }));
  expect(onClick).toHaveBeenCalledOnce();
  expect(BellIcon).toBe(Bell);
});

test("an icon is hidden from screen readers until it has a name", () => {
  expect(drawn(<Bell />).svg.getAttribute("aria-hidden")).toBe("true");

  render(<Bell title="Notifications" />);
  const named = screen.getByRole("img", { name: "Notifications" });
  expect(named.getAttribute("aria-hidden")).toBeNull();

  render(<Bell aria-label="Alerts" />);
  expect(screen.getByRole("img", { name: "Alerts" })).toBeTruthy();
});

test.each([
  ["thin", "1"],
  ["light", "1.5"],
  ["regular", "2"],
  ["bold", "2.5"],
] as const)("%s only changes the stroke", (variant, width) => {
  const { svg } = drawn(<Plain variant={variant} />);
  expect(svg.getAttribute("stroke-width")).toBe(width);
  expect(svg.getAttribute("data-variant")).toBe(variant);
  expect(drawn(<Plain variant={variant} strokeWidth={3} />).svg.getAttribute("stroke-width")).toBe(
    "3"
  );
});

test("filled paints its own drawing, and its open strokes stay open", () => {
  const { svg } = drawn(<Full variant="filled" />);
  expect(svg.getAttribute("fill")).toBe("currentColor");
  expect(svg.querySelector("[data-testid=filled]")).toBeTruthy();
  expect(svg.querySelector("[data-testid=regular]")).toBeNull();
  expect(svg.lastElementChild?.getAttribute("fill")).toBe("none");
  // The other styles never fill the drawing.
  expect(drawn(<Full />).svg.getAttribute("fill")).toBe("none");
});

test("sharp and duotone", () => {
  const sharp = drawn(<Full variant="sharp" />).svg;
  expect(sharp.getAttribute("stroke-linecap")).toBe("square");
  expect(sharp.getAttribute("stroke-linejoin")).toBe("miter");
  expect(sharp.querySelector("[data-testid=regular]")).toBeTruthy();

  const duotone = drawn(<Full variant="duotone" />).svg;
  const tone = duotone.querySelector("[data-testid=tone]")?.parentElement;
  expect(tone?.getAttribute("stroke")).toBe("none");
  expect(tone?.nextElementSibling).toBe(duotone.querySelector("[data-testid=regular]"));
});

test("a style the icon does not have falls back to regular, with a warning", () => {
  const warn = vi.spyOn(console, "warn").mockImplementation(() => {});
  const { svg } = drawn(<Plain variant={"filled" as never} />);
  expect(svg.getAttribute("data-variant")).toBe("regular");
  expect(svg.getAttribute("fill")).toBe("none");
  expect(warn).toHaveBeenCalledWith('The "plain" icon has no "filled" style; showing "regular".');
});

test("a page with icons has no accessibility problems", async () => {
  const { container } = render(
    <main>
      <h1>
        <Bell /> Notifications
      </h1>
      <button type="button" aria-label="Open notifications">
        <Bell variant="bold" />
      </button>
      <Bell title="New notifications" />
      <a href="#grid">
        {/* A `title` works here too, but jsdom hides every <title> from axe. */}
        <LayoutGrid aria-label="Grid view" />
      </a>
    </main>
  );
  const { violations } = await axe.run(container, {
    // jsdom has no layout, so it cannot measure contrast.
    rules: { "color-contrast": { enabled: false } },
  });
  expect(violations).toEqual([]);
});

/** Read by `pnpm typecheck`: each icon accepts only the styles it has. */
export const types = () => [
  <Plain key="1" variant="bold" />,
  <Full key="2" variant="filled" />,
  <Full key="3" variant="sharp" />,
  <Full key="4" variant="duotone" />,
  // @ts-expect-error -- it has no filled drawing
  <Plain key="5" variant="filled" />,
  // @ts-expect-error -- it has no sharp drawing
  <Plain key="6" variant="sharp" />,
  // @ts-expect-error -- it has no layer to paint
  <Plain key="7" variant="duotone" />,
  // @ts-expect-error -- no icon has this style
  <Full key="8" variant="weight" />,
  // @ts-expect-error -- `regular` is the one drawing every icon has
  createIcon("x", { filled: LINE }),
];
