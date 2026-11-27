// TODO: write documentation about fonts and typography along with guides on how to add custom fonts in own
// markdown file and add links from here

import { Platform } from "react-native"

export const customFontsToLoad = {
  "Inter-Black": require("../assets/fonts/Inter-Black.ttf"),
  "Inter-Bold": require("../assets/fonts/Inter-Bold.ttf"),
  "Inter-ExtraBold": require("../assets/fonts/Inter-ExtraBold.ttf"),
  "Inter-ExtraLight": require("../assets/fonts/Inter-ExtraLight.ttf"),
  "Inter-Light": require("../assets/fonts/Inter-Light.ttf"),
  "Inter-Medium": require("../assets/fonts/Inter-Medium.ttf"),
  "Inter-Regular": require("../assets/fonts/Inter-Regular.ttf"),
  "Inter-SemiBold": require("../assets/fonts/Inter-SemiBold.ttf"),
  "Inter-Thin": require("../assets/fonts/Inter-Thin.ttf")
}

const fonts = {
  helveticaNeue: {
    // iOS only font.
    thin: "HelveticaNeue-Thin",
    light: "HelveticaNeue-Light",
    normal: "Helvetica Neue",
    medium: "HelveticaNeue-Medium",
  },
  courier: {
    // iOS only font.
    normal: "Courier",
  },
  sansSerif: {
    // Android only font.
    thin: "sans-serif-thin",
    light: "sans-serif-light",
    normal: "sans-serif",
    medium: "sans-serif-medium",
  },
  monospace: {
    // Android only font.
    normal: "monospace",
  },
  inter: {
    black: "Inter-Black",
    bold:  "Inter-Bold",
    extraBold: "Inter-ExtraBold",
    extraLight: "Inter-ExtraLight",
    light: "Inter-Light",
    medium: "Inter-Medium",
    normal: "Inter-Regular",
    semiBlod: "Inter-Regular",
    thin: "Inter-Thin",
  },
}

export const typography = {
  /**
   * The fonts are available to use, but prefer using the semantic name.
   */
  fonts,
  /**
   * The primary font. Used in most places.
   */
  primary: fonts.inter,
  /**
   * An alternate font used for perhaps titles and stuff.
   */
  secondary: Platform.select({ ios: fonts.helveticaNeue, android: fonts.sansSerif }),
  /**
   * Lets get fancy with a monospace font!
   */
  code: Platform.select({ ios: fonts.courier, android: fonts.monospace }),
}
