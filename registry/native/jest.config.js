/**
 * Unit tests for the React Native icons, on jest-expo with React Native
 * Testing Library. A second project renders them with react-native-web in
 * jsdom (`*.web.test.tsx`), because Expo apps run in browsers too.
 *
 * @type {import("jest").Config}
 */
const shared = {
  moduleNameMapper: {
    "^@/registry/native/(.*)$": "<rootDir>/$1",
  },
};

module.exports = {
  projects: [
    {
      ...shared,
      displayName: "native",
      preset: "jest-expo",
      testMatch: ["<rootDir>/tests/**/*.test.tsx"],
      testPathIgnorePatterns: ["/node_modules/", "\\.web\\.test\\.tsx$"],
    },
    {
      ...shared,
      displayName: "web",
      preset: "jest-expo/web",
      testMatch: ["<rootDir>/tests/**/*.web.test.tsx"],
      // The web preset leaves out the Babel preset the default one passes,
      // and there is no babel.config.js here.
      transform: {
        "\\.[jt]sx?$": [
          "babel-jest",
          {
            presets: [require.resolve("expo/internal/babel-preset")],
            caller: { name: "metro", bundler: "metro", platform: "web" },
          },
        ],
      },
    },
  ],
};
