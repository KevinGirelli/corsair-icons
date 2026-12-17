import type { ComponentType } from "react";
import { ScrollView } from "react-native";

// Written by `pnpm verify:native` after the install, so that `expo export`
// bundles every icon.
import * as installed from "./src/installed";

const icons = Object.values(installed) as ComponentType<{ size?: number; color?: string }>[];

export default function App() {
  return (
    <ScrollView>
      {icons.map((Icon, index) => (
        <Icon key={index} size={32} color="tomato" />
      ))}
    </ScrollView>
  );
}
