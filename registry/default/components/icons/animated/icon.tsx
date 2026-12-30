"use client";
// Moves an icon with the Web Animations API: only `transform` and `opacity`,
// no work per frame, no scroll listeners. The animated icon files call
// `createAnimatedIcon`; apps do not need to.
import {
  forwardRef,
  useCallback,
  useEffect,
  useRef,
  type CSSProperties,
  type ForwardRefExoticComponent,
  type RefAttributes,
} from "react";

import type { IconProps } from "@/registry/default/components/icons/icon";

/** When the movement runs. */
export type IconTrigger = "hover" | "click" | "focus" | "loop" | "active";

/**
 * One moment of a track: where in the run, from 0 to 1, then the movement on
 * the 24 grid. Values left out are at rest; `scaleY` defaults to `scaleX`.
 */
export type IconFrame = readonly [
  offset: number,
  x?: number,
  y?: number,
  rotate?: number,
  scaleX?: number,
  scaleY?: number,
  opacity?: number,
];

/**
 * A shape the static drawing does not have, as in JSX: an extra, or a piece of a
 * split line. It rests hidden (`opacity: "0"`), and its track shows it.
 */
export type IconElement = readonly [
  tag: "path" | "rect" | "circle" | "ellipse" | "line" | "polyline" | "polygon",
  props: Readonly<Record<string, string>>,
];

/**
 * How one frame goes to the next: a CSS easing, `""` for the icon's own, or the
 * damping ratio of a spring, between 0 and 1: the lower, the farther it goes
 * past before it settles.
 */
export type IconEasing = string | number;

/** One movement of an icon: of the whole icon, or of some of its parts. */
export interface IconTrack {
  /**
   * Elements by index: the regular drawing, then the shapes of `add`. Without
   * them, the whole icon.
   */
  parts?: readonly number[];
  /** The pivot on the 24 grid, or `center`: each part turns on its own middle. Defaults to the center of the icon. */
  origin?: readonly [x: number, y: number] | "center";
  /** One run, from start to end of the icon's run. Ends where the static icon is. */
  run: readonly IconFrame[];
  /** Where `active` stays. Its offset is not used. */
  pose?: IconFrame;
  /** From each frame to the next, in order, instead of the icon's easing. The last one goes on to the end. */
  easing?: readonly IconEasing[];
}

/** The animation of one icon. The build writes it from icons/motion/<name>.json. */
export interface IconMotion {
  /** One run, in milliseconds, between 150 and 1,600. */
  duration: number;
  /** Between each two frames. */
  easing: string;
  /** One cycle of `loop`, between 800 and 3,600 ms. */
  cycle: number;
  /**
   * `loop` plays a run as long as `duration`, then stands still until the cycle
   * ends. Without it, the run stretches over the whole cycle.
   */
  rests?: true;
  tracks: readonly IconTrack[];
  /** Styles whose drawing does not line up with the parts: there the icon stays still. */
  still?: readonly string[];
  /** The elements `duotone` paints behind the drawing, by index: each moves with its part. */
  tone?: readonly number[];
  /** Shapes after the drawing, hidden at rest: pieces of split lines, then extras. */
  add?: readonly IconElement[];
  /** How many of `add`, at its end, stay where they are when the whole icon moves: the extras. */
  apart?: number;
  /** For a style whose drawing has its elements in another order: the index there of each part. */
  map?: Readonly<Partial<Record<string, readonly number[]>>>;
  /**
   * For a style with a movement of its own, made for its drawing: played in place
   * of `tracks`, with parts by index in that drawing. `still` lists it too, so an
   * engine from before this field keeps it still.
   */
  styles?: Readonly<Partial<Record<string, Pick<IconMotion, "tracks" | "add" | "apart">>>>;
}

export interface AnimatedIconProps<Variant extends string> extends Omit<
  IconProps<Variant>,
  "wrap"
> {
  /** When the movement runs. Without it, the icon is the same as the static one. */
  animate?: IconTrigger | readonly IconTrigger[] | false;
  /** With the `active` trigger: `true` goes to the end state, `false` comes back. */
  active?: boolean;
  /** The end of one run. Not called by `loop`. */
  onAnimationComplete?: () => void;
}

