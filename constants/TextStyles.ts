import { typography } from "../theme/typography"
import { StyleProp } from "react-native"
import { TextStyle } from "react-native"
import Colors from "./Colors"

export const headerStyle: TextStyle = {
  fontFamily: typography.fonts.inter.normal,
  fontSize: 18,
  fontWeight: "500",
  lineHeight: 20,
}

export const detailHeaderStyle: TextStyle = {
  fontFamily: typography.fonts.inter.normal,
  fontSize: 14,
  fontWeight: "bold",
  color: "#333333",
  alignSelf: "flex-end",
  lineHeight: 16,
}

export const tabBarLabelStyle: TextStyle = {
  textAlign: "justify",
  fontFamily: typography.fonts.inter.normal,
  fontSize: 10,
  fontStyle: "normal",
  fontWeight: "400",
}
