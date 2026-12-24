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

/** The movements every icon can have, one per icon. */
export type IconArchetype = "spin" | "swing" | "pulse" | "shift" | "scale" | "open" | "appear";

export type IconDirection =
  "up" | "down" | "left" | "right" | "up-right" | "up-left" | "down-right" | "down-left";

/** How one icon moves. The build writes it from the record of the icon. */
export interface IconMotion {
  archetype: IconArchetype;
  /**
   * Where `shift` moves the icon, and `open` slides its parts, also on a
   * diagonal. Defaults to `right` and `up`. A turning `open` takes `up`, `down`, `left` or `right`.
   */
  direction?: IconDirection;
  /** The pivot of `swing` and of a turning `open`, on the 24 grid. Defaults to the center. */
  origin?: readonly [x: number, y: number];
  /** What `open` and `appear` move: elements of the regular drawing, by index. */
  parts?: readonly number[];
}

export interface AnimatedIconProps<Variant extends string> extends IconProps<Variant> {
  /** When the movement runs. Without it, the icon is the same as the static one. */
  animate?: IconTrigger | readonly IconTrigger[] | false;
  /** With the `active` trigger: `true` goes to the end state, `false` comes back. */
  active?: boolean;
  /** The end of one run. Not called by `loop`. */
  onAnimationComplete?: () => void;
}

export type Frame = { transform?: string; opacity?: number; offset?: number };

/** How far things move, in the unit of what moves: percent of the icon or units of the grid. */
export interface Measure {
  distance: number;
  unit: (grid: number) => string;
  direction: IconDirection;
  /** `open` turns its parts on a pivot when the icon has one, and slides them when not. */
  pivot: boolean;
}

export interface Archetype {
  /** One run, in milliseconds, between 150 and 600. */
  duration: number;
  easing: string;
  /** One cycle of `loop`, between 800 and 2,000 ms. */
  cycle: number;
  /** Starts and ends where the static icon is. */
  run: (measure: Measure) => Frame[];
  /** Where `active` stays. Without it, `active` plays one run. */
  pose?: (measure: Measure) => Frame;
  /** Moves the parts of the drawing instead of the whole icon. */
  parts?: boolean;
}

/** The largest tilt that keeps every drawing within 2 units of the box. */
export const SWING_DEGREES = 8;
export const OPEN_DEGREES = 20;
export const PULSE_SCALE = 1.12;
/** How far `shift` and a sliding `open` go, on the 24 grid, also on a diagonal. */
export const DISTANCE = 2;

const SIDE = Math.SQRT1_2;
export const STEP: Record<IconDirection, readonly [number, number]> = {
  up: [0, -1],
  down: [0, 1],
  left: [-1, 0],
  right: [1, 0],
  "up-right": [SIDE, -SIDE],
  "up-left": [-SIDE, -SIDE],
  "down-right": [SIDE, SIDE],
  "down-left": [-SIDE, SIDE],
};

const vector = ({ direction, distance, unit }: Measure) => {
  const [x, y] = STEP[direction];
  return `translate(${unit(x * distance)}, ${unit(y * distance)})`;
};
const opened = (measure: Measure) => {
  if (!measure.pivot) return vector(measure);
  const back = measure.direction.startsWith("up") || measure.direction === "left";
  return `rotate(${back ? -OPEN_DEGREES : OPEN_DEGREES}deg)`;
};

