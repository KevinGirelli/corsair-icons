// Renders every installed icon with this project's version of React.
import { version, type ComponentType } from "react";
import { renderToStaticMarkup } from "react-dom/server";

import { Bell as AnimatedBell } from "@/components/icons/animated/bell";
import { Bell, BellIcon } from "@/components/icons/bell";

const modules = import.meta.glob<Record<string, ComponentType>>("./components/icons/*.tsx", {
  eager: true,
});
const files = Object.entries(modules).filter(([file]) => !file.endsWith("/icon.tsx"));
for (const [file, exported] of files) {
  for (const Icon of Object.values(exported)) {
    if (!renderToStaticMarkup(<Icon />).startsWith("<svg ")) throw new Error(`${file} is broken`);
  }
}

const html = renderToStaticMarkup(
  <button type="button" className="text-red-500">
    <Bell className="size-4" variant="bold" ref={() => {}} />
    <BellIcon title="Alerts" size={16} strokeWidth={1.25} onClick={() => {}} />
  </button>
);
// The animated icon takes the props of the static one, plus `animate`.
const animated = renderToStaticMarkup(
  <AnimatedBell animate={["hover", "focus"]} variant="bold" title="Ringing" ref={() => {}} />
);
for (const part of ['class="size-4"', 'stroke-width="2.5"', "<title>Alerts</title>"]) {
  if (!html.includes(part)) throw new Error(`${part} is missing in ${html}`);
}
for (const part of ['stroke-width="2.5"', "<title>Ringing</title>"]) {
  if (!animated.includes(part)) throw new Error(`${part} is missing in ${animated}`);
}
console.log(`${files.length} icons rendered with React ${version}`);