/** A frame as the Web Animations API takes it. */
export type Frame = { transform?: string; opacity?: number; offset?: number };

/** What a control that contains an icon looks like. */
const CONTROL = 'button, a, [role="button"], [role="menuitem"], [data-icon-trigger]';
const REDUCED = "(prefers-reduced-motion: reduce)";

/** Whether every `loop` of the page is stopped, and who to tell when it changes. */
let loopsPaused = false;
const loopListeners = new Set<(paused: boolean) => void>();

/**
 * Stops every `loop` of the page at the static icon, or starts them again, all
 * together: the pause control WCAG 2.2.2 asks for, for movement that goes on.
 * Icons mounted later follow it. Runs of the other triggers still play.
 */
export function setIconLoops(paused: boolean): void {
  if (paused === loopsPaused) return;
  loopsPaused = paused;
  // A listener may unsubscribe another, or call this again: each hears only where it ends.
  for (const listener of [...loopListeners]) {
    if (loopListeners.has(listener)) listener(loopsPaused);
  }
}

/** Whether `setIconLoops(true)` stopped the loops. */
export function iconLoopsPaused(): boolean {
  return loopsPaused;
}

/** Calls `listener` each time the loops stop or start again; returns how to stop listening. */
export function subscribeIconLoops(listener: (paused: boolean) => void): () => void {
  loopListeners.add(listener);
  return () => {
    loopListeners.delete(listener);
  };
}

const clamp = (value: number, min: number, max: number) => Math.min(max, Math.max(min, value));

/** Reads `--icon-duration` in ms or s. */
function milliseconds(text: string): number | undefined {
  const match = /^(-?[\d.]+)(ms|s)$/.exec(text.trim());
  if (!match) return undefined;
  const value = Number(match[1]) * (match[2] === "s" ? 1000 : 1);
  return Number.isFinite(value) ? value : undefined;
}

/**
 * A spring from rest to the next frame as a CSS `linear()` easing: 37 even
 * points, until what is left is 0.8% of the way, too little to see.
 * scripts/lib/choreography.ts measures the same curve.
 */
export function springEasing(ratio: number): string {
  const turn = Math.sqrt(1 - ratio * ratio);
  const points = Array.from({ length: 37 }, (_, index) => {
    const faded = (index / 36) * 4.8;
    const angle = (faded / ratio) * turn;
    const left = Math.exp(-faded) * (Math.cos(angle) + (ratio / turn) * Math.sin(angle));
    return index === 36 ? 1 : Math.round((1 - left) * 10_000) / 10_000;
  });
  return `linear(${points.join(", ")})`;
}

/** A frame of `active`, without its place in a run. */
const held = ({ transform, opacity }: Frame): Frame => ({ transform, opacity });

/**
 * A frame of a track. The whole icon moves in percent of its size, so the
 * distance follows `size`; a part moves in units of the grid, inside the svg.
 */
function keyframe(
  [offset, x = 0, y = 0, rotate = 0, scaleX = 1, scaleY = scaleX, opacity = 1]: IconFrame,
  whole: boolean
): Frame {
  const unit = (grid: number) => (whole ? `${(grid / 24) * 100}%` : `${grid}px`);
  return {
    transform: `translate(${unit(x)}, ${unit(y)}) rotate(${rotate}deg) scale(${scaleX}, ${scaleY})`,
    opacity,
    offset,
  };
}

/** What moves, and how. */
interface Target {
  element: Element;
  run: Frame[];
  pose?: Frame;
  /** Where `active` comes back to. */
  rest: Frame;
  box?: "fill-box" | "view-box";
  origin: string;
  /** The easing of each leg of its track, when it has its own. */
  easing?: readonly IconEasing[];
}

/** The movement of one icon in one style. */
interface Plan extends Pick<IconMotion, "duration" | "easing" | "cycle" | "rests"> {
  targets: (svg: SVGSVGElement) => Target[];
}