export const ARCHETYPES: Record<IconArchetype, Archetype> = {
  spin: {
    duration: 600,
    easing: "ease-in-out",
    cycle: 1000,
    run: () => [{ transform: "rotate(0deg)" }, { transform: "rotate(360deg)" }],
    pose: () => ({ transform: "rotate(180deg)" }),
  },
  swing: {
    duration: 500,
    easing: "ease-in-out",
    cycle: 1200,
    run: () => [
      { transform: "rotate(0deg)" },
      { transform: `rotate(${SWING_DEGREES}deg)`, offset: 0.2 },
      { transform: `rotate(${-SWING_DEGREES}deg)`, offset: 0.5 },
      { transform: `rotate(${SWING_DEGREES / 2}deg)`, offset: 0.8 },
      { transform: "rotate(0deg)" },
    ],
    pose: () => ({ transform: `rotate(${SWING_DEGREES}deg)` }),
  },
  pulse: {
    duration: 400,
    easing: "ease-in-out",
    cycle: 1200,
    run: () => [
      { transform: "scale(1)" },
      { transform: `scale(${PULSE_SCALE})` },
      { transform: "scale(1)" },
    ],
    pose: () => ({ transform: `scale(${PULSE_SCALE})` }),
  },
  shift: {
    duration: 300,
    easing: "ease-in-out",
    cycle: 1000,
    run: (measure) => [
      { transform: "translate(0, 0)" },
      { transform: vector(measure) },
      { transform: "translate(0, 0)" },
    ],
    pose: (measure) => ({ transform: vector(measure) }),
  },
  scale: {
    duration: 200,
    easing: "ease-out",
    cycle: 800,
    run: () => [
      { transform: "scale(1)" },
      { transform: "scale(0.85)", offset: 0.3 },
      { transform: "scale(1)" },
    ],
  },
  open: {
    duration: 300,
    easing: "ease-in-out",
    cycle: 1200,
    parts: true,
    run: (measure) => {
      const still = measure.pivot ? "rotate(0deg)" : "translate(0, 0)";
      return [{ transform: still }, { transform: opened(measure) }, { transform: still }];
    },
    pose: (measure) => ({ transform: opened(measure) }),
  },
  appear: {
    duration: 400,
    easing: "ease-out",
    cycle: 1400,
    parts: true,
    run: () => [
      { transform: "scale(0.6)", opacity: 0 },
      { transform: "scale(1)", opacity: 1 },
    ],
  },
};

/** Styles that draw the whole icon the same way: their elements line up with `regular`. */
const WEIGHTS = new Set(["thin", "light", "regular", "bold"]);
/** What a control that contains an icon looks like. */
const CONTROL = 'button, a, [role="button"], [role="menuitem"], [data-icon-trigger]';
const REDUCED = "(prefers-reduced-motion: reduce)";

const clamp = (value: number, min: number, max: number) => Math.min(max, Math.max(min, value));

/** Reads `--icon-duration` in ms or s. */
function milliseconds(text: string): number | undefined {
  const match = /^(-?[\d.]+)(ms|s)$/.exec(text.trim());
  if (!match) return undefined;
  const value = Number(match[1]) * (match[2] === "s" ? 1000 : 1);
  return Number.isFinite(value) ? value : undefined;
}

interface Plan {
  archetype: IconArchetype;
  parts: number[];
  origin: readonly [number, number];
  direction: IconDirection;
  pivot: boolean;
}

/** `open` and `appear` need parts that line up with the drawing; without them, `pulse`. */
function planFor(motion: IconMotion, variant: string): Plan {
  const parts = motion.parts ? [...motion.parts] : [];
  const usesParts = ARCHETYPES[motion.archetype].parts === true;
  const fallback = usesParts && (parts.length === 0 || !WEIGHTS.has(variant));
  return {
    archetype: fallback ? "pulse" : motion.archetype,
    parts: fallback ? [] : parts,
    origin: motion.origin ?? [12, 12],
    direction: motion.direction ?? (motion.archetype === "open" ? "up" : "right"),
    pivot: motion.origin !== undefined,
  };
}

