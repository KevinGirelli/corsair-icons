import { act, fireEvent, render } from "@testing-library/react";
import { createRef } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { afterEach, beforeEach, expect, test, vi } from "vitest";

import {
  ARCHETYPES,
  createAnimatedIcon,
  SWING_DEGREES,
  type IconArchetype,
  type Measure,
} from "@/registry/default/components/icons/animated/icon";
import { Bell as StaticBell } from "@/registry/default/components/icons/bell";
import { createIcon } from "@/registry/default/components/icons/icon";

// jsdom has no Web Animations, IntersectionObserver or matchMedia: these
// stand in for them and keep what the icon asked for.

class FakeAnimation {
  playState: "running" | "paused" | "finished" | "idle" = "running";
  playbackRate = 1;
  finished!: Promise<FakeAnimation>;
  private settle!: { resolve: () => void; reject: (error: unknown) => void };

  readonly target: Element;
  readonly keyframes: Keyframe[];
  readonly options: KeyframeAnimationOptions;

  constructor(target: Element, keyframes: Keyframe[], options: KeyframeAnimationOptions) {
    this.target = target;
    this.keyframes = keyframes;
    this.options = options;
    this.renew();
  }

  private renew() {
    this.finished = new Promise<FakeAnimation>((resolve, reject) => {
      this.settle = { resolve: () => resolve(this), reject };
    });
    this.finished.catch(() => {});
  }

  play() {
    if (this.playState === "finished" || this.playState === "idle") this.renew();
    this.playState = "running";
  }
  pause() {
    this.playState = "paused";
  }
  cancel() {
    this.playState = "idle";
    this.settle.reject(new DOMException("cancelled", "AbortError"));
    this.renew();
  }
  finish() {
    this.playState = "finished";
    this.settle.resolve();
  }
}

class FakeQuery extends EventTarget {
  matches = false;
  readonly media = "(prefers-reduced-motion: reduce)";
}

let animations: FakeAnimation[] = [];
let query: FakeQuery;
let seen: ((entries: { isIntersecting: boolean }[]) => void)[] = [];

beforeEach(() => {
  animations = [];
  seen = [];
  query = new FakeQuery();
  Element.prototype.animate = function (
    this: Element,
    keyframes: Keyframe[] | PropertyIndexedKeyframes | null,
    options?: number | KeyframeAnimationOptions
  ) {
    const timing = typeof options === "number" ? { duration: options } : (options ?? {});
    // As a browser does with an easing it cannot parse.
    if (timing.easing === "not-an-easing") throw new TypeError("Invalid easing");
    const frames = Array.isArray(keyframes) ? keyframes : [];
    if (frames.some((frame) => frame.easing === "not-an-easing")) {
      throw new TypeError("Invalid easing");
    }
    const animation = new FakeAnimation(this, keyframes as Keyframe[], timing);
    animations.push(animation);
    return animation as unknown as Animation;
  };
  vi.stubGlobal("matchMedia", () => query);
  vi.stubGlobal(
    "IntersectionObserver",
    class {
      constructor(callback: (entries: { isIntersecting: boolean }[]) => void) {
        seen.push(callback);
      }
      observe() {}
      disconnect() {}
    }
  );
});

afterEach(() => {
  delete (Element.prototype as Partial<Element>).animate;
  vi.unstubAllGlobals();
});

/** Lets the promises of finished animations run. */
const settle = () => act(async () => {});

const Bell = createAnimatedIcon(StaticBell, { archetype: "swing", origin: [12, 3] });

const STATIC_BOX = createIcon("box", {
  regular: (
    <>
      <path data-testid="lid" d="M3 7h18" />
      <path data-testid="body" d="M5 7v13h14V7" />
      <path data-testid="slot" d="M10 12h4" />
    </>
  ),
  filled: <path d="M3 7h18v13H3z" />,
});
const Box = createAnimatedIcon(STATIC_BOX, { archetype: "open", origin: [3, 7], parts: [0] });
const List = createAnimatedIcon(STATIC_BOX, { archetype: "appear", parts: [0, 1, 2] });
const Arrow = createAnimatedIcon(StaticBell, { archetype: "shift", direction: "left" });

const svgOf = (container: HTMLElement) => {
  const svg = container.querySelector("svg");
  if (!svg) throw new Error("no svg");
  return svg;
};