/**
 * What moves as the whole icon, and the elements of a part, by its index in the
 * regular drawing and then in `add`: its own, and the copy of it `duotone`
 * paints behind.
 */
function elementsOf(svg: SVGSVGElement, variant: string, { map, tone = [], apart }: IconMotion) {
  let drawing = [...svg.children].filter((child) => child.tagName.toLowerCase() !== "title");
  // With extras apart, the rest is in a group of its own.
  const group = apart ? drawing.shift() : undefined;
  if (group) drawing = [...group.children, ...drawing];
  // `duotone` paints its tone first, in a group, then the regular drawing.
  const behind = variant === "duotone" ? drawing.shift() : undefined;
  const order = map?.[variant];
  return {
    group,
    elementsAt: (index: number) =>
      [drawing[order?.[index] ?? index], behind?.children[tone.indexOf(index)]].flatMap(
        (element) => element ?? []
      ),
  };
}

/** The whole icon, or the parts of its drawing, each with the frames of its track. */
function place(
  svg: SVGSVGElement,
  { group, elementsAt }: ReturnType<typeof elementsOf>,
  { parts, origin = [12, 12], run, pose, easing }: IconTrack
): Target[] {
  // A group is inside the svg, so it moves in units of the grid, like a part.
  const whole = !parts && !group;
  const frames = run.map((frame) => keyframe(frame, whole));
  const moves = {
    run: frames,
    pose: pose && keyframe(pose, whole),
    rest: frames[frames.length - 1] ?? {},
    easing,
  };
  const [x, y] = origin === "center" ? [12, 12] : origin;
  if (whole) {
    return [{ element: svg, origin: `${(x / 24) * 100}% ${(y / 24) * 100}%`, ...moves }];
  }
  const own = parts && origin === "center";
  return (parts?.flatMap(elementsAt) ?? [group ?? svg]).map((element) => ({
    element,
    box: own ? "fill-box" : "view-box",
    origin: own ? "center" : `${x}px ${y}px`,
    ...moves,
  }));
}

/** The movement a style plays: its own, the one of the icon, or none when the build marked it as still. */
function motionIn(motion: IconMotion, variant: string): IconMotion | null {
  const own = motion.styles?.[variant];
  if (own) return { ...motion, map: {}, add: [], apart: 0, ...own };
  return motion.still?.includes(variant) ? null : motion;
}

function planFor(drawn: IconMotion, variant: string): Plan | null {
  const motion = motionIn(drawn, variant);
  if (!motion) return null;
  return {
    ...motion,
    targets: (svg) => {
      const elements = elementsOf(svg, variant, motion);
      return motion.tracks.flatMap((track) => place(svg, elements, track));
    },
  };
}

/** Runs the movement of one mounted icon. One run at a time; `active` turns back from where it is. */
class Mover {
  private readonly svg: SVGSVGElement;
  private readonly plan: Plan;
  private readonly onState: (running: boolean) => void;
  private readonly onComplete: () => void;
  private runs: Animation[] = [];
  private loops: Animation[] = [];
  private holds: Animation[] = [];
  private on = false;
  /** Held in the end state of `active`: a run would jump back to the static icon. */
  private posed = false;
  /** Counts the turns of `active`, so a turn that was reversed does not complete. */
  private turn = 0;
  /** `false` until the first `active` value: that one shows without movement. */
  started = false;
  /** Has the `loop` trigger: the loop comes back after `active`. */
  looping = false;
  private visible = true;
  private dirty: Element[] = [];

  constructor(
    svg: SVGSVGElement,
    plan: Plan,
    onState: (running: boolean) => void,
    onComplete: () => void
  ) {
    this.svg = svg;
    this.plan = plan;
    this.onState = onState;
    this.onComplete = onComplete;
  }

  static reduced(): boolean {
    return typeof matchMedia === "function" && matchMedia(REDUCED).matches;
  }

  private supported(): boolean {
    return typeof this.svg.animate === "function";
  }

  private targets(): Target[] {
    return this.plan.targets(this.svg);
  }

