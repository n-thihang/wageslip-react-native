import React, { useState } from "react"
import {
  View,
  TouchableOpacity,
  TextInput,
  Platform,
  ViewStyle,
  StyleSheet,
  TextStyle,
} from "react-native"
import DateTimePickerModal from "react-native-modal-datetime-picker"
import Colors from "../../constants/Colors"

interface InputDateTimePickerProps {
  label: string
  value: Date
  onChange: (date: Date) => void
}

export const InputDateTimePicker: React.FC<InputDateTimePickerProps> = ({
  label,
  value,
  onChange,
}) => {
  const [showPicker, setShowPicker] = useState<boolean>(false)

  const handleDateChange = (selectedDate: Date) => {
    setShowPicker(false)
    onChange(selectedDate)
  }

  const showDateTimePicker = () => {
    setShowPicker(true)
  }

  const hideDateTimePicker = () => {
    setShowPicker(false)
  }

  const formatDateTime = (date: Date) => {
    const day = String(date.getDate()).padStart(2, "0")
    const month = String(date.getMonth() + 1).padStart(2, "0")
    const year = date.getFullYear()
    const hours = String(date.getHours()).padStart(2, "0")
    const minutes = String(date.getMinutes()).padStart(2, "0")

    return `${day}/${month}/${year} ${hours}:${minutes}`
  }

  const renderDateTimePicker = () => {
    if (Platform.OS === "ios") {
      return (
        <DateTimePickerModal
          isVisible={showPicker}
          mode="datetime"
          date={value}
          onConfirm={handleDateChange}
          onCancel={hideDateTimePicker}
          style={{ height: 42 }}
        />
      )
    }

    return (
      <DateTimePickerModal
        isVisible={showPicker}
        mode="datetime"
        date={value}
        onConfirm={handleDateChange}
        onCancel={hideDateTimePicker}
        display="default"
        style={{ height: 42 }}
      />
    )
  }

  return (
    <View style={$inputDateTime}>
      <TouchableOpacity onPress={showDateTimePicker}>
        <TextInput
          editable={false}
          placeholder={label}
          value={formatDateTime(value)}
          placeholderTextColor="#f00"
          style={[$inputPlaceHolder, { height: 42 }]}
        />
      </TouchableOpacity>

      {renderDateTimePicker()}
    </View>
  )
}

const $inputPlaceHolder: TextStyle = {
  color: Colors.black,
}
const $inputDateTime: ViewStyle = {
  backgroundColor: "#FFFFFF",
  borderWidth: 0,
  borderRadius: 5,
  borderColor: Colors.greyBorderInput,
  paddingHorizontal: 12,
}
