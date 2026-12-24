/** Writes the two shadcn registries: one item per icon, per category, and `all`. */
import { CATEGORIES } from "./categories.ts";
import type { IconRecord, Manifest } from "./manifest.ts";

const HOMEPAGE = "https://github.com/KevinGirelli/corsair-icons";
const FOLDER = "components/icons";

interface RegistryFile {
  path: string;
  type: "registry:component";
}

interface RegistryItem {
  name: string;
  type: "registry:component";
  title: string;
  description: string;
  categories?: string[];
  meta?: Record<string, string>;
  dependencies?: string[];
  registryDependencies?: string[];
  files: RegistryFile[];
  docs?: string;
}

interface Platform {
  name: string;
  namespace: string;
  /** Where the component files are, from the root: the CLI reads them from there. */
  folder: string;
  docs?: string;
  /** Has the engine of the animated icons. React Native gets it in F3, after the prototype on devices. */
  animated?: boolean;
}

export const WEB: Platform = {
  name: "corsair-icons",
  namespace: "@corsair-icons",
  folder: `registry/default/${FOLDER}`,
  animated: true,
};

export const NATIVE: Platform = {
  name: "corsair-icons-native",
  namespace: "@corsair-icons-native",
  folder: `registry/native/${FOLDER}`,
  // Expo picks the version that matches the SDK, so the item does not name one.
  docs: "Needs react-native-svg. In an Expo app: `npx expo install react-native-svg`.",
};

const sentenceCase = (text: string) => text.charAt(0).toUpperCase() + text.slice(1);

/**
 * `triggers`: what each animation by hand is made for, which the site previews
 * and the docs recommend.
 */
const TRIGGERS = ["hover", "click", "focus", "loop", "active"];
/** The triggers besides the one an icon is made for, in words. */
const others = (trigger: string) => {
  const rest = TRIGGERS.filter((item) => item !== trigger);
  return `${rest.slice(0, -1).join(", ")} or ${rest.at(-1) ?? ""}`;
};

export function buildRegistry(
  manifest: Manifest,
  platform: Platform,
  triggers: ReadonlyMap<string, string> = new Map()
): string {
  const file = (name: string): RegistryFile => ({
    path: `${platform.folder}/${name}.tsx`,
    type: "registry:component",
  });
  const base = { registryDependencies: [`${platform.namespace}/icon`] };

  const single = (icon: IconRecord): RegistryItem => ({
    name: icon.name,
    type: "registry:component",
    title: sentenceCase(icon.name.replaceAll("-", " ")),
    description: `Icon: ${icon.tags.join(", ")}.`,
    categories: icon.categories,
    files: [file(icon.name)],
    ...base,
  });

  // The rule of corsair-ui names a moving copy after its effect; here each
  // icon has its own animation, which may change, so the name is
  // `animated-<icon>` (spec s3, CONTRIBUTING.md). Only an icon with an
  // animation by hand has one.
  const animated = (icon: IconRecord): RegistryItem => {
    const trigger = triggers.get(icon.name);
    return {
      name: `animated-${icon.name}`,
      type: "registry:component",
      title: `${sentenceCase(icon.name.replaceAll("-", " "))}, animated`,
      description: trigger
        ? `Icon with its own animation, made for ${trigger}. Also on ${others(trigger)}.`
        : "Icon with its own animation, on hover, click, focus, loop or active.",
      categories: ["motion"],
      meta: trigger ? { variantOf: icon.name, trigger } : { variantOf: icon.name },
      files: [file(`animated/${icon.name}`)],
      registryDependencies: [
        `${platform.namespace}/animated-icon`,
        `${platform.namespace}/${icon.name}`,
      ],
    };
  };

  // These carry their files instead of depending on each icon: installing
  // everything through dependencies would take one request per icon.
  const group = (name: string, title: string, icons: IconRecord[]): RegistryItem => ({
    name,
    type: "registry:component",
    title,
    description: `${icons.length} icons in one install.`,
    files: icons.map((icon) => file(icon.name)),
    ...base,
  });

  const items: RegistryItem[] = [
    {
      name: "icon",
      type: "registry:component",
      title: "Icon",
      description: "What every icon is made with. It comes along with the first one you add.",
      files: [file("icon")],
      // Only here: the CLI shows it once for each item that has it, and every
      // install brings this one.
      ...(platform.docs ? { docs: platform.docs } : {}),
    },
    ...(platform.animated
      ? [
          {
            name: "animated-icon",
            type: "registry:component" as const,
            title: "Animated icon",
            description:
              "What every animated icon is made with: hover, click, focus, loop and active, with reduced motion respected.",
            files: [file("animated/icon")],
            ...base,
          },
        ]
      : []),
    ...manifest.icons.map(single),
    ...(platform.animated
      ? manifest.icons.filter((icon) => icon.archetype === "custom").map(animated)
      : []),
    ...CATEGORIES.flatMap((category) => {
      const icons = manifest.icons.filter((icon) => icon.categories.includes(category));
      if (icons.length === 0) return [];
      return [group(`category-${category}`, `${sentenceCase(category)} icons`, icons)];
    }),
    group("all", "All icons", manifest.icons),
  ];

  const registry = {
    $schema: "https://ui.shadcn.com/schema/registry.json",
    name: platform.name,
    homepage: HOMEPAGE,
    items,
  };
  return `${JSON.stringify(registry, null, 2)}\n`;
}
