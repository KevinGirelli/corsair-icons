// Generated from icons/regular/circle-alert.svg. Edit the SVG instead.
import { Circle, Line, Path } from "react-native-svg";

import { createIcon } from "@/registry/native/components/icons/icon";

export const CircleAlert = /* @__PURE__ */ createIcon("circle-alert", {
  regular: (
    <>
      <Circle cx="12" cy="12" r="10" />
      <Line x1="12" y1="8" x2="12" y2="12" />
      <Line x1="12" y1="16" x2="12.01" y2="16" />
    </>
  ),
  sharp: true,
  filled: <Path d="M2 12a10 10 0 1 0 20 0a10 10 0 1 0 -20 0zM14 8L14 12A2 2 0 0 1 12 14A2 2 0 0 1 10 12L10 8A2 2 0 0 1 12 6A2 2 0 0 1 14 8zM10 16a2 2 0 1 0 4 0a2 2 0 1 0 -4 0z" fillRule="evenodd" />,
  tone: <Circle cx="12" cy="12" r="10" />,
});
export { CircleAlert as CircleAlertIcon };