const MEASURES: Measure[] = [
  { distance: 2, unit: (grid) => `${(grid / 24) * 100}%`, direction: "right", pivot: false },
  { distance: 2, unit: (grid) => `${grid}px`, direction: "up", pivot: true },
  { distance: 2, unit: (grid) => `${grid}px`, direction: "down", pivot: false },
];

test("every archetype moves only transform and opacity, within the time limits", () => {
  for (const [name, archetype] of Object.entries(ARCHETYPES)) {
    expect(archetype.duration, name).toBeGreaterThanOrEqual(150);
    expect(archetype.duration, name).toBeLessThanOrEqual(600);
    expect(archetype.cycle, name).toBeGreaterThanOrEqual(800);
    expect(archetype.cycle, name).toBeLessThanOrEqual(2000);
    for (const measure of MEASURES) {
      const frames = [
        ...archetype.run(measure),
        ...(archetype.pose ? [archetype.pose(measure)] : []),
      ];
      for (const frame of frames) {
        const moved = Object.keys(frame).filter((key) => key !== "offset");
        expect(
          moved.every((key) => key === "transform" || key === "opacity"),
          name
        ).toBe(true);
      }
    }
  }
});

test("a run starts and ends where the static icon is, except appear", () => {
  // A full turn looks the same as no turn.
  const still = /^(rotate\((0|360)deg\)|scale\(1\)|translate\(0, 0\))$/;
  for (const name of Object.keys(ARCHETYPES) as IconArchetype[]) {
    for (const measure of MEASURES) {
      const frames = ARCHETYPES[name].run(measure);
      const last = frames[frames.length - 1];
      if (name === "appear") {
        expect(last).toEqual({ transform: "scale(1)", opacity: 1 });
        continue;
      }
      expect(frames[0]?.transform, name).toMatch(still);
      expect(last?.transform, name).toMatch(still);
    }
  }
});

test("swing tilts 8 degrees and shift moves 2 units, the limits of the spec", () => {
  expect(SWING_DEGREES).toBe(8);
  const frames = ARCHETYPES.swing.run(MEASURES[0] as Measure).map((frame) => frame.transform);
  expect(frames).toContain("rotate(8deg)");
  expect(frames).toContain("rotate(-8deg)");
  expect(ARCHETYPES.shift.pose?.(MEASURES[0] as Measure)).toEqual({
    transform: "translate(8.333333333333332%, 0%)",
  });
});

test("without animate it is the static icon", () => {
  const html = renderToStaticMarkup(<StaticBell size={16} title="Alerts" />);
  expect(renderToStaticMarkup(<Bell size={16} title="Alerts" />)).toBe(html);
  expect(renderToStaticMarkup(<Bell size={16} title="Alerts" animate={false} />)).toBe(html);
  render(<Bell />);
  expect(animations).toHaveLength(0);
});

test("the props of the static icon still work, and the state is in the DOM", () => {
  const ref = createRef<SVGSVGElement>();
  const { container } = render(
    <Bell
      ref={ref}
      animate={["hover", "focus"]}
      size={20}
      variant="bold"
      title="Alerts"
      className="x"
    />
  );
  const svg = svgOf(container);
  expect(ref.current).toBe(svg);
  expect(svg.getAttribute("width")).toBe("20");
  expect(svg.getAttribute("stroke-width")).toBe("2.5");
  expect(svg.getAttribute("role")).toBe("img");
  expect(svg.getAttribute("class")).toBe("x");
  expect(svg.getAttribute("data-slot")).toBe("icon");
  expect(svg.getAttribute("data-icon")).toBe("bell");
  expect(svg.getAttribute("data-animate")).toBe("focus hover");
  expect(svg.getAttribute("data-state")).toBe("idle");
  expect(svg.style.overflow).toBe("visible");
  // The pivot of swing: the middle of the top of the drawing.
  expect(svg.style.transformOrigin).toBe("50% 12.5%");
  expect(svg.hasAttribute("tabindex")).toBe(false);
});

