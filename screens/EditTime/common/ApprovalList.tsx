import { Text, View, TextStyle, ViewStyle, TouchableOpacity } from "react-native"
import React from "react"
import { typography } from "../../../theme"
import { Octicons } from "@expo/vector-icons"

type Props = {
  name: string
  position: string
  section: string
  prioritize: number
  employeeID: string
  onRemove: (value: string) => void
}

const ApprovalList: React.FC<Props> = ({
  name,
  position,
  prioritize,
  section,
  onRemove,
  employeeID,
}) => {
  return (
    <View style={$container} testID="container">
      <View style={{ flexDirection: "column" }} testID="containerContent">
        <Text style={$textLabelName} testID="textName">{name}</Text>
        <Text style={$textLabelPosition} testID="textPosition">{position}</Text>
      </View>
      <View style={$containerAction} testID="containerAction">
        <Text style={$textSectionName} testID="textSection">{section}</Text>
        {prioritize !== 3 && (
          <TouchableOpacity
            testID="button"
            style={{ marginRight: 16 }}
            onPress={() => {
              onRemove(employeeID)
            }}
          >
            <Octicons name="trash" size={16} color="red" testID="icon" />
          </TouchableOpacity>
        )}
      </View>
    </View>
  )
}

export default ApprovalList

const $container: ViewStyle = {
  flex: 1,
  flexDirection: "row",
  justifyContent: "space-between",
  backgroundColor: "#fff",
  borderRadius: 5,
  paddingBottom: 8,
  alignItems: "center",
}
const $textLabelName: TextStyle = {
  marginLeft: 8,
  marginTop: 8,
  fontFamily: typography.fonts.inter.bold,
  fontSize: 12,
  fontStyle: "normal",
  fontWeight: "500",
  color: "#333",
  lineHeight: 20,
}
const $textLabelPosition: TextStyle = {
  marginLeft: 8,
  color: "#8A8D93",
  fontFamily: typography.fonts.inter.normal,
  fontSize: 12,
  fontStyle: "normal",
  fontWeight: "400",
  lineHeight: 12,
  letterSpacing: -0.4,
}
const $textSectionName: TextStyle = {
  marginRight: 16,
  color: "#8A8D93",
  fontFamily: typography.fonts.inter.normal,
  fontSize: 12,
  fontStyle: "normal",
  fontWeight: "400",
  lineHeight: 12,
  letterSpacing: -0.4,
}
const $containerAction : ViewStyle = { flexDirection: "row", alignItems: "center", marginTop: 8 }