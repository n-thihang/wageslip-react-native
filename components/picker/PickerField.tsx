import { View, TextStyle, ViewStyle, Platform } from "react-native"
import React from "react"
import { Button } from "../button/Button"
import { typography } from "../../theme"
import DateTimePickerModal from "react-native-modal-datetime-picker"
import MemberPicker from "../picker/MemberPicker"
import { Text } from "../input/Text"
import { TxKeyPath } from "../../i18n"
import CustomPicker from "./CustomPicker"
type Props = {
  onDisplay: () => void
  onCancel: () => void
  onConfirm: (value: any) => void
  show: boolean
  value: any
  valueString: any
  label: string
  mode: "date" | "time" | "select" | "countdown" | "datetime"
  initData?: any
  labeltx?: TxKeyPath
  buttonStyle?:ViewStyle
}

const PickerField: React.FC<Props> = ({
  initData,
  onDisplay,
  onCancel,
  onConfirm,
  show,
  value,
  valueString,
  label,
  mode,
  labeltx,
  buttonStyle
}) => {
  return (
    <>
      {mode === "date" || mode === "time" || mode === "datetime" ? (
        <>
          <Text testID="textLabel" style={$textLabel} tx={labeltx}>
            {label}
          </Text>
          <Button
            testID="buttonField"
            text={valueString}
            style={[$textInput,buttonStyle, { justifyContent: "flex-start" }]}
            textStyle={$textButtonPlaceholder}
            onPress={onDisplay}
          ></Button>
          <DateTimePickerModal
            isDarkModeEnabled={false}
            textColor="black"
            buttonTextColorIOS="black"

            testID="dateTimePicker"
            isVisible={show}
            mode={mode}
            date={value}
            onConfirm={(value) => {
              onCancel()
              onConfirm(value)
            }}
            onCancel={onCancel}
          />
        </>
      ) : (
        <>
          <Text testID="textLabel" style={$textLabel} tx={labeltx}>
            {label}
          </Text>
          <CustomPicker
          members={initData}
          onHide={onCancel}
          onPress={onDisplay}
          onSelect={(value: string) => {
            onConfirm(initData.find((e) => e.value === value.toString()))
          }}
          opened={show}
          value={value.toString()}
          />
        </>
      )}
    </>
  )
}

export default PickerField

const $textLabel: TextStyle = {
  //marginLeft: 12,
  marginTop: 8,
  fontFamily: typography.fonts.inter.normal,
  fontSize: 14,
  fontStyle: "normal",
  fontWeight: "400",
  color: "#333333",
}
const $textInput: ViewStyle = {
  backgroundColor: "#FFFFFF",
//margin: 12,
  marginBottom: 0,
  height: 40,
  paddingHorizontal: 0,
  paddingVertical: 0,
  minHeight: 41.6,
  borderWidth:0
}
const $textButtonPlaceholder: TextStyle = {
  color: "#564E4A",
  fontSize: 16,
  fontFamily: typography.fonts.inter.normal,
  marginLeft: 12,
}
const $textPlaceholder: TextStyle = {
  height: 40,
  flex: 1,
  paddingHorizontal: 0,
  paddingVertical: 0,
  minHeight: 41.6,
}
