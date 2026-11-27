import { StyleSheet, Text, View, ViewStyle, StyleProp } from "react-native"
import React from "react"
import { MaterialCommunityIcons } from "@expo/vector-icons"
import Colors from "../../../constants/Colors"
import { typography } from "../../../theme"

// define props type
type NotifyItemProps = {
    item: any
    containerStyle?: any
}
const NotifyItem = (props: NotifyItemProps) => {
    const { item, containerStyle } = props
  return (
    <View style={{...styles.item, ...containerStyle}}>
      <MaterialCommunityIcons
        name={selectIconNameByAppType(item.AppType)}
        size={20}
        color={Colors.grey}
        style={{ marginRight: 6 }}
      />
      <Text
        style={{
          color: "#8A8D93",
          fontFamily: typography.fonts.inter.normal,
          fontSize: 14,
          fontStyle: "normal",
          fontWeight: "600",
        }}
      >
        {item.Mess + " " + item.AppType + " " + "application(s) (" + item.Date + ")"}
      </Text>
    </View>
  )
}

export default NotifyItem

const selectIconNameByAppType = (appType: string) => {
  switch (appType) {
    case "Day off":
      return "account-alert-outline"
    case "Edit time":
      return "account-edit-outline"
    case "Email":
      return "account-edit-outline"
    case "Overtime":
      return "account-arrow-right-outline"
    case "Menstrual leave":
      return "account-star-outline"
    case "Going out":
      return "account-arrow-right-outline"
    default:
      return "calendar"
  }
}

const styles = StyleSheet.create({
  item: {
    display: "flex",
    flexDirection: "row",
    alignItems: "center",
    // marginVertical: 8,
    paddingLeft: 9,
  },
  hr: {
    borderBottomColor: "#c4c4c4",
    borderBottomWidth: 1,
    width: "100%",
  },
})
