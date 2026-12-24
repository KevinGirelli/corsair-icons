/**
 * The catalog the docs site reads: every icon, its record, its drawings in each
 * style and its movement, in the shapes the components pass to `createIcon` and
 * `createAnimatedIcon`. The site renders from it and recompiles nothing, so
 * what it shows is what `shadcn add` installs.
 */
import {
  buildMotion,
  movementOf,
  readChoreographies,
  type EngineChoreography,
  type Trigger,
} from "./choreography.ts";
import { isApproved, readApprovals } from "./approval.ts";
import { toneShapes } from "./duotone.ts";
import { readManifest, readSources, type Alias } from "./manifest.ts";
import type { Category } from "./categories.ts";
import { orderedAttributes, parseSvg, type Shape, type ShapeTag } from "./svg.ts";

export const SITE_CATALOG_VERSION = 3;

/** One element of a drawing: its tag and its attributes, named as in JSX. */
export type SiteElement = [tag: ShapeTag, attributes: Record<string, string>];

export interface SiteDrawings {
  regular: SiteElement[];
  /** `true`: the regular elements with square ends and corners, made by `createIcon`. */
  sharp?: SiteElement[] | true;
  filled?: SiteElement[];
  /** The elements of the regular drawing that `duotone` paints behind it. */
  tone?: SiteElement[];
}

export interface SiteIcon {
  name: string;
  component: string;
  categories: Category[];
  tags: string[];
  aliases: Alias[];
  /** Weights and styles: thin, light, regular, bold, then sharp, filled and duotone when it has them. */
  variants: string[];
  since: string;
  /** Changes with any drawing of the icon: the site dates its page by it. */
  hash: string;
  drawings: SiteDrawings;
  /** What `animated-<name>` passes to the engine: its animation by hand. Without it, the icon has no animated copy. */
  motion?: EngineChoreography;
  /** What the animation is made for. The others still work. */
  trigger?: Trigger;
  /** In one sentence, what the movement shows. */
  intent?: string;
}

export interface SiteCatalog {
  schemaVersion: typeof SITE_CATALOG_VERSION;
  icons: SiteIcon[];
}

const camelCase = (name: string) =>
  name.replace(/-([a-z])/g, (_, letter: string) => letter.toUpperCase());

const elements = (shapes: Shape[]): SiteElement[] =>
  shapes.map((shape) => [
    shape.tag,
    Object.fromEntries(orderedAttributes(shape).map(([name, value]) => [camelCase(name), value])),
  ]);

/**
 * The catalog of a checkout whose generated files are up to date
 * (`pnpm icons:build --check`), in the order of the manifest.
 */
export function siteCatalog(root: string): SiteCatalog {
  const manifest = readManifest(root);
  const sources = readSources(root);
  const choreographies = readChoreographies(root);
  const approvals = readApprovals(root);

  const icons = manifest.icons.flatMap((record): SiteIcon[] => {
    const files = sources.get(record.name);
    const regular = files?.regular;
    // Every published icon has a regular drawing; `pnpm icons:check` says so (M1).
    if (regular === undefined) return [];

    const drawings: SiteDrawings = { regular: elements(parseSvg(regular).shapes) };
    if (files?.sharp !== undefined) drawings.sharp = elements(parseSvg(files.sharp).shapes);
    else if (record.variants.includes("sharp")) drawings.sharp = true;
    if (files?.filled !== undefined) drawings.filled = elements(parseSvg(files.filled).shapes);
    if (record.tone !== undefined) drawings.tone = elements(toneShapes(regular, record.tone));

    const choreography =
      record.archetype === "custom" ? choreographies.get(record.name) : undefined;
    if (record.archetype === "custom" && !choreography) {
      throw new Error(`"${record.name}" says "archetype": "custom" and has no animation file`);
    }
    const movement = movementOf(record, choreographies, sources);
    // Only a movement approved as it is plays on the site, as in the build (A6).
    const built =
      choreography && movement && isApproved(approvals, record.name, movement)
        ? buildMotion(movement.choreography, movement.drawings, movement.base)
        : undefined;
    const motion = built
      ? {
          motion: built.engine,
          trigger: built.trigger,
          ...(choreography?.intent ? { intent: choreography.intent } : {}),
        }
      : {};

    return [
      {
        name: record.name,
        component: record.component,
        categories: record.categories,
        tags: record.tags,
        aliases: record.aliases,
        variants: record.variants,
        since: record.since,
        hash: record.hash,
        drawings,
        ...motion,
      },
    ];
  });
  return { schemaVersion: SITE_CATALOG_VERSION, icons };
}
