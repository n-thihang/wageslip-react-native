import { View, Text, Platform, ViewStyle, TextStyle } from "react-native"
import React from "react"
import { Button } from "../Button"
import { formatDateString } from "../../utils/formatDate"
import { typography } from "../../theme"
import { useStores } from "../../models"
import { observer } from "mobx-react-lite"
import DateTimePickerModal from "react-native-modal-datetime-picker"

type Props = {}

const ButtonDate = observer((props: Props) => {
  const {
    timerStore: { timer, setTime },
  } = useStores()
  const [show, setShow] = React.useState<boolean>(false)
  return (
    <>
      <Button
        text={formatDateString(timer, "dd/mm/yyyy")}
        style={[$textInput, $textPlaceholder]}
        textStyle={{
          color: "#564E4A",
          fontSize: 16,
          fontFamily: typography.fonts.inter.normal,
          backgroundColor: "#fff",
        }}
        onPress={() => {
          setShow(true)
        }}
        testID="button"
      ></Button>
      <DateTimePickerModal
        testID="dateTimePicker"
        
        isDarkModeEnabled={false}
        textColor="#EE4235"
        buttonTextColorIOS="#EE4235"

        isVisible={show}
        mode="date"
        date={timer}
        onConfirm={(value) => {
          setTime(value), setShow(false)
        }}
        onCancel={() => {
          setShow(false)
        }}
      />
    </>
  )
})

export default ButtonDate
const $textInput: ViewStyle = {
  backgroundColor: "#FFFFFF",
  flex: 1,
  borderWidth:0,
  // marginVertical: 8,
}
const $textPlaceholder: TextStyle = {
  backgroundColor: "#FFFFFF",
  height: 40,
  flex: 1,
  paddingHorizontal: 0,
  paddingVertical: 0,
  minHeight: 40,
  maxHeight:40
}
