import { act, cleanup, fireEvent, render } from "@testing-library/react";
import { createRef } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { afterEach, beforeEach, expect, test, vi } from "vitest";

import {
  createAnimatedIcon,
  iconLoopsPaused,
  setIconLoops,
  springEasing,
  subscribeIconLoops,
  type IconMotion,
} from "@/registry/default/components/icons/animated/icon";
import { springPoints, SPRINGS } from "../scripts/lib/choreography.ts";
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
  // Without vitest globals, Testing Library does not unmount by itself.
  cleanup();
  delete (Element.prototype as Partial<Element>).animate;
  vi.unstubAllGlobals();
});

/** Lets the promises of finished animations run. */
const settle = () => act(async () => {});

/** A bell that swings from the top: the whole icon, in frames of the grid. */
const SWING: IconMotion = {
  duration: 500,
  easing: "ease-in-out",
  cycle: 1500,
  tracks: [
    {
      origin: [12, 3],
      run: [[0], [0.25, 0, 0, 8], [0.75, 0, 0, -8], [1]],
      pose: [1, 0, 0, 8],
    },
  ],
};
const Bell = createAnimatedIcon(StaticBell, SWING);
/** Where the swing stays with `active`. */
const TILT = "translate(0%, 0%) rotate(8deg) scale(1, 1)";
/** The same, as the style of the element writes it back. */
const TILTED = "translate(0%, 0%) rotate(8deg) scale(1)";

const STATIC_BOX = createIcon("box", {
  regular: (
    <>
      <path data-testid="lid" d="M3 7h18" />
      <path data-testid="body" d="M5 7v13h14V7" />
      <path data-testid="slot" d="M10 12h4" />
    </>
  ),
  filled: <path d="M3 7h18v13H3z" />,
  tone: <path data-testid="tone" d="M5 7v13h14V7z" />,
});

const Stamp = createAnimatedIcon(STATIC_BOX, {
  duration: 400,
  easing: "ease-out",
  cycle: 1200,
  tracks: [
    {
      parts: [0],
      origin: [3, 7],
      run: [[0, 0, -2], [1]],
      pose: [1, 0, -1, 0, 1, 1, 0.5],
    },
    {
      parts: [2],
      origin: "center",
      run: [[0, 0, 0, 0, 0.5, 0.5, 0], [0.5, 0, 0, 0, 0.5, 0.5, 0], [1]],
      pose: [1],
    },
  ],
  // The filled box is one shape: the lid and the slot are not there.
  still: ["filled"],
  tone: [1],
});

const svgOf = (container: HTMLElement) => {
  const svg = container.querySelector("svg");
  if (!svg) throw new Error("no svg");
  return svg;
};

/** One part of the drawing of this render, by its test id. */
const partOf = (container: HTMLElement, id: string) => {
  const element = container.querySelector<SVGElement>(`[data-testid="${id}"]`);
  if (!element) throw new Error(`no ${id}`);
  return element;
};

test("a frame is a transform and an opacity, with the values left out at rest", () => {
  const { container } = render(<Bell animate="hover" />);
  fireEvent.pointerEnter(svgOf(container), { pointerType: "mouse" });
  expect(animations[0]?.keyframes).toEqual([
    {
      transform: "translate(0%, 0%) rotate(0deg) scale(1, 1)",
      opacity: 1,
      offset: 0,
      easing: "ease-in-out",
    },
    { transform: TILT, opacity: 1, offset: 0.25, easing: "ease-in-out" },
    {
      transform: "translate(0%, 0%) rotate(-8deg) scale(1, 1)",
      opacity: 1,
      offset: 0.75,
      easing: "ease-in-out",
    },
    {
      transform: "translate(0%, 0%) rotate(0deg) scale(1, 1)",
      opacity: 1,
      offset: 1,
      easing: "ease-in-out",
    },
  ]);
  for (const frame of animations[0]?.keyframes ?? []) {
    const moved = Object.keys(frame).filter((key) => key !== "offset" && key !== "easing");
    expect(moved.sort()).toEqual(["opacity", "transform"]);
  }
});

