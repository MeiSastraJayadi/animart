import { defineConfig, createSystem, defaultConfig } from "@chakra-ui/react"

const config = defineConfig({
  theme: {
    
    // config: {
    //   initialColorMode: "light",
    //   useSystemColorMode: false,
    // },

    tokens: {
      colors: {
        tealLight: { value: "#40E0D0" }, 
        tealDark: { value: "#14B8A6" },  

        bgLight:  { value: "#FAFAFA" },
        bgDark:   { value: "#0F172A" },
        textLight:{ value: "#0F172A" },
        textDark: { value: "#F1F5F9" },
      },
    },

    semanticTokens: {
      colors: {
        bg: {
          value: { _light: "{colors.bgLight}", _dark: "{colors.bgDark}" },
        },
        text: {
          value: { _light: "{colors.textLight}", _dark: "{colors.textDark}" },
        },
        brand: {
          value: { _light: "{colors.tealLight}", _dark: "{colors.tealDark}" },
        },
        surface: {
          value: { _light: "#FFFFFF", _dark: "#1E293B" },
        },
      },
    },

    breakpoints: {
      sm: "320px",
      md: "768px",
      lg: "960px",
      xl: "1200px",
    },

    keyframes: {
      fade: {
        from: { opacity: 0 },
        to:   { opacity: 1 },
      },
    },
  },
})

const theme = createSystem(defaultConfig, config)
export default theme
