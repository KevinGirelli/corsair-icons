// Generated from icons/regular/clock.svg. Edit the SVG instead.
import { Circle, Path } from "react-native-svg";

import { createIcon } from "@/registry/native/components/icons/icon";

export const Clock = /* @__PURE__ */ createIcon("clock", {
  regular: (
    <>
      <Circle cx="12" cy="12" r="10" />
      <Path d="M12 6v6l4 2" />
    </>
  ),
  sharp: true,
  filled: <Path d="M2 12a10 10 0 1 0 20 0a10 10 0 1 0 -20 0zM14 6L14 10.764L16.894 12.211A2 2 0 0 1 17.789 14.894A2 2 0 0 1 15.106 15.789L11.106 13.789A2 2 0 0 1 10 12L10 6A2 2 0 0 1 12 4A2 2 0 0 1 14 6z" fillRule="evenodd" />,
  tone: <Circle cx="12" cy="12" r="10" />,
});
export { Clock as ClockIcon };