test("hover on the control runs once at a time and reports the end", async () => {
  const done = vi.fn();
  const { container } = render(
    <button type="button">
      <Bell animate="hover" onAnimationComplete={done} />
      Alerts
    </button>
  );
  const svg = svgOf(container);
  const button = container.querySelector("button") as HTMLButtonElement;

  fireEvent.pointerEnter(button, { pointerType: "mouse" });
  expect(animations).toHaveLength(1);
  expect(animations[0]?.target).toBe(svg);
  expect(animations[0]?.options.duration).toBe(500);
  expect(svg.getAttribute("data-state")).toBe("running");

  // A second trigger in the middle is dropped, not queued.
  fireEvent.pointerEnter(button, { pointerType: "mouse" });
  fireEvent.pointerLeave(button, { pointerType: "mouse" });
  expect(animations).toHaveLength(1);
  expect(animations[0]?.playState).toBe("running");

  animations[0]?.finish();
  await settle();
  expect(svg.getAttribute("data-state")).toBe("idle");
  expect(done).toHaveBeenCalledTimes(1);

  fireEvent.pointerEnter(button, { pointerType: "pen" });
  expect(animations).toHaveLength(2);
});

test("a finger does not hover", () => {
  const { container } = render(
    <button type="button" aria-label="Alerts">
      <Bell animate="hover" />
    </button>
  );
  fireEvent.pointerEnter(container.querySelector("button") as HTMLElement, {
    pointerType: "touch",
  });
  expect(animations).toHaveLength(0);
});

test("click and focus run on the control", async () => {
  const { container } = render(
    <a href="#alerts">
      <Bell animate={["click", "focus"]} />
      Alerts
    </a>
  );
  const link = container.querySelector("a") as HTMLAnchorElement;

  fireEvent.click(link);
  expect(animations).toHaveLength(1);
  animations[0]?.finish();
  await settle();

  // Focus that comes with a mouse click is not visible focus.
  const visible = vi.spyOn(link, "matches").mockReturnValue(false);
  fireEvent.focusIn(link);
  expect(animations).toHaveLength(1);
  visible.mockReturnValue(true);
  fireEvent.focusIn(link);
  expect(animations).toHaveLength(2);
  expect(visible).toHaveBeenCalledWith(":focus-visible");
});

test("an icon outside a control reacts to the pointer on itself", () => {
  const { container } = render(<Bell animate="hover" />);
  fireEvent.pointerEnter(svgOf(container), { pointerType: "mouse" });
  expect(animations).toHaveLength(1);
});

test("with reduced motion nothing moves, and active shows its end state at once", () => {
  query.matches = true;
  const { container, rerender } = render(
    <button type="button" aria-label="Alerts">
      <Bell animate={["hover", "active"]} active={false} />
    </button>
  );
  const svg = svgOf(container);
  fireEvent.pointerEnter(container.querySelector("button") as HTMLElement, {
    pointerType: "mouse",
  });
  rerender(
    <button type="button" aria-label="Alerts">
      <Bell animate={["hover", "active"]} active />
    </button>
  );
  expect(animations).toHaveLength(0);
  expect(svg.style.transform).toBe(`rotate(${SWING_DEGREES}deg)`);
  rerender(
    <button type="button" aria-label="Alerts">
      <Bell animate={["hover", "active"]} active={false} />
    </button>
  );
  expect(svg.style.transform).toBe("");
  expect(animations).toHaveLength(0);
});

test("reduced motion turned on with the page open stops a loop at once", () => {
  render(<Bell animate="loop" />);
  expect(animations).toHaveLength(1);
  query.matches = true;
  act(() => {
    query.dispatchEvent(new Event("change"));
  });
  expect(animations[0]?.playState).toBe("idle");
});

test("loop repeats only while it is on screen and the tab is shown", () => {
  const done = vi.fn();
  render(<Bell animate="loop" onAnimationComplete={done} />);
  const [loop] = animations;
  expect(loop?.options.iterations).toBe(Infinity);
  expect(loop?.options.duration).toBe(ARCHETYPES.swing.cycle);
  // Nothing moves before the observer says where the icon is.
  expect(loop?.playState).toBe("paused");

  const report = seen[0];
  if (!report) throw new Error("the loop does not watch the screen");
  act(() => report([{ isIntersecting: true }]));
  expect(loop?.playState).toBe("running");
  act(() => report([{ isIntersecting: false }]));
  expect(loop?.playState).toBe("paused");
  act(() => report([{ isIntersecting: true }]));
  expect(loop?.playState).toBe("running");

  const hidden = vi.spyOn(document, "visibilityState", "get").mockReturnValue("hidden");
  act(() => {
    document.dispatchEvent(new Event("visibilitychange"));
  });
  expect(loop?.playState).toBe("paused");
  hidden.mockReturnValue("visible");
  act(() => {
    document.dispatchEvent(new Event("visibilitychange"));
  });
  expect(loop?.playState).toBe("running");
  expect(done).not.toHaveBeenCalled();
});

