import { View, Text, ViewStyle, TextStyle } from "react-native"
import React from "react"
import { FontAwesome } from "@expo/vector-icons"
import { typography } from "../../../theme"
import { statusApplication } from "../../../utils/check"
import Content from "./Content"

type Props = {
  name: string
  status: string
}

const LineData: React.FC<Props> = ({ name, status }) => {
  if(!status || !name) return;
  let color = statusApplication(status.trim(), "object").color
  return (
    <View style={$container} testID="container">
      <View style={$containerLine} testID="containerline">
        <View testID="icon">
          {status && <FontAwesome name="dot-circle-o" size={24} color={color} />}
        </View>
        <View testID="line" style={{ borderLeftWidth: 3, flex: 1, borderColor: color }}></View>
      </View>
      <View style={$card} testID="card">
        <View style={$cardHeader} testID="cardHeader">
          <Text style={$textName} testID="textName">{name}</Text>
        </View>
        <View style={$cardBody} testID="cardBody">{status && <Content status={status.trim()} />}</View>
      </View>
    </View>
  )
}

export default LineData
const $container: ViewStyle = { flexDirection: "row" }
const $containerLine: ViewStyle = {
  flexDirection: "column",
  marginHorizontal: 24,
  alignItems: "center",
}
const $card: ViewStyle = {
  flex: 1,
  margin: 12,
  borderBottomLeftRadius: 15,
  borderBottomRightRadius: 5,
  borderTopRightRadius: 5,
  backgroundColor: "#FFF",
  shadowColor: "#000",
  shadowOffset: { height: 10, width: 0 },
  shadowOpacity: 0.07,
  shadowRadius: 25.5,
  elevation: 5,
}
const $cardHeader: ViewStyle = { marginHorizontal: 16, marginTop: 12 }
const $cardBody: ViewStyle = { flexDirection: "row", alignItems: "center", marginHorizontal: 8 }
const $textName: TextStyle = {
  color: "#333333",
  fontFamily: typography.fonts.inter.normal,
  fontSize: 12,
  fontStyle: "normal",
  fontWeight: "500",
}
const $textProcess: TextStyle = {
  marginVertical: 12,
  color: "#EE4235",
  fontFamily: typography.fonts.inter.normal,
  fontSize: 12,
  fontStyle: "normal",
  fontWeight: "400",
}
const $textPending: TextStyle = {
  marginVertical: 12,
  color: "#333333",
  fontFamily: typography.fonts.inter.normal,
  fontSize: 12,
  fontStyle: "normal",
  fontWeight: "400",
}
