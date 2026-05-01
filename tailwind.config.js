/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./*.js",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: "class",
  theme: {
    extend: {
      "colors": {
              "on-surface-variant": "#c2c6d6",
              "surface-bright": "#2c3a4c",
              "on-primary-fixed-variant": "#004395",
              "tertiary-fixed": "#ffdcc6",
              "surface-container-low": "#0d1c2d",
              "surface-container-highest": "#273647",
              "on-tertiary-fixed": "#311400",
              "tertiary": "#ffb786",
              "secondary-container": "#2ff801",
              "surface-tint": "#adc6ff",
              "on-primary-fixed": "#001a42",
              "on-secondary-container": "#0f6d00",
              "surface": "#051424",
              "on-primary": "#002e6a",
              "inverse-primary": "#005ac2",
              "surface-container": "#122131",
              "error": "#ffb4ab",
              "on-secondary-fixed": "#022100",
              "secondary-fixed": "#79ff5b",
              "secondary": "#d7ffc5",
              "on-secondary": "#053900",
              "surface-variant": "#273647",
              "on-secondary-fixed-variant": "#095300",
              "on-error": "#690005",
              "on-background": "#d4e4fa",
              "on-error-container": "#ffdad6",
              "on-tertiary": "#502400",
              "outline-variant": "#424754",
              "surface-container-high": "#1c2b3c",
              "error-container": "#93000a",
              "secondary-fixed-dim": "#2ae500",
              "on-tertiary-fixed-variant": "#723600",
              "outline": "#8c909f",
              "inverse-on-surface": "#233143",
              "primary-fixed": "#d8e2ff",
              "on-tertiary-container": "#461f00",
              "surface-container-lowest": "#010f1f",
              "primary-fixed-dim": "#adc6ff",
              "inverse-surface": "#d4e4fa",
              "tertiary-fixed-dim": "#ffb786",
              "tertiary-container": "#df7412",
              "primary-container": "#4d8eff",
              "surface-dim": "#051424",
              "background": "#051424",
              "primary": "#adc6ff",
              "on-surface": "#d4e4fa",
              "on-primary-container": "#00285d"
      },
      "borderRadius": {
              "DEFAULT": "0.125rem",
              "lg": "0.25rem",
              "xl": "0.5rem",
              "full": "0.75rem"
      },
      "spacing": {
              "gutter": "24px",
              "unit": "4px",
              "margin": "32px",
              "container-max": "1280px"
      },
      "fontFamily": {
              "headline-md": ["Space Grotesk"],
              "display-xl": ["Space Grotesk"],
              "label-caps": ["Space Grotesk"],
              "body-base": ["Manrope"],
              "headline-lg": ["Space Grotesk"],
              "code-sm": ["JetBrains Mono"]
      },
      "fontSize": {
              "headline-md": ["1.5rem", {"lineHeight": "1.4", "fontWeight": "500"}],
              "display-xl": ["4.5rem", {"lineHeight": "1.1", "letterSpacing": "-0.02em", "fontWeight": "700"}],
              "label-caps": ["0.75rem", {"lineHeight": "1", "letterSpacing": "0.1em", "fontWeight": "700"}],
              "body-base": ["1rem", {"lineHeight": "1.6", "fontWeight": "400"}],
              "headline-lg": ["2.5rem", {"lineHeight": "1.2", "fontWeight": "600"}],
              "code-sm": ["0.875rem", {"lineHeight": "1.5", "fontWeight": "400"}]
      }
    }
  },
  plugins: [],
}