test("active goes to the end state, and turns back from where it is", async () => {
  const done = vi.fn();
  const { rerender } = render(<Bell animate="active" active={false} onAnimationComplete={done} />);
  expect(animations).toHaveLength(0);

  rerender(<Bell animate="active" active onAnimationComplete={done} />);
  const [hold] = animations;
  expect(hold?.keyframes.at(-1)).toEqual({ transform: `rotate(${SWING_DEGREES}deg)` });
  expect(hold?.options.fill).toBe("both");
  expect(hold?.playbackRate).toBe(1);

  // Back in the middle: the same animation runs backwards.
  rerender(<Bell animate="active" active={false} onAnimationComplete={done} />);
  expect(animations).toHaveLength(1);
  expect(hold?.playbackRate).toBe(-1);

  hold?.finish();
  await settle();
  expect(done).toHaveBeenCalledTimes(1);
});

test("held in the end state of active, hover does not jump back to the static icon", () => {
  const { container } = render(<Bell animate={["active", "hover"]} active />);
  fireEvent.pointerEnter(svgOf(container), { pointerType: "mouse" });
  expect(animations).toHaveLength(0);
  expect(svgOf(container).style.transform).toBe(`rotate(${SWING_DEGREES}deg)`);
});

test("an easing the browser does not know falls back to the easing of the archetype", () => {
  const style = { ["--icon-ease" as string]: "not-an-easing" };
  render(<Bell animate="loop" style={style} />);
  expect(animations[0]?.options.easing).toBe(ARCHETYPES.swing.easing);

  const { container } = render(<Bell animate="hover" style={style} />);
  fireEvent.pointerEnter(svgOf(container), { pointerType: "mouse" });
  expect(animations).toHaveLength(2);
  expect(animations[1]?.options.easing).toBe(ARCHETYPES.swing.easing);
});

test("already active when it mounts: the end state shows without movement", () => {
  const { container } = render(<Bell animate="active" active />);
  expect(animations).toHaveLength(0);
  expect(svgOf(container).style.transform).toBe(`rotate(${SWING_DEGREES}deg)`);
});

test("open turns the marked part on its pivot", () => {
  const { container, getByTestId } = render(
    <button type="button" aria-label="Open">
      <Box animate="click" />
    </button>
  );
  const lid = getByTestId("lid");
  expect(lid.style.transformBox).toBe("view-box");
  expect(lid.style.transformOrigin).toBe("3px 7px");
  fireEvent.click(container.querySelector("button") as HTMLElement);
  expect(animations).toHaveLength(1);
  expect(animations[0]?.target).toBe(lid);
  expect(animations[0]?.keyframes[1]).toEqual({ transform: "rotate(-20deg)" });
});

test("open falls back to pulse where the parts do not line up", () => {
  const { container } = render(
    <button type="button" aria-label="Open">
      <Box animate="click" variant="filled" />
    </button>
  );
  fireEvent.click(container.querySelector("button") as HTMLElement);
  expect(animations[0]?.target).toBe(svgOf(container));
  expect(animations[0]?.keyframes[1]).toEqual({ transform: "scale(1.12)" });
});

test("appear brings the parts in one after another", () => {
  const { container } = render(
    <button type="button" aria-label="List">
      <List animate="click" />
    </button>
  );
  fireEvent.click(container.querySelector("button") as HTMLElement);
  expect(animations.map((animation) => animation.options.delay)).toEqual([0, 100, 200]);
  expect(animations.every((animation) => animation.options.fill === "backwards")).toBe(true);
});

test("shift moves toward the direction of the icon", () => {
  const { container } = render(<Arrow animate="hover" />);
  fireEvent.pointerEnter(svgOf(container), { pointerType: "mouse" });
  expect(animations[0]?.keyframes[1]).toEqual({ transform: "translate(-8.333333333333332%, 0%)" });
});