const percent = (grid: number) => `${(grid / 24) * 100}%`;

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

  /** What moves, each with the frames of the measure it moves in. */
  private targets(): { element: Element; measure: Measure }[] {
    const style = getComputedStyle(this.svg);
    const token = Number.parseFloat(style.getPropertyValue("--icon-distance"));
    const distance = clamp(Number.isFinite(token) ? token : DISTANCE, 0, DISTANCE);
    const { direction, parts, pivot } = this.plan;
    if (parts.length === 0) {
      return [{ element: this.svg, measure: { distance, unit: percent, direction, pivot } }];
    }
    const drawing = [...this.svg.children].filter(
      (child) => child.tagName.toLowerCase() !== "title"
    );
    const grid = (value: number) => `${value}px`;
    return parts.flatMap((index) => {
      const element = drawing[index];
      return element ? [{ element, measure: { distance, unit: grid, direction, pivot } }] : [];
    });
  }

  private frames(measure: Measure): { run: Frame[]; pose?: Frame } {
    const archetype = ARCHETYPES[this.plan.archetype];
    return { run: archetype.run(measure), pose: archetype.pose?.(measure) };
  }

  /** Where the movement turns and grows from. */
  prepare() {
    const [x, y] = this.plan.origin;
    if (this.plan.parts.length === 0) {
      this.svg.style.transformOrigin = `${percent(x)} ${percent(y)}`;
      this.dirty.push(this.svg);
      return;
    }
    for (const { element } of this.targets()) {
      if (!(element instanceof SVGElement)) continue;
      const appear = this.plan.archetype === "appear";
      element.style.transformBox = appear ? "fill-box" : "view-box";
      element.style.transformOrigin = appear ? "center" : `${x}px ${y}px`;
      this.dirty.push(element);
    }
  }

  private timing(loop: boolean): { duration: number; easing: string } {
    const archetype = ARCHETYPES[this.plan.archetype];
    const style = getComputedStyle(this.svg);
    const token = milliseconds(style.getPropertyValue("--icon-duration"));
    const easing = style.getPropertyValue("--icon-ease").trim() || archetype.easing;
    if (loop) {
      const cycle = token === undefined ? archetype.cycle : token * 2;
      return {
        duration: clamp(cycle, 800, 2000),
        easing: this.plan.archetype === "spin" ? "linear" : easing,
      };
    }
    return { duration: clamp(token ?? archetype.duration, 150, 600), easing };
  }

  /**
   * `element.animate` throws on an easing it does not know, such as a typo in
   * `--icon-ease`: then the icon moves with the easing of its archetype.
   */
  private animate(element: Element, frames: Frame[], options: KeyframeAnimationOptions) {
    try {
      return element.animate(frames, options);
    } catch {
      return element.animate(frames, {
        ...options,
        easing: ARCHETYPES[this.plan.archetype].easing,
      });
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
    const targets = this.targets();
    const stagger = this.plan.archetype === "appear" && targets.length > 1;
    const each = stagger ? duration / 2 : duration;
    this.runs = targets.map(({ element, measure }, index) =>
      this.animate(element, this.frames(measure).run, {
        duration: each,
        delay: stagger ? (index * (duration - each)) / (targets.length - 1) : 0,
        easing,
        fill: "backwards",
      })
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

  /** Repeats while the icon is on screen and the tab is shown. */
  startLoop() {
    if (this.loops.length > 0 || Mover.reduced() || !this.supported()) return;
    this.stopRuns();
    const { duration, easing } = this.timing(true);
    this.loops = this.targets().map(({ element, measure }) =>
      this.animate(element, this.frames(measure).run, { duration, easing, iterations: Infinity })
    );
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
    const poses = targets.map(({ measure }) => this.frames(measure).pose);
    // Without an end state, turning on plays one run.
    if (poses.some((pose) => pose === undefined)) {
      if (on && !instant) this.run();
      return;
    }
    this.posed = on;

    this.stopRuns();
    if (instant || Mover.reduced() || !this.supported()) {
      for (const hold of this.holds) hold.cancel();
      this.holds = [];
      targets.forEach(({ element }, index) => {
        if (!(element instanceof SVGElement)) return;
        element.style.transform = on ? (poses[index]?.transform ?? "") : "";
        if (!this.dirty.includes(element)) this.dirty.push(element);
      });
      this.onState(false);
      return;
    }

    if (this.holds.length === 0) {
      const { duration, easing } = this.timing(false);
      this.holds = targets.map(({ element, measure }, index) => {
        const still = this.frames(measure).run[0] ?? {};
        const pose = poses[index] ?? {};
        if (element instanceof SVGElement) element.style.transform = "";
        const animation = this.animate(
          element,
          [{ transform: still.transform }, { transform: pose.transform }],
          {
            duration,
            easing,
            fill: "both",
          }
        );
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
        this.onState(false);
        this.onComplete();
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
    { animate = false, active, onAnimationComplete, style, ...props },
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
      const has = (trigger: IconTrigger) => key.split(" ").includes(trigger);
      const mover = new Mover(
        svg,
        planFor(motion, variant),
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
      if (has("loop")) {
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
      }
      if (typeof matchMedia === "function") {
        const query = matchMedia(REDUCED);
        listen(query, "change", () => {
          if (query.matches) mover.settle();
          else if (has("loop")) mover.startLoop();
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

    if (key === "") return <Icon ref={ref} style={style} {...props} />;

    const moving: CSSProperties = { overflow: "visible", ...style };
    return <Icon ref={setRef} style={moving} data-animate={key} data-state="idle" {...props} />;
  });
  Animated.displayName = `animated-${Icon.displayName ?? "icon"}`;
  return Animated;
}
