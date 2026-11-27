import { View, Text, TextStyle } from "react-native"
import React from "react"
import { Feather, MaterialCommunityIcons } from "@expo/vector-icons"
import { typography } from "../../../theme"
import { statusApplication } from "../../../utils/check"

type Props = {
  status: string
}

const Content = (props: Props) => {
  const color = statusApplication(props.status, "object").color
  const text = statusApplication(props.status, "object").text
  switch (props.status) {
    case "0":
      return (
        <>
          <MaterialCommunityIcons
            testID="iconContent"
            name="dots-horizontal-circle-outline"
            size={16}
            color={color}
            style={{ margin: 12 }}
          />
          <Text testID="textContent" style={[$text, { color: color }]}>
            {text}
          </Text>
        </>
      )
    case "1":
      return (
        <>
          <MaterialCommunityIcons
            testID="iconContent"
            name="clock-time-five-outline"
            size={16}
            color="red"
            style={{ margin: 12 }}
          />
          <Text testID="textContent" style={[$text, { color: "#333333" }]}>
            {text}
          </Text>
        </>
      )
    case "2":
      return (
        <>
          <Feather
            testID="iconContent"
            name="check-circle"
            size={16}
            color={color}
            style={{ margin: 12 }}
          />
          <Text testID="textContent" style={[$text, { color: "#333333" }]}>
            {text}
          </Text>
        </>
      )
    case "3":
      return (
        <>
          <Feather
            testID="iconContent"
            name="check-circle"
            size={16}
            color={color}
            style={{ margin: 12 }}
          />
          <Text testID="textContent" style={[$text, { color: "#333333" }]}>
            {text}
          </Text>
        </>
      )
    case "4":
      return (
        <>
          <Feather
            testID="iconContent"
            name="check-circle"
            size={16}
            color={color}
            style={{ margin: 12 }}
          />
          <Text testID="textContent" style={[$text, { color: "#333333" }]}>
            {text}
          </Text>
        </>
      )
    case "5":
      return (
        <>
          <Feather
            testID="iconContent"
            name="check-circle"
            size={16}
            color={color}
            style={{ margin: 12 }}
          />
          <Text testID="textContent" style={[$text, { color: "#333333" }]}>
            {text}
          </Text>
        </>
      )
    default:
      return (
        <>
          <MaterialCommunityIcons
            testID="iconContent"
            name="dots-horizontal-circle-outline"
            size={16}
            color={"black"}
            style={{ margin: 12 }}
          />
          <Text testID="textContent" style={[$text, { color: "black" }]}>
            Not Found
          </Text>
        </>
      )
  }
}

export default Content
const $text: TextStyle = {
  marginVertical: 12,
  fontFamily: typography.fonts.inter.normal,
  fontSize: 12,
  fontStyle: "normal",
  fontWeight: "400",
}