test("a diagonal shift moves the same distance on both axes", () => {
  const measure = { ...MEASURES[0], direction: "up-right" } as Measure;
  const side = (2 * Math.SQRT1_2 * 100) / 24;
  expect(ARCHETYPES.shift.pose?.(measure)).toEqual({
    transform: `translate(${side}%, ${-side}%)`,
  });
  const parts = { ...MEASURES[2], direction: "down-left" } as Measure;
  expect(ARCHETYPES.open.pose?.(parts)).toEqual({
    transform: `translate(${-2 * Math.SQRT1_2}px, ${2 * Math.SQRT1_2}px)`,
  });
});

test("the duration token is read and kept within the limits", () => {
  const { container, rerender } = render(
    <Bell animate="hover" style={{ ["--icon-duration" as string]: "450ms" }} />
  );
  fireEvent.pointerEnter(svgOf(container), { pointerType: "mouse" });
  expect(animations[0]?.options.duration).toBe(450);
  animations[0]?.cancel();

  rerender(<Bell animate="click" style={{ ["--icon-duration" as string]: "5s" }} />);
  fireEvent.click(svgOf(container));
  expect(animations.at(-1)?.options.duration).toBe(600);
});

test("no scroll listeners, and nothing left after unmount", () => {
  const onWindow = vi.spyOn(window, "addEventListener");
  const onDocument = vi.spyOn(document, "addEventListener");
  const { container, unmount } = render(
    <button type="button" aria-label="Alerts">
      <Bell animate={["hover", "click", "focus", "loop", "active"]} />
    </button>
  );
  const types = [...onWindow.mock.calls, ...onDocument.mock.calls].map(([type]) => type);
  expect(types).not.toContain("scroll");

  const button = container.querySelector("button") as HTMLElement;
  const svg = svgOf(container);
  unmount();
  expect(animations.every((animation) => animation.playState === "idle")).toBe(true);
  expect(svg.style.transformOrigin).toBe("");
  fireEvent.pointerEnter(button, { pointerType: "mouse" });
  expect(animations).toHaveLength(1);
});

test("the animated icon takes the same variants as the static one", () => {
  // Types only: the checker fails here if a prop is missing.
  const element = <Bell animate="hover" variant="duotone" strokeWidth={1.5} size="1em" />;
  // @ts-expect-error The box has no duotone drawing.
  const wrong = <Box animate="hover" variant="duotone" />;
  expect([element, wrong]).toHaveLength(2);
});

/** One part of the drawing of this render, by its test id. */
const partOf = (container: HTMLElement, id: string) => {
  const element = container.querySelector<SVGElement>(`[data-testid="${id}"]`);
  if (!element) throw new Error(`no ${id}`);
  return element;
};

const Stamp = createAnimatedIcon(STATIC_BOX, {
  archetype: "custom",
  duration: 400,
  easing: "ease-out",
  cycle: 1200,
  tracks: [
    {
      parts: [0],
      origin: [3, 7],
      run: [
        { transform: "translate(0px, -2px) rotate(0deg) scale(1)", opacity: 1, offset: 0 },
        { transform: "translate(0px, 0px) rotate(0deg) scale(1)", opacity: 1, offset: 1 },
      ],
      pose: { transform: "translate(0px, -1px) rotate(0deg) scale(1)", opacity: 0.5 },
    },
    {
      parts: [2],
      origin: "center",
      run: [
        { transform: "translate(0px, 0px) rotate(0deg) scale(0.5)", opacity: 0, offset: 0 },
        { transform: "translate(0px, 0px) rotate(0deg) scale(0.5)", opacity: 0, offset: 0.5 },
        { transform: "translate(0px, 0px) rotate(0deg) scale(1)", opacity: 1, offset: 1 },
      ],
      pose: { transform: "translate(0px, 0px) rotate(0deg) scale(1)", opacity: 1 },
    },
  ],
});

