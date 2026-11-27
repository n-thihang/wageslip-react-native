import { MixedStyleDeclaration } from "react-native-render-html"
import { typography } from "./typography"

export const tagsStyles: Record<string, MixedStyleDeclaration> = {
  span: {
    color: "#8A8D93",
    fontFamily: typography.fonts.inter.normal,
    fontSize: 12,
    fontWeight: "400" as const,
  },
  ul: {
    display: "flex",
    fontFamily: typography.fonts.inter.normal,
    fontSize: 12,
    lineHeight: 18,
  },
  ol: {
    display: "flex",
    fontFamily: typography.fonts.inter.normal,
    fontSize: 12,
    lineHeight: 18,
  },
  //   li: {
  //     fontFamily: typography.fonts.inter.normal,
  //     fontSize: 12,
  //   },
  strong: {
    fontFamily: typography.fonts.inter.normal,
    fontSize: 12,
    fontWeight: "500" as const,
  },
}

export const baseStyle: MixedStyleDeclaration = {
  fontFamily: typography.fonts.inter.normal,
  fontSize: 12,
}
