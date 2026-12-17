// Renders every installed icon with this project's version of React.
import { version, type ComponentType } from "react";
import { renderToStaticMarkup } from "react-dom/server";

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
for (const part of ['class="size-4"', 'stroke-width="2.5"', "<title>Alerts</title>"]) {
  if (!html.includes(part)) throw new Error(`${part} is missing in ${html}`);
}
console.log(`${files.length} icons rendered with React ${version}`);