test("the whole icon moves in percent of its size; a part moves on the grid", () => {
  const Nudge = createAnimatedIcon(StaticBell, {
    ...SWING,
    tracks: [{ run: [[0], [0.5, 2, -1, 0, 1.1], [1]] }],
  });
  const { container } = render(<Nudge animate="hover" />);
  fireEvent.pointerEnter(svgOf(container), { pointerType: "mouse" });
  expect(animations[0]?.keyframes[1]?.transform).toBe(
    "translate(8.333333333333332%, -4.166666666666666%) rotate(0deg) scale(1.1, 1.1)"
  );

  const lid = render(<Stamp animate="click" />);
  fireEvent.click(svgOf(lid.container));
  expect(animations[1]?.keyframes[0]?.transform).toBe(
    "translate(0px, -2px) rotate(0deg) scale(1, 1)"
  );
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
  expect(svg.style.transform).toBe(TILTED);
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

test("setIconLoops stops every loop at the static icon and starts them again together", () => {
  const heard: boolean[] = [];
  const stop = subscribeIconLoops((paused) => heard.push(paused));
  try {
    render(
      <>
        <Bell animate="loop" />
        <Bell animate={["loop", "click"]} />
        <Bell animate="hover" />
      </>
    );
    expect(animations).toHaveLength(2);
    const [first, second] = animations;
    act(() => setIconLoops(true));
    expect(iconLoopsPaused()).toBe(true);
    expect([first?.playState, second?.playState]).toEqual(["idle", "idle"]);
    // Calling it again changes nothing, and tells no one.
    act(() => setIconLoops(true));
    expect(heard).toEqual([true]);

    // An icon mounted while they are stopped does not start.
    const later = render(<Bell animate="loop" />);
    expect(animations).toHaveLength(2);
    expect(svgOf(later.container).getAttribute("data-state")).toBe("idle");

    act(() => setIconLoops(false));
    expect(heard).toEqual([true, false]);
    // Three loops, started again from the beginning, at once.
    expect(animations.slice(2)).toHaveLength(3);
    expect(
      animations.slice(2).every((animation) => animation.options.iterations === Infinity)
    ).toBe(true);
  } finally {
    act(() => setIconLoops(false));
    stop();
  }
  act(() => setIconLoops(true));
  expect(heard).toEqual([true, false]);
  act(() => setIconLoops(false));
});

test("with the loops stopped, the other triggers still play", () => {
  act(() => setIconLoops(true));
  try {
    const hover = render(<Bell animate="hover" />);
    fireEvent.pointerEnter(svgOf(hover.container), { pointerType: "mouse" });
    expect(animations).toHaveLength(1);
    // The same icon, with its loop stopped, still answers the click with one run.
    const click = render(<Bell animate={["loop", "click"]} />);
    fireEvent.click(svgOf(click.container));
    expect(animations).toHaveLength(2);
    expect(animations.map(({ options }) => options.iterations)).toEqual([undefined, undefined]);
    expect(animations.map(({ playState }) => playState)).toEqual(["running", "running"]);
  } finally {
    act(() => setIconLoops(false));
  }
});

test("a listener removed or turned over by another one hears only what is true", () => {
  const heard: string[] = [];
  const stops = [
    subscribeIconLoops((paused) => {
      heard.push(`first ${paused}`);
      stops[1]?.();
      if (paused) setIconLoops(false);
    }),
    subscribeIconLoops((paused) => heard.push(`removed ${paused}`)),
    subscribeIconLoops((paused) => heard.push(`last ${paused}`)),
  ];
  try {
    setIconLoops(true);
    expect(iconLoopsPaused()).toBe(false);
    expect(heard).not.toContain("removed true");
    expect(heard).not.toContain("removed false");
    expect(heard).not.toContain("last true");
    expect(heard.at(-1)).toBe("last false");
  } finally {
    for (const stop of stops) stop();
    setIconLoops(false);
  }
});

test("an icon with loop and active keeps its pose, and loops again when it comes back", async () => {
  const live = () => animations.filter(({ playState }) => playState !== "idle");
  const loops = () => live().filter(({ options }) => options.iterations === Infinity);
  const { container, rerender } = render(<Bell animate={["loop", "active"]} active={false} />);
  expect(loops()).toHaveLength(1);

  rerender(<Bell animate={["loop", "active"]} active />);
  // The loop gives way to the pose, and pausing or resuming the page leaves it there.
  expect(loops()).toHaveLength(0);
  const [hold] = live();
  act(() => hold?.finish());
  await settle();
  act(() => setIconLoops(true));
  act(() => setIconLoops(false));
  expect(live()).toEqual([hold]);

  rerender(<Bell animate={["loop", "active"]} active={false} />);
  // Still on its way back: the loop waits for it.
  act(() => setIconLoops(true));
  act(() => setIconLoops(false));
  expect(loops()).toHaveLength(0);
  act(() => hold?.finish());
  await settle();
  expect(live()).toEqual(loops());
  expect(loops()).toHaveLength(1);
  expect(svgOf(container).getAttribute("data-state")).toBe("running");
});

test("mounted active, an icon with loop shows its pose and does not loop", () => {
  const { container } = render(<Bell animate={["loop", "active"]} active />);
  expect(animations.filter(({ playState }) => playState !== "idle")).toHaveLength(0);
  expect(svgOf(container).style.transform).toBe(TILTED);
  act(() => setIconLoops(true));
  act(() => setIconLoops(false));
  expect(animations.filter(({ playState }) => playState !== "idle")).toHaveLength(0);
});

test("with the loops stopped, reduced motion turned off does not start them", () => {
  render(<Bell animate="loop" />);
  query.matches = true;
  act(() => {
    query.dispatchEvent(new Event("change"));
    setIconLoops(true);
  });
  query.matches = false;
  act(() => {
    query.dispatchEvent(new Event("change"));
  });
  expect(animations.filter((animation) => animation.playState !== "idle")).toHaveLength(0);
  act(() => setIconLoops(false));
  expect(animations.at(-1)?.playState).not.toBe("idle");
});

test("loop repeats only while it is on screen and the tab is shown", () => {
  const done = vi.fn();
  render(<Bell animate="loop" onAnimationComplete={done} />);
  const [loop] = animations;
  expect(loop?.options.iterations).toBe(Infinity);
  expect(loop?.options.duration).toBe(SWING.cycle);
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
  expect(hold?.keyframes.at(-1)).toEqual({ transform: TILT, opacity: 1, easing: "ease-in-out" });
  expect(hold?.options.fill).toBe("both");
  expect(hold?.playbackRate).toBe(1);

  // Back in the middle: the same animation runs backwards.
  rerender(<Bell animate="active" active={false} onAnimationComplete={done} />);
  expect(animations).toHaveLength(1);
  expect(hold?.playbackRate).toBe(-1);

  hold?.finish();
  await settle();
  expect(done).toHaveBeenCalledTimes(1);
  // At rest nothing is held over the static icon; the next turn starts from it.
  expect(hold?.playState).toBe("idle");
  rerender(<Bell animate="active" active onAnimationComplete={done} />);
  expect(animations).toHaveLength(2);
  expect(animations[1]?.playbackRate).toBe(1);
});

test("held in the end state of active, hover does not jump back to the static icon", () => {
  const { container } = render(<Bell animate={["active", "hover"]} active />);
  fireEvent.pointerEnter(svgOf(container), { pointerType: "mouse" });
  expect(animations).toHaveLength(0);
  expect(svgOf(container).style.transform).toBe(TILTED);
});

test("an easing the browser does not know falls back to the easing of the icon", () => {
  const style = { ["--icon-ease" as string]: "not-an-easing" };
  render(<Bell animate="loop" style={style} />);
  expect(animations[0]?.keyframes.every((frame) => frame.easing === SWING.easing)).toBe(true);

  const { container } = render(<Bell animate="hover" style={style} />);
  fireEvent.pointerEnter(svgOf(container), { pointerType: "mouse" });
  expect(animations).toHaveLength(2);
  expect(animations[1]?.keyframes.every((frame) => frame.easing === SWING.easing)).toBe(true);
});

test("already active when it mounts: the end state shows without movement", () => {
  const { container } = render(<Bell animate="active" active />);
  expect(animations).toHaveLength(0);
  expect(svgOf(container).style.transform).toBe(TILTED);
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
  expect(animations.at(-1)?.options.duration).toBe(1600);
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
  // @ts-expect-error The box has no sharp drawing.
  const wrong = <Stamp animate="hover" variant="sharp" />;
  expect([element, wrong]).toHaveLength(2);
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
    expect(animation.keyframes.every((frame) => frame.easing === "ease-out")).toBe(true);
  }
  expect(animations[1]?.keyframes.map(({ offset }) => offset)).toEqual([0, 0.5, 1]);
});

test("custom: a whole-icon track turns the svg on its pivot, in percent of the icon", () => {
  const Turn = createAnimatedIcon(StaticBell, {
    duration: 300,
    easing: "ease-in-out",
    cycle: 900,
    tracks: [{ origin: [12, 3], run: [[0, 0, 0, -90], [1]] }],
  });
  const { container } = render(<Turn animate="loop" />);
  const svg = svgOf(container);
  expect(svg.style.transformOrigin).toBe("50% 12.5%");
  expect(animations).toHaveLength(1);
  expect(animations[0]?.target).toBe(svg);
  expect(animations[0]?.options).toMatchObject({ duration: 900, iterations: Infinity });
  expect(animations[0]?.keyframes[0]?.transform).toBe(
    "translate(0%, 0%) rotate(-90deg) scale(1, 1)"
  );
});

/** A part at rest. */
const REST = "translate(0px, 0px) rotate(0deg) scale(1, 1)";

test("custom: active goes to the pose of each track, opacity too, and back", async () => {
  const { container, rerender } = render(<Stamp animate="active" active={false} />);
  rerender(<Stamp animate="active" active />);
  expect(animations.map(({ keyframes }) => keyframes)).toEqual([
    [
      { transform: REST, opacity: 1, easing: "ease-out" },
      {
        transform: "translate(0px, -1px) rotate(0deg) scale(1, 1)",
        opacity: 0.5,
        easing: "ease-out",
      },
    ],
    [
      { transform: REST, opacity: 1, easing: "ease-out" },
      { transform: REST, opacity: 1, easing: "ease-out" },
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

test("custom: reduced motion moves nothing", () => {
  query.matches = true;
  const { container } = render(<Stamp animate={["click", "loop"]} />);
  fireEvent.click(svgOf(container));
  expect(animations).toHaveLength(0);
});

test("a style the build marked as still does not move, and the others do", () => {
  const { container } = render(
    <Stamp animate={["click", "loop", "active"]} variant="filled" active />
  );
  const svg = svgOf(container);
  fireEvent.click(svg);
  expect(animations).toHaveLength(0);
  expect(svg.getAttribute("data-state")).toBe("idle");
  expect(svg.style.transform).toBe("");

  const bold = render(<Stamp animate="click" variant="bold" />);
  fireEvent.click(svgOf(bold.container));
  expect(animations).toHaveLength(2);
});

test("a style with a movement of its own plays it, on its drawing, and the others play the one of the icon", () => {
  const Own = createAnimatedIcon(STATIC_BOX, {
    ...SWING,
    still: ["filled"],
    add: [["path", { d: "M1 1h2", opacity: "0" }]],
    styles: {
      filled: {
        tracks: [
          { run: [[0], [0.5, 0, 2], [1]] },
          {
            parts: [1],
            run: [
              [0, 0, 0, 0, 1, 1, 0],
              [0.5, 1],
              [1, 0, 0, 0, 1, 1, 0],
            ],
          },
        ],
        add: [["path", { d: "M5 5h2", opacity: "0" }]],
        apart: 1,
      },
    },
  });
  const { container } = render(<Own animate="click" variant="filled" />);
  const svg = svgOf(container);
  // The extra of the style, apart from the drawing, and not the one of the icon.
  expect(svg.querySelector('[d="M1 1h2"]')).toBeNull();
  const extra = svg.querySelector('[d="M5 5h2"]');
  fireEvent.click(svg);
  expect(animations.map(({ target }) => target)).toEqual([svg.querySelector("g"), extra]);

  const bold = render(<Own animate="click" variant="bold" />);
  expect(bold.container.querySelector('[d="M5 5h2"]')).toBeNull();
  fireEvent.click(svgOf(bold.container));
  expect(animations).toHaveLength(3);
});

test("in duotone the parts are the regular drawing, not the tone painted behind it", () => {
  const { container } = render(<Stamp animate="click" variant="duotone" />);
  const lid = partOf(container, "lid");
  const slot = partOf(container, "slot");
  fireEvent.click(svgOf(container));
  expect(animations.map(({ target }) => target)).toEqual([lid, slot]);
  // The body is not in a track, so the layer behind it stays too.
  expect(partOf(container, "tone").style.transformOrigin).toBe("");
});

test("in duotone the layer behind moves with the part it copies", async () => {
  const Lift = createAnimatedIcon(STATIC_BOX, {
    duration: 400,
    easing: "ease-out",
    cycle: 1200,
    tracks: [{ parts: [1], origin: "center", run: [[0], [0.5, 0, -2], [1]], pose: [1, 0, -1] }],
    tone: [1],
  });
  const { container, rerender } = render(<Lift animate={["click", "active"]} variant="duotone" />);
  const body = partOf(container, "body");
  const tone = partOf(container, "tone");
  expect(tone.style.transformBox).toBe("fill-box");
  expect(tone.style.transformOrigin).toBe("center");
  fireEvent.click(svgOf(container));
  expect(animations.map(({ target }) => target)).toEqual([body, tone]);
  expect(animations[1]?.keyframes).toEqual(animations[0]?.keyframes);
  for (const animation of animations) animation.finish();
  await settle();

  rerender(<Lift animate={["click", "active"]} variant="duotone" active />);
  expect(animations.slice(2).map(({ target }) => target)).toEqual([body, tone]);

  // The other styles have no layer behind.
  rerender(<Lift animate="click" />);
  animations = [];
  fireEvent.click(svgOf(container));
  expect(animations.map(({ target }) => target)).toEqual([partOf(container, "body")]);
});

test("a style the icon does not have moves as the regular drawing it shows", () => {
  const warn = vi.spyOn(console, "warn").mockImplementation(() => {});
  const Plain = createAnimatedIcon(
    createIcon("plain", {
      regular: (
        <>
          <path data-testid="lid" d="M3 7h18" />
          <path data-testid="body" d="M5 7v13h14V7" />
        </>
      ),
    }),
    {
      duration: 400,
      easing: "ease-out",
      cycle: 1200,
      tracks: [{ parts: [0], run: [[0, 0, -2], [1]] }],
    }
  );
  // As untyped code would ask for it.
  const { container } = render(<Plain animate="click" variant={"duotone" as "regular"} />);
  fireEvent.click(svgOf(container));
  expect(animations.map(({ target }) => target)).toEqual([partOf(container, "lid")]);
  warn.mockRestore();
});

test("a spring is the same curve the check measures, as linear()", () => {
  for (const ratio of Object.values(SPRINGS)) {
    expect(springEasing(ratio)).toBe(`linear(${springPoints(ratio).join(", ")})`);
  }
});

/** The box with its own easings on two tracks: one goes back to rest on a spring, one is all alike. */
const Hop = createAnimatedIcon(STATIC_BOX, {
  duration: 400,
  easing: "ease-out",
  cycle: 1200,
  tracks: [
    { parts: [0], run: [[0], [0.4, 0, -2], [1]], easing: ["ease-in-out", 0.5] },
    { parts: [2], run: [[0], [0.5, 1], [1]], easing: ["ease-in"] },
    { parts: [1], run: [[0], [0.5, 0, 1], [1]] },
  ],
});

test("a track plays its own easings, the spring only on the last leg; the others the icon's, which --icon-ease tunes", () => {
  const { container } = render(
    <Hop animate="click" style={{ ["--icon-ease" as string]: "linear" }} />
  );
  fireEvent.click(svgOf(container));
  const easings = animations.map(({ keyframes }) =>
    keyframes.slice(0, -1).map((frame) => frame.easing)
  );
  expect(easings).toEqual([
    ["ease-in-out", springEasing(0.5)],
    ["ease-in", "ease-in"],
    ["linear", "linear"],
  ]);
});

/** A boat that rocks for longer than the first format allowed, then lies still. */
const ROCK: IconMotion = {
  duration: 1600,
  easing: "ease-in-out",
  cycle: 3200,
  rests: true,
  tracks: [
    {
      run: [[0], [0.25, 0, -2], [0.5, 0, 1], [1]],
      easing: ["", "ease-in", 0.36],
      pose: [1, 0, -2],
    },
  ],
};
const Boat = createAnimatedIcon(StaticBell, ROCK);

test("a leg without an easing takes the icon's; active settles on the spring of the last one", () => {
  const { container, unmount } = render(
    <Boat animate="click" style={{ ["--icon-ease" as string]: "ease-out" }} />
  );
  fireEvent.click(svgOf(container));
  expect(animations[0]?.options.duration).toBe(1600);
  expect(animations[0]?.keyframes.slice(0, -1).map((frame) => frame.easing)).toEqual([
    "ease-out",
    "ease-in",
    springEasing(0.36),
  ]);
  unmount();

  const { rerender } = render(<Boat animate="active" active={false} />);
  rerender(<Boat animate="active" active />);
  expect(animations[1]?.keyframes[0]?.easing).toBe(springEasing(0.36));
});

test("a loop that rests plays the run at its own speed, then stands still until the cycle ends", () => {
  render(<Boat animate="loop" />);
  const [loop] = animations;
  expect(loop?.options).toMatchObject({ duration: 3200, iterations: Infinity });
  const frames = loop?.keyframes ?? [];
  expect(frames.map(({ offset }) => offset)).toEqual([0, 0.125, 0.25, 0.5, 1]);
  // It stands where the run ended, the static icon.
  expect(frames.at(-1)?.transform).toBe(frames.at(-2)?.transform);
  expect(frames.at(-1)?.transform).toBe(frames[0]?.transform);

  // Paused, and with reduced motion, it does not play.
  act(() => setIconLoops(true));
  expect(loop?.playState).toBe("idle");
  act(() => setIconLoops(false));
  expect(animations).toHaveLength(2);
  query.matches = true;
  act(() => {
    query.dispatchEvent(new Event("change"));
  });
  expect(animations.every((animation) => animation.playState === "idle")).toBe(true);
});

test.each([
  // The rest keeps its part of the cycle.
  ["800ms", 1600, 0.5],
  ["400ms", 800, 0.5],
  // Past the longest: the run and the cycle stop at 1,600 and 3,200 ms.
  ["5s", 3200, 0.5],
  // Under the shortest cycle the rest gets longer, the run does not get slower.
  ["200ms", 800, 0.25],
])("--icon-duration: %s in a loop that rests", (token, cycle, share) => {
  render(<Boat animate="loop" style={{ ["--icon-duration" as string]: token }} />);
  expect(animations[0]?.options.duration).toBe(cycle);
  expect(animations[0]?.keyframes.at(-2)?.offset).toBeCloseTo(share);
});

test("a browser without linear() plays a spring as ease-out", () => {
  const animate = Element.prototype.animate;
  Element.prototype.animate = function (this: Element, keyframes, options) {
    const frames = Array.isArray(keyframes) ? keyframes : [];
    if (frames.some((frame) => String(frame.easing).startsWith("linear("))) {
      throw new TypeError("Invalid easing");
    }
    return animate.call(this, keyframes, options);
  };
  const { container } = render(<Hop animate="click" />);
  fireEvent.click(svgOf(container));
  // Only the spring changes; the way out keeps its easing.
  expect(animations[0]?.keyframes.slice(0, -1).map((frame) => frame.easing)).toEqual([
    "ease-in-out",
    "ease-out",
  ]);
});

/** The box with a spark that only shows while it moves, and the slot drawn again in two pieces. */
const Spark = createAnimatedIcon(STATIC_BOX, {
  duration: 400,
  easing: "ease-out",
  cycle: 1200,
  tracks: [
    {
      parts: [3],
      run: [
        [0, 0, 0, 0, 1, 1, 0],
        [0.5, 0, -1],
        [1, 0, 0, 0, 1, 1, 0],
      ],
    },
    { parts: [4], run: [[0], [0.5, -1], [1]] },
    { parts: [5], run: [[0], [0.5, 1], [1]] },
    // The slot hides while its pieces move.
    {
      parts: [2],
      run: [
        [0, 0, 0, 0, 1, 1, 0],
        [1, 0, 0, 0, 1, 1, 0],
      ],
    },
  ],
  add: [
    ["path", { d: "M12 2v2", opacity: "0" }],
    ["path", { d: "M10 12h2", opacity: "0" }],
    ["path", { d: "M12 12h2", opacity: "0" }],
  ],
  map: { filled: [0, 1, 2, 1, 2, 3] },
  still: ["bold"],
});

test("extras and pieces come right after the drawing and rest hidden; the split element hides only while it moves", () => {
  const { container, unmount } = render(<Spark animate="click" />);
  const svg = svgOf(container);
  const paths = [...svg.querySelectorAll("path")];
  expect(paths.map((path) => path.getAttribute("d"))).toEqual([
    "M3 7h18",
    "M5 7v13h14V7",
    "M10 12h4",
    "M12 2v2",
    "M10 12h2",
    "M12 12h2",
  ]);
  // Hidden by their attribute, in the server's HTML too, so nothing the engine undoes shows them.
  for (const path of paths.slice(3)) expect(path.getAttribute("opacity")).toBe("0");
  const slot = partOf(container, "slot");
  expect(slot.style.opacity).toBe("");
  fireEvent.click(svg);
  expect(animations.map(({ target }) => target)).toEqual([...paths.slice(3), slot]);
  expect(animations.at(-1)?.keyframes.map(({ opacity }) => opacity)).toEqual([0, 0]);
  // Each one goes back to its rest with its animation: nothing is left on the elements.
  expect(slot.style.opacity).toBe("");
  unmount();
  expect(slot.style.opacity).toBe("");
});

/** The box hops and its slot opens, over a shadow that stays on the ground. */
const Ground = createAnimatedIcon(STATIC_BOX, {
  duration: 400,
  easing: "ease-out",
  cycle: 1200,
  tracks: [
    { run: [[0], [0.5, 0, -2], [1]], origin: [12, 20] },
    { parts: [3], run: [[0], [0.5, 1], [1]], origin: "center" },
    {
      parts: [4],
      run: [
        [0, 0, 0, 0, 1, 1, 0],
        [0.5, 0, 0, 0, 0.8],
        [1, 0, 0, 0, 1, 1, 0],
      ],
    },
  ],
  add: [
    ["path", { d: "M10 12h2", opacity: "0" }],
    ["path", { d: "M8 23h8", opacity: "0" }],
  ],
  apart: 1,
  still: ["bold"],
});

test("extras stay out of what the whole icon moves: the rest goes in a group of its own", () => {
  const { container } = render(
    <Ground animate="click" title="Box">
      <circle data-testid="mine" cx="1" cy="1" r="1" />
    </Ground>
  );
  const svg = svgOf(container);
  expect([...svg.children].map((child) => child.tagName)).toEqual(["title", "g", "path", "circle"]);
  const [, group, shadow] = svg.children;
  expect([...(group?.children ?? [])].map((child) => child.getAttribute("d"))).toEqual([
    "M3 7h18",
    "M5 7v13h14V7",
    "M10 12h4",
    "M10 12h2",
  ]);
  expect(shadow?.getAttribute("d")).toBe("M8 23h8");
  fireEvent.click(svg);
  // The group, the piece in it, and the shadow out of it.
  expect(animations.map(({ target }) => target)).toEqual([group, group?.lastElementChild, shadow]);
  // Inside the svg it moves in units of the grid, around a point of the grid.
  const whole = animations[0]?.target as SVGElement;
  expect(whole.style.transformBox).toBe("view-box");
  expect(whole.style.transformOrigin).toBe("12px 20px");
  expect(animations[0]?.keyframes[1]?.transform).toContain("-2px");
});

test("the group keeps the tones of duotone, and a still style or no animate has none", () => {
  const { container } = render(<Ground animate="click" variant="duotone" />);
  const svg = svgOf(container);
  expect([...svg.children].map((child) => child.tagName)).toEqual(["g", "path"]);
  fireEvent.click(svg);
  expect(animations[0]?.target).toBe(svg.firstElementChild);
  expect(animations[1]?.target.getAttribute("d")).toBe("M10 12h2");
  for (const props of [{}, { animate: "click", variant: "bold" }] as const) {
    const plain = svgOf(render(<Ground {...props} />).container);
    expect(plain.querySelector("g")).toBeNull();
    expect(plain.querySelectorAll("path")).toHaveLength(3);
  }
});

test("without animate, or in a still style, nothing is added", () => {
  const plain = render(<Spark />);
  expect(svgOf(plain.container).querySelectorAll("path")).toHaveLength(3);
  const bold = render(<Spark animate="click" variant="bold" />);
  expect(svgOf(bold.container).querySelectorAll("path")).toHaveLength(3);
  expect(partOf(bold.container, "slot").style.opacity).toBe("");
});

test("a style with its elements in another order moves the ones its map names", () => {
  const { container } = render(<Spark animate="click" variant="filled" />);
  const svg = svgOf(container);
  const paths = [...svg.querySelectorAll("path")];
  // The filled box is one shape, then the three shapes the copy adds.
  expect(paths).toHaveLength(4);
  fireEvent.click(svg);
  expect(animations.slice(0, 3).map(({ target }) => target)).toEqual(paths.slice(1));
});

test("children of the caller come after the added shapes", () => {
  const { container } = render(
    <Spark animate="click">
      <circle data-testid="mine" cx="1" cy="1" r="1" />
    </Spark>
  );
  const last = svgOf(container).lastElementChild;
  expect(last?.getAttribute("data-testid")).toBe("mine");
});
