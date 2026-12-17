import { render, screen } from "@testing-library/react-native";
import { createRef } from "react";
import { Path, type Svg } from "react-native-svg";

import { Bell } from "@/registry/native/components/icons/bell";
import { createIcon } from "@/registry/native/components/icons/icon";
import { allIcons } from "./all-icons";

let mockScheme: "light" | "dark" | null = "light";
jest.mock("react-native/Libraries/Utilities/useColorScheme", () => ({
  __esModule: true,
  default: () => mockScheme,
}));

const Plain = createIcon("plain", { regular: <Path d="M1 1" /> });
const Full = createIcon("full", {
  regular: <Path testID="regular" d="M1 1" />,
  sharp: true,
  filled: (
    <>
      <Path testID="filled" d="M2 2" />
      <Path testID="open" d="M2 2" fill="none" />
    </>
  ),
  tone: <Path testID="tone" d="M3 3" />,
});

const hidden = { includeHiddenElements: true };
const icon = () => screen.getByTestId("icon", hidden).props;
/** The group `react-native-svg` puts around the drawing, which paints it. */
const group = () => screen.getByTestId("icon", hidden).children[0];
const paint = () => {
  const element = group();
  if (!element || typeof element === "string") throw new Error("the icon is empty");
  return element.props;
};

afterEach(() => {
  mockScheme = "light";
  jest.restoreAllMocks();
});

test("every icon renders", async () => {
  const icons = allIcons();
  expect(icons.length).toBeGreaterThan(1800);
  await render(
    <>
      {icons.map(([name, Icon]) => (
        <Icon key={name} testID={name} />
      ))}
    </>
  );
  const broken = icons.filter(([name]) => screen.getByTestId(name, hidden).children.length === 0);
  expect(broken).toEqual([]);
}, 60_000);

test("size, stroke and ref reach the svg", async () => {
  const ref = createRef<Svg>();
  await render(<Bell ref={ref} testID="icon" size={16} strokeWidth={1.25} />);
  expect(icon()).toMatchObject({ width: 16, height: 16, vbWidth: 24, vbHeight: 24 });
  expect(paint()).toMatchObject({ strokeWidth: 1.25, fill: null });
  expect(ref.current).not.toBeNull();
});

test("the colour follows the system until the app sets one", async () => {
  await render(<Bell testID="icon" />);
  expect(icon()).toMatchObject({ color: "#000000", stroke: "#000000" });

  mockScheme = "dark";
  await render(<Bell testID="icon" />);
  expect(icon()).toMatchObject({ color: "#ffffff", stroke: "#ffffff" });

  await render(<Bell testID="icon" color="tomato" />);
  expect(icon()).toMatchObject({ color: "tomato", stroke: "tomato" });
});

test("an icon is hidden from screen readers until it has a name", async () => {
  await render(<Bell testID="icon" />);
  expect(icon()).toMatchObject({
    accessibilityElementsHidden: true,
    importantForAccessibility: "no-hide-descendants",
  });

  for (const name of [
    { title: "Alerts" },
    { accessibilityLabel: "Alerts" },
    { "aria-label": "Alerts" },
  ]) {
    await render(<Bell {...name} />);
    expect(screen.getByRole("image", { name: "Alerts" })).toBeTruthy();
  }
});

test.each([
  ["thin", 1],
  ["light", 1.5],
  ["regular", 2],
  ["bold", 2.5],
] as const)("%s only changes the stroke", async (variant, strokeWidth) => {
  await render(<Plain testID="icon" variant={variant} />);
  expect(paint()).toMatchObject({ strokeWidth, strokeLinecap: 1, strokeLinejoin: 1 });
});

test("filled paints its own drawing, and its open strokes stay open", async () => {
  await render(<Full testID="icon" variant="filled" color="tomato" />);
  expect(icon().fill).toBe("tomato");
  expect(screen.queryByTestId("regular", hidden)).toBeNull();
  // Only what is in `propList` is set; the rest comes from the group.
  expect(screen.getByTestId("filled", hidden).props.propList).toBeUndefined();
  expect(screen.getByTestId("open", hidden).props).toMatchObject({
    fill: null,
    propList: ["fill"],
  });
});

test("sharp has square ends, and duotone a layer behind the drawing", async () => {
  await render(<Full testID="icon" variant="sharp" />);
  expect(paint()).toMatchObject({ strokeLinecap: 2, strokeLinejoin: 0 });
  expect(screen.getByTestId("regular", hidden)).toBeTruthy();

  await render(<Full testID="icon" variant="duotone" toneOpacity={0.4} />);
  expect(screen.getByTestId("tone", hidden).parent?.props).toMatchObject({
    fillOpacity: 0.4,
    stroke: null,
  });
  expect(screen.getByTestId("regular", hidden)).toBeTruthy();
});

test("a style the icon does not have falls back to regular, with a warning", async () => {
  const warn = jest.spyOn(console, "warn").mockImplementation(() => {});
  await render(<Plain testID="icon" variant={"filled" as never} />);
  expect(icon().fill).toBe("none");
  expect(warn).toHaveBeenCalledWith('The "plain" icon has no "filled" style; showing "regular".');
});

/** Read by `pnpm native:typecheck`: each icon accepts only the styles it has. */
export const types = () => [
  <Plain key="1" variant="bold" />,
  <Full key="2" variant="filled" />,
  <Full key="3" variant="duotone" />,
  // @ts-expect-error -- it has no filled drawing
  <Plain key="4" variant="filled" />,
  // @ts-expect-error -- no icon has this style
  <Full key="5" variant="weight" />,
];
