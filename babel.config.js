module.exports = function (api) {
  api.cache(true);
  return {
    presets: [
      ["babel-preset-expo", { sxImportSource: "nativewind" }],
      "nativewind/babel",
    ],
    plugins: [
      "react-native-reanimated/plugin", // WAJIB paling bawah
    ],
  };
};
