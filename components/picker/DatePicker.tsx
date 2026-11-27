import {TextStyle, ViewStyle } from "react-native"
import DateTimePickerModal from "react-native-modal-datetime-picker"
import React from "react"
import { typography } from "../../theme"
type IOSDisplay = "default" | "compact" | "inline" | "spinner"
type Props = {
  type: IOSDisplay
  visible: boolean
  onConfirm: (value: Date) => void
  onCancel: () => void
  modalStyle?: ViewStyle
  containerStyle?: ViewStyle
  themeVariant: "dark" | "light"
  mode: "date" | "time" | "datetime"
  value: Date
}

const DatePicker: React.FC<Props> = ({
  visible,
  mode,
  onConfirm,
  onCancel,
  modalStyle,
  themeVariant,
  type,
  value,
}) => {
  const [time, setTime] = React.useState(value)
  const $styleButton = [$textInput]
  if (!visible) return <></>
  return (
    <DateTimePickerModal
      testID="dateTimePicker"
      isVisible={visible}
      mode={mode}
      date={value}
      onConfirm={(value) => {
        onCancel()
        onConfirm(value)
      }}
      onCancel={onCancel}
    />
  )
}

export default DatePicker
const $textInput: ViewStyle = {
  backgroundColor: "#FFFFFF",
  flex: 1,
  margin: 12,
  maxHeight: 40,
}
const $modalStyle: ViewStyle = {
  flex: 1,
  justifyContent: "center",
  alignItems: "center",
  alignContent: "center",
}
const $container: ViewStyle = {
  backgroundColor: "rgba(51, 51, 51, 0.59)",
  width: "100%",
  height: "100%",
  flex: 1,
  justifyContent: "center",
  alignItems: "center",
}
const $textButton: TextStyle = {
  color: "#333",
  fontSize: 16,
  fontFamily: typography.fonts.inter.bold,
}
