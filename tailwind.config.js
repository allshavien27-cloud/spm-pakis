module.exports = {
  content: ['./dist/index.html', './dist/assets/app.js', './dist/assets/sync.js'],
  theme: { extend: {
    fontFamily: { sans: ['"Plus Jakarta Sans"','system-ui','sans-serif'], mono: ['"JetBrains Mono"','monospace'] },
    colors: {
  "teal": {
    "50": "#effaf8",
    "100": "#d5f2ee",
    "200": "#aae4dd",
    "300": "#74d0c8",
    "400": "#3db5ad",
    "500": "#1a9a94",
    "600": "#0f7f7d",
    "700": "#0f6665",
    "800": "#105151",
    "900": "#124443",
    "950": "#062b2b"
  },
  "indigo": {
    "50": "#eef3fb",
    "100": "#dbe5f6",
    "200": "#bccdee",
    "300": "#8eaadf",
    "400": "#5b80cc",
    "500": "#3b62b8",
    "600": "#2f5496",
    "700": "#274680",
    "800": "#213a6b",
    "900": "#1e3a6d",
    "950": "#13264a"
  },
  "emerald": {
    "50": "#effaf2",
    "100": "#d6f1de",
    "200": "#b0e3c1",
    "300": "#7dcd98",
    "400": "#4fb274",
    "500": "#2f9a5a",
    "600": "#237d49",
    "700": "#1f633b",
    "800": "#1c4f31",
    "900": "#17402a",
    "950": "#0b2417"
  }
}
  } },
  plugins: []
};
