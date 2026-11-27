import {
  View,
  ViewStyle,
  Modal,
  Alert,
  FlatList,
  StyleProp,
  TextStyle,
  Platform,
} from "react-native"
import React from "react"
import { MemberType } from "../../types"
import { TouchableOpacity, TouchableWithoutFeedback } from "react-native-gesture-handler"
import { Picker } from "@react-native-picker/picker"
import { colors, spacing, typography } from "../../theme"
import { Text } from "../input/Text"

type ValueType = { label: string; value: string }
type Props = {
  value: number | string
  onSelect: (value: string) => void
  onHide: () => void
  opened: boolean
  containerStyle?: StyleProp<ViewStyle>[]
  inputWrapperStyle?: ViewStyle
  style?: ViewStyle
  focusInput?: () => void
  disabled?: boolean
  members: ValueType[]
  modalStyle?: ViewStyle
}

const MemberPicker: React.FC<Props> = ({
  value,
  onHide,
  opened,
  disabled,
  inputWrapperStyle,
  style,
  members,
  onSelect,
}) => {
  const [show, setShow] = React.useState<boolean>(opened)
  const $inputWrapperStyles: StyleProp<ViewStyle>[] = [inputWrapperStyle, $inputWrapperStyle]
  const $inputStyles = [$inputStyle, disabled && { color: colors.textDim }, style]
  const pickerRef = React.useRef()

  if (!value || members.length === 0) return
  return (
    <>
      {Platform.OS === "android" && (
        <View style={$containerAndroid} testID="containerAndroid">
          <Picker

            testID="pickerAndroid"
            mode="dialog"
            style={{ height: 24, color: "#564E4A",justifyContent:'center' }}
            selectedValue={value.toString()}
            onValueChange={(itemValue: string, itemIndex) => {
              onSelect(itemValue)
            }}
            selectionColor={"red"}
            
            itemStyle={{margin:0,backgroundColor:"red",color:"red",textAlign:'center',justifyContent:'center',alignItems:'center'}}
          >
            {members &&
              members.length > 0 &&
              members.map((member, index) => (
                <Picker.Item
                  key={Math.random()}
                  label={member.label}
                  value={member.value}
                  testID="pickerItem"

                />
              ))}
          </Picker>
        </View>
      )}

      {Platform.OS === "ios" && (
        <Modal animationType="slide" transparent={false} visible={opened} testID="modalIOS">
          <View style={$container} testID="container">
            <View testID="body" style={$body}>
              <TouchableOpacity testID="buttonCancel" onPress={onHide} style={$buttonCancel}>
                <Text text="Cancel" tx="button.cancel">
                  Cancel
                </Text>
              </TouchableOpacity>
              <Picker
                testID="pickerMember"
                ref={pickerRef}
                mode="dialog"
                selectionColor={"blue"}
                style={{ flex: 1, justifyContent: "center" }}
                selectedValue={value}
                onValueChange={(itemValue: string, itemIndex) => {
                  onSelect(itemValue)
                  onHide()
                }}
                onBlur={() => {
                  onHide()
                }}
              >
                {members &&
                  members.length > 0 &&
                  members.map((member, index) => (
                    <Picker.Item
                      key={index}
                      label={member.label}
                      value={member.value}
                      testID="pickerItem"
                    />
                  ))}
              </Picker>
            </View>
          </View>
        </Modal>
      )}
    </>
  )
}

export default React.memo(MemberPicker)
const $container: ViewStyle = {
  //backgroundColor: "rgba(51, 51, 51, 0.59)",
  width: "100%",
  height: "100%",
  flex: 1,
  justifyContent: "center",
  alignItems: "center",
}
const $body = {
  margin: 22,
  width: "100%",
  flex: 1,
}
const $inputWrapperStyle: ViewStyle = {
  flexDirection: "row",
  alignItems: "flex-start",
  borderWidth: 1,
  borderRadius: 4,
  backgroundColor: colors.palette.neutral200,
  borderColor: colors.palette.neutral400,
  overflow: "hidden",
}
const $inputStyle: TextStyle = {
  flex: 1,
  alignSelf: "stretch",
  fontFamily: typography.primary.normal,
  color: colors.text,
  fontSize: 16,
  height: 24,
  // https://github.com/facebook/react-native/issues/21720#issuecomment-532642093
  paddingVertical: 0,
  paddingHorizontal: 0,
  marginVertical: spacing.xs,
  marginHorizontal: spacing.sm,
}
const $modalStyle: ViewStyle = {
  flex: 1,
  justifyContent: "center",
  alignItems: "center",
  alignContent: "center",
}
const $containerAndroid: ViewStyle = {
  flex: 1,
  borderRadius: 5,
  borderWidth: 1,
  minHeight: 41.6,
  margin: 12,
  justifyContent: "center",
  borderColor: colors.palette.neutral400,
}
const $buttonCancel = { marginTop: 24, marginHorizontal: 12, right: 0 }
