import { View, Text, ViewStyle, TextStyle } from "react-native"
import React from "react"
import { RoomBookingType } from "../../../types/RoomBooking.types"
import { formatDateString } from "../../../utils/formatDate"
import { typography } from "../../../theme"

type Props = {
  item: RoomBookingType
}

export const BookingItem: React.FC<Props> = ({ item }) => {
  const StartTime = new Date(parseInt(item.StartTime))
  const EndTime = new Date(parseInt(item.EndTime))
  const daysOfWeek = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"]
  return (
    <View style={$containerItem} testID="container">
      <Text style={$text} testID="roomName">{item.RoomName}</Text>
      <View style={{flex:1,flexDirection:'row',alignItems:'center'}} testID="body">
        <View style={$containerContent} testID="bodyLeft">
          <Text style={$textTitle} testID="dayStartTime">{("0" + StartTime.getDate()).slice(-2)}</Text>
          <Text style={$textNote} testID="dateStartTime">{`${daysOfWeek[StartTime.getDay()]}`}</Text>
        </View>
        <View style={$containerContent} testID="bodyRight">
          <Text style={$textTitle} testID="title">{item.Title}</Text>
          <Text style={$textNote} testID="duringTime">{`${formatDateString(StartTime, "hh:mm")} - ${formatDateString(EndTime,"hh:mm")}`}</Text>
        </View>
      </View>
    </View>
  )
}
const $containerItem: ViewStyle = {
  flex: 1,
  marginBottom: 10,
  backgroundColor: "#fff",
  height: "100%",
  paddingHorizontal: 10,
  paddingVertical: 10,
}
const $containerContent: ViewStyle = {  flexDirection: "column", marginTop: 10,marginRight:12 }
const $text: TextStyle = {
  color: "#333",
  fontFamily: typography.fonts.inter.medium,
  fontSize: 14,
  fontStyle: "normal",
  fontWeight: "400",
  lineHeight: 14,
}
const $textTitle: TextStyle = {
  color: "#333",
  fontFamily: typography.fonts.inter.bold,
  fontSize: 14,
  fontStyle: "normal",
  fontWeight: "500",
  lineHeight: 14,
}
const $textNote: TextStyle = {
  color: "#8A8D93",
  fontFamily: typography.fonts.inter.normal,
  fontSize: 12,
  fontStyle: "normal",
  fontWeight: "400",
  lineHeight: 12,
  marginTop: 10
}
export default BookingItem
