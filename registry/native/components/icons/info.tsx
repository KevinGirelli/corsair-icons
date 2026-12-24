// Generated from icons/regular/info.svg. Edit the SVG instead.
import { Circle, Path } from "react-native-svg";

import { createIcon } from "@/registry/native/components/icons/icon";

export const Info = /* @__PURE__ */ createIcon("info", {
  regular: (
    <>
      <Circle cx="12" cy="12" r="10" />
      <Path d="M12 16v-4" />
      <Path d="M12 8h.01" />
    </>
  ),
  sharp: true,
  filled: <Path d="M2 12a10 10 0 1 0 20 0a10 10 0 1 0 -20 0zM10 16L10 12A2 2 0 0 1 12 10A2 2 0 0 1 14 12L14 16A2 2 0 0 1 12 18A2 2 0 0 1 10 16zM10 8a2 2 0 1 0 4 0a2 2 0 1 0 -4 0z" fillRule="evenodd" />,
  tone: <Circle cx="12" cy="12" r="10" />,
});
export { Info as InfoIcon };
