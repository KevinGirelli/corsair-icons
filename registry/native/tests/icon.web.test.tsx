import { act } from "react";
import { createRoot, type Root } from "react-dom/client";

import { Bell } from "@/registry/native/components/icons/bell";
import { createIcon } from "@/registry/native/components/icons/icon";
import { allIcons } from "./all-icons";

let container: HTMLElement;
let root: Root;

beforeEach(() => {
  (globalThis as { IS_REACT_ACT_ENVIRONMENT?: boolean }).IS_REACT_ACT_ENVIRONMENT = true;
  // jsdom has no matchMedia, which react-native-web reads for dark mode.
  window.matchMedia = (media) =>
    ({ media, matches: false, addEventListener() {}, removeEventListener() {} }) as never;
  container = document.createElement("div");
  root = createRoot(container);
});

afterEach(() => act(() => root.unmount()));

test("every icon renders in a browser, without warnings", () => {
  const problems = [jest.spyOn(console, "error"), jest.spyOn(console, "warn")];
  const icons = allIcons();
  act(() =>
    root.render(
      <>
        {icons.map(([name, Icon]) => (
          <Icon key={name} />
        ))}
        <Bell title="Alerts" variant="bold" size={16} color="tomato" />
      </>
    )
  );
  expect(container.querySelectorAll("svg[aria-hidden=true]")).toHaveLength(icons.length);

  const named = container.querySelector('svg[role=img][aria-label="Alerts"]');
  expect(named?.getAttribute("stroke")).toBe("tomato");
  expect(named?.getAttribute("stroke-width")).toBe("2.5");
  expect(named?.getAttribute("width")).toBe("16");
  for (const spy of problems) expect(spy).not.toHaveBeenCalled();
});

test("the styles with a drawing of their own", () => {
  const Full = createIcon("full", { regular: <></>, sharp: true, tone: <></> });
  act(() => root.render(<Full variant="duotone" toneOpacity={0.4} color="tomato" />));
  const tone = container.querySelector("svg g");
  expect(tone?.getAttribute("fill")).toBe("tomato");
  expect(tone?.getAttribute("fill-opacity")).toBe("0.4");
});