  /** Where the movement turns and grows from. */
  prepare() {
    for (const { element, box, origin } of this.targets()) {
      if (!(element instanceof SVGElement)) continue;
      if (box) element.style.transformBox = box;
      element.style.transformOrigin = origin;
      this.dirty.push(element);
    }
  }

  /** `share` is how much of a cycle of `loop` the run takes, before the icon stands still. */
  private timing(loop: boolean): { duration: number; easing: string; share: number } {
    const { plan } = this;
    const style = getComputedStyle(this.svg);
    const token = milliseconds(style.getPropertyValue("--icon-duration"));
    const easing = style.getPropertyValue("--icon-ease").trim() || plan.easing;
    const run = clamp(token ?? plan.duration, 150, 1600);
    if (!loop) return { duration: run, easing, share: 1 };
    // The rest grows and shrinks with the run.
    const cycle = plan.rests
      ? (run * plan.cycle) / plan.duration
      : token === undefined
        ? plan.cycle
        : token * 2;
    const duration = clamp(cycle, 800, 3600);
    return { duration, easing, share: plan.rests ? run / duration : 1 };
  }

  /**
   * `element.animate` throws on an easing it does not know, such as a typo in
   * `--icon-ease`: then the icon moves with its own easing. A browser without
   * `linear()` plays a spring as `ease-out`. The easings of a track win over
   * `--icon-ease`, which tunes the icon's own.
   */
  private animate(
    { element, easing: own = [] }: Target,
    frames: Frame[],
    options: KeyframeAnimationOptions
  ) {
    const play = (easing: string, spring: (ratio: number) => string) =>
      element.animate(
        frames.map((frame, index) => {
          const leg = own[Math.min(index, own.length - 1)] || easing;
          return { ...frame, easing: typeof leg === "string" ? leg : spring(leg) };
        }),
        { ...options, easing: "linear" }
      );
    const tuned = options.easing ?? this.plan.easing;
    try {
      return play(tuned, springEasing);
    } catch {
      try {
        return play(tuned, () => "ease-out");
      } catch {
        return play(this.plan.easing, () => "ease-out");
      }
    }
  }

  private busy() {
    return this.runs.length > 0 || this.holds.some((hold) => hold.playState === "running");
  }

  /** One run, unless one is already running. */
  run() {
    if (this.posed || this.busy() || this.loops.length > 0) return;
    if (Mover.reduced() || !this.supported()) return;
    const { duration, easing } = this.timing(false);
    this.runs = this.targets().map((target) =>
      this.animate(target, target.run, { duration, easing, fill: "backwards" })
    );
    this.onState(true);
    const runs = this.runs;
    Promise.all(runs.map((animation) => animation.finished)).then(
      () => {
        if (this.runs !== runs) return;
        this.runs = [];
        this.onState(false);
        this.onComplete();
      },
      // Cancelled: whoever cancelled it set the state.
      () => {}
    );
  }

  /** Repeats while the icon is on screen and the tab is shown, unless the loops are paused or `active` holds it. */
  startLoop() {
    if (!this.looping || this.posed || this.holds.length > 0 || this.loops.length > 0) return;
    if (loopsPaused || Mover.reduced() || !this.supported()) return;
    this.stopRuns();
    const { duration, easing, share } = this.timing(true);
    this.loops = this.targets().map((target) => {
      const frames = target.run.map((frame) => ({ ...frame, offset: (frame.offset ?? 0) * share }));
      if (share < 1) frames.push({ ...target.rest, offset: 1 });
      return this.animate(target, frames, { duration, easing, iterations: Infinity });
    });
    this.onState(true);
    this.syncLoop();
  }

  setVisible(visible: boolean) {
    this.visible = visible;
    this.syncLoop();
  }

  syncLoop() {
    const shown = this.visible && document.visibilityState !== "hidden";
    for (const animation of this.loops) {
      if (shown) animation.play();
      else animation.pause();
    }
  }

  stopLoop() {
    for (const animation of this.loops) animation.cancel();
    if (this.loops.length > 0) this.onState(false);
    this.loops = [];
  }

  private stopRuns() {
    for (const animation of this.runs) animation.cancel();
    this.runs = [];
  }

