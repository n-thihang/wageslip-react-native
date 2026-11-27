import { StyleSheet, View, ViewStyle, TextStyle } from "react-native"
import React from "react"
import { typography } from "../../../theme"
import { TouchableOpacity } from "react-native-gesture-handler"
import { TxKeyPath } from "../../../i18n"
import { Text } from "../../../components/input/Text"
type StatusType =
  | "Active"
  | "Normal"
  | "Negative"
  | "Pending"
  | "Proccessing"
  | "Approved"
  | "Rejected"
  | "FinallyApproved"
  | "Cancelled"
interface Props {
  data?: string
  type: "active" | "negative"
  label: string
  labelTx?: TxKeyPath
  value: string
  containerStyle?: ViewStyle
  textKeyStyle?: TextStyle
  textValueStyle?: TextStyle
  testID?: string
  onHandle?: () => void
}

const BodyTable: React.FC<Props> = ({
  type,
  data,
  label,
  value,
  containerStyle,
  textKeyStyle,
  textValueStyle,
  testID,
  onHandle,
  labelTx,
}) => {
  const styleTime: Record<string, TextStyle> = {
    Active: $textValueActive,
    Normal: $textValueNormal,
    Negative: $textValueNegative,
    Pending: $Pending,
    Proccessing: $Proccessing,
    Approved: $Approved,
    Rejected: $Rejected,
    FinallyApproved: $FinallyApproved,
    Cancelled: $Cancelled,
  }
  const selectStyle = (status: string): StatusType => {
    switch (status) {
      case "0":
        return "Pending"
      case "1":
        return "Proccessing"
      case "2":
        return "Approved"
      case "3":
        return "Rejected"
      case "4":
        return "FinallyApproved"
      case "5":
        return "Cancelled"
      default:
        return "Normal"
    }
  }
  const _content = (data: string) => {
    if (!data.includes(";")) {
      if (!data.includes("|")) return { content: data, status: "6" }
      return { content: data.split("|")[0], status: data.split("|")[1].trim() }
    }
    let arrData = data.split(";")
    let content = ""
    let status = "6"
    arrData.forEach((e, i) => {
      if (!e.includes("|")) {
        content = e
        status = "6"
      }
      content = e.split("|")[0]
      status = e.split("|")[1].trim()
    })
    return {
      content,
      status,
    }
  }

  const renderTextValue = () => {
    if (data) {
      const { content, status } = _content(data)
      const typeStyle = type === "negative" ? "Normal" : selectStyle(status)
      return (
  //marginVertical: 6,
        <Text testID={`textValue`} style={[styleTime[typeStyle], textValueStyle, $text,]}>
          {content}
        </Text>
      )
    } else {
      return (
        <Text testID="textValue" style={[styleTime["Normal"], textValueStyle, $text,]}>
          {value}
        </Text>
      )
    }
  }
  return (
    <View testID={`container${testID}`} style={[$container, containerStyle,]}>
      <Text testID="textLabel" style={[$textKey, textKeyStyle,]} tx={labelTx}>
        {label}
      </Text>

      <TouchableOpacity onPress={onHandle} testID="button">
        {renderTextValue()}
      </TouchableOpacity>
    </View>
  )
}

export default BodyTable

const $container: ViewStyle = {
  flexDirection: "row",
  justifyContent: "space-between",
  alignItems: "center",
  marginHorizontal: 10,
  marginVertical:8,
  flex: 1,
}
const $containerLabel: ViewStyle = { flexDirection: "row", alignItems: "center", flex: 1 }
const $containerValue: ViewStyle = { flexDirection: "row-reverse", alignItems: "center", flex: 1 }
const $textKey: TextStyle = {
  justifyContent: "center",
  alignItems: "center",
  textAlign: "center",
  fontWeight: "500",
  fontSize: 16,
  lineHeight: 16,
  fontFamily: typography.fonts.inter.normal,
  //paddingVertical: 10,
}
const $text: TextStyle = {
  fontWeight: "500",
  fontSize: 16,
  lineHeight: 16,
  fontFamily: typography.fonts.inter.normal,
  textAlign: "right",
  //paddingVertical: 5
}
const $textValueActive: TextStyle = {
  color: "#26CF36",
}
const $textValueNormal: TextStyle = {
  color: "#000F7D",
}
const $textValueNegative: TextStyle = {
  color: "#EE4235",
}
const $Pending: TextStyle = {
  color: "#FDD835",
}
const $Proccessing: TextStyle = {
  color: "#00B0FF",
}
const $Approved: TextStyle = {
  color: "#26CF36",
}
const $Rejected: TextStyle = {
  color: "#EE4235",
}
const $FinallyApproved: TextStyle = {
  color: "#00C853",
}
const $Cancelled: TextStyle = {
  color: "#8A8D93",
}