test("custom: each track moves its parts on its pivot, with the easing between frames", () => {
  const { container } = render(<Stamp animate="hover" />);
  const svg = svgOf(container);
  const lid = partOf(container, "lid");
  const slot = partOf(container, "slot");
  expect(lid.style.transformBox).toBe("view-box");
  expect(lid.style.transformOrigin).toBe("3px 7px");
  expect(slot.style.transformBox).toBe("fill-box");
  expect(slot.style.transformOrigin).toBe("center");
  fireEvent.pointerEnter(svg, { pointerType: "mouse" });
  expect(animations.map(({ target }) => target)).toEqual([lid, slot]);
  for (const animation of animations) {
    expect(animation.options).toMatchObject({ duration: 400, easing: "linear", fill: "backwards" });
    expect(animation.options.delay).toBe(0);
    expect(animation.keyframes.every((frame) => frame.easing === "ease-out")).toBe(true);
  }
  expect(animations[1]?.keyframes.map(({ offset }) => offset)).toEqual([0, 0.5, 1]);
});

test("custom: a whole-icon track turns the svg on its pivot, in percent of the icon", () => {
  const Turn = createAnimatedIcon(StaticBell, {
    archetype: "custom",
    duration: 300,
    easing: "ease-in-out",
    cycle: 900,
    tracks: [
      {
        origin: [12, 3],
        run: [
          { transform: "translate(0%, 0%) rotate(-90deg) scale(1)", opacity: 1, offset: 0 },
          { transform: "translate(0%, 0%) rotate(0deg) scale(1)", opacity: 1, offset: 1 },
        ],
      },
    ],
  });
  const { container } = render(<Turn animate="loop" />);
  const svg = svgOf(container);
  expect(svg.style.transformOrigin).toBe("50% 12.5%");
  expect(animations).toHaveLength(1);
  expect(animations[0]?.target).toBe(svg);
  expect(animations[0]?.options).toMatchObject({ duration: 900, iterations: Infinity });
});

test("custom: active goes to the pose of each track, opacity too, and back", async () => {
  const { container, rerender } = render(<Stamp animate="active" active={false} />);
  rerender(<Stamp animate="active" active />);
  expect(animations.map(({ keyframes }) => keyframes)).toEqual([
    [
      { transform: "translate(0px, 0px) rotate(0deg) scale(1)", opacity: 1, easing: "ease-out" },
      { transform: "translate(0px, -1px) rotate(0deg) scale(1)", opacity: 0.5, easing: "ease-out" },
    ],
    [
      { transform: "translate(0px, 0px) rotate(0deg) scale(1)", opacity: 1, easing: "ease-out" },
      { transform: "translate(0px, 0px) rotate(0deg) scale(1)", opacity: 1, easing: "ease-out" },
    ],
  ]);
  expect(svgOf(container).getAttribute("data-state")).toBe("running");
  for (const animation of animations) animation.finish();
  await settle();
  expect(svgOf(container).getAttribute("data-state")).toBe("idle");

  // Mounted active: the pose shows at once, without movement.
  const mounted = render(<Stamp animate="active" active />);
  const lid = partOf(mounted.container, "lid");
  expect(lid.style.transform).toBe("translate(0px, -1px) rotate(0deg) scale(1)");
  expect(lid.style.opacity).toBe("0.5");
  mounted.rerender(<Stamp animate="active" active={false} />);
  expect(animations.at(-1)?.playbackRate).toBe(-1);
  mounted.unmount();
  expect(lid.style.opacity).toBe("");
  expect(lid.style.transform).toBe("");
});

test("custom: a typo in --icon-ease falls back to the easing of the icon", () => {
  const { container } = render(
    <Stamp animate="click" style={{ ["--icon-ease" as string]: "not-an-easing" }} />
  );
  fireEvent.click(svgOf(container));
  expect(animations).toHaveLength(2);
  expect(animations[0]?.keyframes.every((frame) => frame.easing === "ease-out")).toBe(true);
});

test("custom: in a style whose parts do not line up, an icon that moves parts pulses", () => {
  const { container } = render(<Stamp animate="click" variant="filled" />);
  const svg = svgOf(container);
  fireEvent.click(svg);
  expect(animations).toHaveLength(1);
  expect(animations[0]?.target).toBe(svg);
  expect(animations[0]?.keyframes.map(({ transform }) => transform)).toContain("scale(1.12)");
});

test("custom: reduced motion moves nothing", () => {
  query.matches = true;
  const { container } = render(<Stamp animate={["click", "loop"]} />);
  fireEvent.click(svgOf(container));
  expect(animations).toHaveLength(0);
});
