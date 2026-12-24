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

/** How one icon moves with an archetype. The build writes it from the record of the icon. */
export interface IconArchetypeMotion {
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

/** One movement of an icon with its own animation: of the whole icon, or of some of its parts. */
export interface IconTrack {
  /** Elements of the regular drawing, by index. Without them, the whole icon. */
  parts?: readonly number[];
  /** The pivot on the 24 grid, or `center`: each part turns on its own middle. Defaults to the center of the icon. */
  origin?: readonly [x: number, y: number] | "center";
  /** One run, from start to end of the icon's run. Ends where the static icon is. */
  run: readonly Frame[];
  /** Where `active` stays. */
  pose?: Frame;
}

/** The animation of one icon, by hand (Nível 2). The build writes it from icons/motion/<name>.json. */
export interface IconChoreography {
  archetype: "custom";
  /** One run, in milliseconds, between 150 and 600. */
  duration: number;
  /** Between each two frames. */
  easing: string;
  /** One cycle of `loop`, between 800 and 2,000 ms. */
  cycle: number;
  tracks: readonly IconTrack[];
}

export type IconMotion = IconArchetypeMotion | IconChoreography;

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

/** A frame of `active`, without its place in a run. */
const held = ({ transform, opacity }: Frame): Frame =>
  opacity === undefined ? { transform } : { transform, opacity };

const percent = (grid: number) => `${(grid / 24) * 100}%`;
const pixels = (grid: number) => `${grid}px`;

/** What moves, and how. */
interface Target {
  element: Element;
  run: Frame[];
  pose?: Frame;
  /** Where `active` comes back to. */
  rest: Frame;
  box?: "fill-box" | "view-box";
  origin: string;
}

interface Plan {
  duration: number;
  easing: string;
  cycle: number;
  /** A loop of `spin` turns at one speed. */
  linear: boolean;
  /** `appear` shows its parts one after the other. */
  stagger: boolean;
  /** The easing goes between each two frames, not over the whole run. */
  keyed: boolean;
  targets: (svg: SVGSVGElement) => Target[];
}

/** The whole icon, or the parts of its drawing, each with the same frames. */
function place(
  svg: SVGSVGElement,
  parts: readonly number[] | undefined,
  origin: readonly [number, number] | "center",
  moves: Pick<Target, "run" | "pose" | "rest">
): Target[] {
  const center = origin === "center";
  if (!parts) {
    const at = center ? "50% 50%" : `${percent(origin[0])} ${percent(origin[1])}`;
    return [{ element: svg, origin: at, ...moves }];
  }
  const drawing = [...svg.children].filter((child) => child.tagName.toLowerCase() !== "title");
  return parts.flatMap((index) => {
    const element = drawing[index];
    if (!element) return [];
    const at = center ? "center" : `${origin[0]}px ${origin[1]}px`;
    return [{ element, box: center ? "fill-box" : "view-box", origin: at, ...moves }];
  });
}

/**
 * Parts only line up with the drawing in the weights: elsewhere, an icon that
 * moves parts pulses.
 */
function planFor(motion: IconMotion, variant: string): Plan {
  const lined = WEIGHTS.has(variant);
  if (motion.archetype === "custom") {
    const { tracks } = motion;
    if (lined || tracks.every((track) => !track.parts)) {
      return {
        duration: motion.duration,
        easing: motion.easing,
        cycle: motion.cycle,
        linear: false,
        stagger: false,
        keyed: true,
        targets: (svg) =>
          tracks.flatMap(({ parts, origin = [12, 12], run, pose }) =>
            place(svg, parts, origin, { run: [...run], pose, rest: run[run.length - 1] ?? {} })
          ),
      };
    }
    return planFor({ archetype: "pulse" }, variant);
  }
  const usesParts = ARCHETYPES[motion.archetype].parts === true;
  const parts = motion.parts ?? [];
  const name = usesParts && (parts.length === 0 || !lined) ? "pulse" : motion.archetype;
  const archetype = ARCHETYPES[name];
  const direction = motion.direction ?? (motion.archetype === "open" ? "up" : "right");
  const pivot = motion.origin !== undefined;
  const origin = name === "appear" ? "center" : (motion.origin ?? [12, 12]);
  return {
    duration: archetype.duration,
    easing: archetype.easing,
    cycle: archetype.cycle,
    linear: name === "spin",
    stagger: name === "appear",
    keyed: false,
    targets: (svg) => {
      const token = Number.parseFloat(getComputedStyle(svg).getPropertyValue("--icon-distance"));
      const distance = clamp(Number.isFinite(token) ? token : DISTANCE, 0, DISTANCE);
      const whole = !archetype.parts;
      const measure = { distance, unit: whole ? percent : pixels, direction, pivot };
      const run = archetype.run(measure);
      const moves = { run, pose: archetype.pose?.(measure), rest: run[0] ?? {} };
      return place(svg, whole ? undefined : parts, origin, moves);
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

  private timing(loop: boolean): { duration: number; easing: string } {
    const { plan } = this;
    const style = getComputedStyle(this.svg);
    const token = milliseconds(style.getPropertyValue("--icon-duration"));
    const easing = style.getPropertyValue("--icon-ease").trim() || plan.easing;
    if (loop) {
      const cycle = token === undefined ? plan.cycle : token * 2;
      return { duration: clamp(cycle, 800, 2000), easing: plan.linear ? "linear" : easing };
    }
    return { duration: clamp(token ?? plan.duration, 150, 600), easing };
  }

  /**
   * `element.animate` throws on an easing it does not know, such as a typo in
   * `--icon-ease`: then the icon moves with its own easing.
   */
  private animate(element: Element, frames: Frame[], options: KeyframeAnimationOptions) {
    const { keyed } = this.plan;
    const play = (easing: string) =>
      element.animate(keyed ? frames.map((frame) => ({ ...frame, easing })) : frames, {
        ...options,
        easing: keyed ? "linear" : easing,
      });
    try {
      return play(options.easing ?? this.plan.easing);
    } catch {
      return play(this.plan.easing);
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
    const stagger = this.plan.stagger && targets.length > 1;
    const each = stagger ? duration / 2 : duration;
    this.runs = targets.map(({ element, run }, index) =>
      this.animate(element, run, {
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
    this.loops = this.targets().map(({ element, run }) =>
      this.animate(element, run, { duration, easing, iterations: Infinity })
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
    const poses = targets.map(({ pose }) => pose);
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
        const pose = on ? poses[index] : undefined;
        element.style.transform = pose?.transform ?? "";
        element.style.opacity = pose?.opacity === undefined ? "" : String(pose.opacity);
        if (!this.dirty.includes(element)) this.dirty.push(element);
      });
      this.onState(false);
      return;
    }

    if (this.holds.length === 0) {
      const { duration, easing } = this.timing(false);
      this.holds = targets.map(({ element, rest }, index) => {
        if (element instanceof SVGElement) {
          element.style.transform = "";
          element.style.opacity = "";
        }
        const animation = this.animate(element, [held(rest), held(poses[index] ?? {})], {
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
