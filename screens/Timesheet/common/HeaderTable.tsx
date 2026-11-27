import { StyleSheet,  View, ViewStyle, ViewComponent, TextStyle } from "react-native"
import React from "react"
import { typography } from "../../../theme"
import { Icon, iconRegistry } from "../../../components/icon/Icon"
import { Text } from "../../../components/input/Text"
import { TxKeyPath } from "../../../i18n"
import { MaterialCommunityIcons } from "@expo/vector-icons"

interface Props {
  labelTx?:TxKeyPath
  label: string
  dateNumber: string
  dateString: string
  icon?: keyof typeof iconRegistry
  headerContrainerStyle?: ViewStyle
  bodyContrainerStyle?: ViewStyle
  textLabelStyle?: TextStyle
  textDateNumberStyle?: TextStyle
  textDateStringStyle?: TextStyle
  testID?:string
}

const HeaderTable: React.FC<Props> = ({
  icon,
  label,
  dateNumber,
  dateString,
  headerContrainerStyle,
  bodyContrainerStyle,
  textLabelStyle,
  textDateNumberStyle,
  textDateStringStyle,
  testID,
  labelTx
}) => {
  return (
    <View testID={`container-headerTable${testID}`} style={[$container, headerContrainerStyle]}>
      <View testID="container1" style={[$containerColum1, bodyContrainerStyle]}>
        <MaterialCommunityIcons testID="icon" name="calendar-range" size={20} color="#EE4235" style={{ marginRight: 12 }} />
        <Text testID="textLabel" style={[$textIcon, textLabelStyle]} tx={labelTx}>
          {label}
        </Text>
      </View>
      <View testID="container2" style={[$containerColum2, bodyContrainerStyle]}>
        <Text testID="textNumber" style={[$textBodyNumber, textDateNumberStyle]}>
          {dateNumber}
        </Text>
        <Text testID="textString" style={[$textBodyString, textDateStringStyle]}>
          {dateString}
        </Text>
      </View>
    </View>
  )
}

export default HeaderTable

const $container: ViewStyle = {
  flexDirection: "row",
  alignItems:'center',
  justifyContent: "space-between",
  marginHorizontal: 10,
  marginVertical:8,
  flex:1
}

const $containerColum1: ViewStyle = { flexDirection: "row" }
const $containerColum2: ViewStyle = {
  flexDirection: "row",
  alignItems: "flex-end",
  backgroundColor: "#FDCEDF",
  padding: 4,
  borderRadius: 5,
}
const $textIcon: TextStyle = {
  fontWeight: "500",
  fontSize: 14,
  lineHeight: 14,
  fontFamily: typography.fonts.inter.medium,
  alignSelf: "center",
}
const $textBodyNumber: TextStyle = {
  fontWeight: "600",
  fontSize: 16,
  lineHeight: 16,
  fontFamily: typography.fonts.inter.bold,
  color: "#EE4235",
}
const $textBodyString: TextStyle = {
  fontWeight: "400",
  fontSize: 10,
  lineHeight: 10,
  fontFamily: typography.fonts.inter.normal,
  color: "#EE4235",
}
