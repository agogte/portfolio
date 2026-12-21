module.exports = {
  theme: {
    extend: {
      colors: {
        canvas: "rgb(var(--c-canvas) / <alpha-value>)",
        alt: "rgb(var(--c-alt) / <alpha-value>)",
        tile: "rgb(var(--c-tile) / <alpha-value>)",
        thumb: "rgb(var(--c-thumb) / <alpha-value>)",
        action: "rgb(var(--c-action) / <alpha-value>)",
        focus: "rgb(var(--c-focus) / <alpha-value>)",
        surface: "rgb(var(--c-surface) / <alpha-value>)",
        ink: "rgb(var(--c-ink) / <alpha-value>)",
        "ink-2": "rgb(var(--c-ink-2) / <alpha-value>)",
        "ink-3": "rgb(var(--c-ink-3) / <alpha-value>)",
        accent: "rgb(var(--c-accent) / <alpha-value>)",
        line: "var(--hairline)",
        fill: "var(--fill)",
      },
      fontFamily: {
        sans: ["-apple-system", "BlinkMacSystemFont", "Inter", "system-ui", "sans-serif"],
      },
      maxWidth: {
        shell: "1060px",
      },
      transitionTimingFunction: {
        DEFAULT: "var(--spring-snappy)",
      },
    },
  },
  plugins: [],
};