  /** `true` goes to the end state and stays; `false` comes back, from wherever it is. */
  setActive(on: boolean, instant: boolean) {
    if (on === this.on) return;
    this.on = on;
    const targets = this.targets();
    const poses = targets.map(({ pose }) => pose);
    // Without an end state, turning on plays one run.
    if (poses.some((pose) => pose === undefined)) {
      if (on && !instant) this.run();
      return;
    }
    this.posed = on;

    this.stopRuns();
    this.stopLoop();
    if (instant || Mover.reduced() || !this.supported()) {
      for (const hold of this.holds) hold.cancel();
      this.holds = [];
      targets.forEach(({ element }, index) => {
        if (!(element instanceof SVGElement)) return;
        const pose = on ? poses[index] : undefined;
        element.style.transform = pose?.transform ?? "";
        element.style.opacity = pose?.opacity === undefined ? "" : String(pose.opacity);
        if (!this.dirty.includes(element)) this.dirty.push(element);
      });
      this.onState(false);
      this.startLoop();
      return;
    }

    if (this.holds.length === 0) {
      const { duration, easing } = this.timing(false);
      this.holds = targets.map((target, index) => {
        const { element, rest } = target;
        if (element instanceof SVGElement) {
          element.style.transform = "";
          element.style.opacity = "";
        }
        // One leg, the last one of the run: a spring settles in the pose too.
        const turn = { ...target, easing: target.easing?.slice(-1) };
        const animation = this.animate(turn, [held(rest), held(poses[index] ?? {})], {
          duration,
          easing,
          fill: "both",
        });
        // An end state set without movement, by reduced motion or on mount.
        if (!on) animation.finish();
        return animation;
      });
    }

    this.onState(true);
    const holds = this.holds;
    const turn = ++this.turn;
    for (const hold of holds) {
      hold.playbackRate = on ? 1 : -1;
      hold.play();
    }
    Promise.all(holds.map((hold) => hold.finished)).then(
      () => {
        if (this.turn !== turn || this.holds !== holds) return;
        // Back at rest it is the static icon again, with nothing held over it.
        if (!on) {
          for (const hold of holds) hold.cancel();
          this.holds = [];
        }
        this.onState(false);
        this.onComplete();
        this.startLoop();
      },
      () => {}
    );
  }

  /** Reduced motion turned on with the page open: everything stops where it ends. */
  settle() {
    this.stopRuns();
    this.stopLoop();
    const on = this.on;
    this.on = !on;
    this.setActive(on, true);
  }

  destroy() {
    this.stopRuns();
    this.stopLoop();
    for (const hold of this.holds) hold.cancel();
    this.holds = [];
    for (const element of this.dirty) {
      if (!(element instanceof SVGElement)) continue;
      element.style.removeProperty("transform");
      element.style.removeProperty("opacity");
      element.style.removeProperty("transform-box");
      element.style.removeProperty("transform-origin");
    }
    this.dirty = [];
  }
}

const listOf = (animate: AnimatedIconProps<string>["animate"]): IconTrigger[] => {
  if (!animate) return [];
  const list: readonly IconTrigger[] = typeof animate === "string" ? [animate] : animate;
  return [...new Set(list)].sort();
};

