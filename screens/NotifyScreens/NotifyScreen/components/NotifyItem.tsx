import { StyleSheet, Text, View, ViewStyle, StyleProp } from "react-native"
import React from "react"
import { MaterialCommunityIcons } from "@expo/vector-icons"
import { Dimensions } from "react-native"
import  Colors from  "../../../../constants/Colors"
import { typography } from "../../../../theme"

const screenWidth = Dimensions.get("window").width
const screenHeight = Dimensions.get("window").height
const elementHeight = screenHeight * 0.055
// define props type
type NotifyItemProps = {
  item: any
  containerStyle?: any
}
const NotifyItem = (props: NotifyItemProps) => {
  const { item } = props
  return (
    <View style={{ ...styles.item, height: elementHeight, backgroundColor: Colors.white }}>
      <MaterialCommunityIcons
        name={selectIconNameByAppType(item.AppType)}
        size={20}
        color={Colors.primary}
        style={{ marginRight: 10 }}
      />
      <View style={{ flexDirection: "row", flex: 1, justifyContent: "space-between" }}>
        <Text
          style={{
            color: Colors.black,
            fontFamily: typography.fonts.inter.normal,
            fontSize: 14,
            fontStyle: "normal",
            fontWeight: "400",
          }}
        >
          {item.Mess + " " + item.AppType + " " + "application(s)"}
        </Text>
        <Text
          style={{
            color: Colors.grey,
            fontFamily: typography.fonts.inter.normal,
            fontSize: 12,
            fontStyle: "normal",
            fontWeight: "400",
            lineHeight: 16,
            marginRight: 15,
          }}
        >
          {item.Date}
        </Text>
      </View>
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
    paddingLeft: 15,
  },
  hr: {
    borderBottomColor: "#c4c4c4",
    borderBottomWidth: 1,
    width: "100%",
  },
})