/** Makes the animated component of one icon from its static one. */
export function createAnimatedIcon<Variant extends string>(
  Icon: ForwardRefExoticComponent<IconProps<Variant> & RefAttributes<SVGSVGElement>>,
  motion: IconMotion
): ForwardRefExoticComponent<AnimatedIconProps<Variant> & RefAttributes<SVGSVGElement>> {
  const Animated = forwardRef<SVGSVGElement, AnimatedIconProps<Variant>>(function Animated(
    { animate = false, active, onAnimationComplete, style, children, ...props },
    ref
  ) {
    const triggers = listOf(animate);
    const key = triggers.join(" ");
    const variant: string = props.variant ?? "regular";

    const svgRef = useRef<SVGSVGElement | null>(null);
    const moverRef = useRef<Mover | null>(null);
    const completeRef = useRef(onAnimationComplete);
    useEffect(() => {
      completeRef.current = onAnimationComplete;
    });

    const setRef = useCallback(
      (node: SVGSVGElement | null) => {
        svgRef.current = node;
        if (typeof ref === "function") ref(node);
        else if (ref) ref.current = node;
      },
      [ref]
    );

    useEffect(() => {
      const svg = svgRef.current;
      if (!svg || key === "") return;
      // The style on screen: `regular` when the icon does not have the one asked for.
      const plan = planFor(motion, svg.dataset.variant ?? variant);
      if (!plan) return;
      const has = (trigger: IconTrigger) => key.split(" ").includes(trigger);
      const mover = new Mover(
        svg,
        plan,
        (running) => svg.setAttribute("data-state", running ? "running" : "idle"),
        () => completeRef.current?.()
      );
      mover.prepare();
      moverRef.current = mover;
      const control = svg.closest(CONTROL) ?? svg;
      const cleanup: (() => void)[] = [];
      const listen = (target: EventTarget, type: string, handler: (event: Event) => void) => {
        target.addEventListener(type, handler);
        cleanup.push(() => target.removeEventListener(type, handler));
      };

      if (has("hover")) {
        // A finger does not hover: the movement would stay stuck after the tap.
        listen(control, "pointerenter", (event) => {
          if ((event as PointerEvent).pointerType !== "touch") mover.run();
        });
      }
      if (has("click")) listen(control, "click", () => mover.run());
      if (has("focus")) {
        listen(control, "focusin", (event) => {
          const target = event.target instanceof Element ? event.target : control;
          let visible = true;
          try {
            visible = target.matches(":focus-visible");
          } catch {
            // A browser without `:focus-visible` treats every focus as visible.
          }
          if (visible) mover.run();
        });
      }
      mover.looping = has("loop");
      if (mover.looping) {
        if (typeof IntersectionObserver === "function") {
          // Paused until the observer says the icon is on screen.
          mover.setVisible(false);
          const observer = new IntersectionObserver((entries) => {
            const entry = entries[entries.length - 1];
            if (entry) mover.setVisible(entry.isIntersecting);
          });
          observer.observe(svg);
          cleanup.push(() => observer.disconnect());
        }
        mover.startLoop();
        listen(document, "visibilitychange", () => mover.syncLoop());
        cleanup.push(
          subscribeIconLoops((paused) => (paused ? mover.stopLoop() : mover.startLoop()))
        );
      }
      if (typeof matchMedia === "function") {
        const query = matchMedia(REDUCED);
        listen(query, "change", () => {
          if (query.matches) mover.settle();
          else mover.startLoop();
        });
      }

      return () => {
        for (const remove of cleanup) remove();
        mover.destroy();
        moverRef.current = null;
        svg.setAttribute("data-state", "idle");
      };
    }, [key, variant]);

    const isActive = Boolean(active) && key.split(" ").includes("active");
    useEffect(() => {
      const mover = moverRef.current;
      if (!mover) return;
      // Already active when it mounts: the end state shows at once.
      mover.setActive(isActive, !mover.started);
      mover.started = true;
    }, [isActive, key, variant]);

    if (key === "") {
      return (
        <Icon ref={ref} style={style} {...props}>
          {children}
        </Icon>
      );
    }

    const moving: CSSProperties = { overflow: "visible", ...style };
    const { add = [], apart = 0 } = motionIn(motion, variant) ?? {};
    // Right after the drawing, so the parts of a track count on from it.
    const added = add.map(([Tag, shape], index) => <Tag key={index} {...shape} />);
    const inside = added.splice(0, apart && added.length - apart);
    return (
      <Icon
        ref={setRef}
        style={moving}
        data-animate={key}
        data-state="idle"
        {...props}
        wrap={
          apart
            ? (drawing) => (
                <g>
                  {drawing}
                  {inside}
                </g>
              )
            : undefined
        }
      >
        {added}
        {children}
      </Icon>
    );
  });
  Animated.displayName = `animated-${Icon.displayName ?? "icon"}`;
  return Animated;
}
