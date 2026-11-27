import {
  View,
  ViewStyle,
  TextStyle,
  Modal,
  ScrollView,
  Pressable,
  TouchableOpacity,
  Platform,
} from "react-native"
import React from "react"
import { Button } from "../button/Button"
import { typography } from "../../theme"
import { Picker } from "@react-native-picker/picker"
import { Text } from "../input/Text"
import { TxKeyPath } from "../../i18n"

type ValueType = { label: string; value: string }
type Props = {
  value: string
  members: ValueType[]
  onSelect: (value) => void
  onHide: () => void
  opened: boolean
  onPress: () => void
  containerStyle?: ViewStyle
  labeltx?: TxKeyPath
  label?: string
}

const CustomPicker: React.FC<Props> = ({
  value,
  members,
  onSelect,
  onHide,
  opened,
  onPress,
  containerStyle,
  labeltx,
  label,
}) => {
  const _renderItem = React.useCallback(() => {
    return members.map((e, i) => {
      return (
        <Pressable
          style={e.value === value ? $buttonActive : $button}
          onPress={() => {
            onHide()
            onSelect(e.value)
          }}
          key={Math.random()}
        >
          <Text numberOfLines={1} style={$textButton}>{`${e.label}`}</Text>
        </Pressable>
      )
    })
  }, [value, members])
  
  if(!members || members.length ===0 ) {
    return <></>
  }
  return (
    <>
      {label && <Text testID="textLabel" style={$textLabel} tx={labeltx}>
        {label}
      </Text>}
      <Button
        testID="headerButton"
        text={members.find((e) => e.value === value?.toString())?.label ?? "Select"}
        style={[$textInput, $textPlaceholder, containerStyle]}
        textStyle={$buttonSelect}
        onPress={() => {
          onPress()
        }}
      ></Button>
      {Platform.OS === "android" && (
        <Modal
          onRequestClose={() => {
            onHide()
          }}
          transparent={true}
          animationType="slide"
          visible={opened}
          testID="modalIOS"
        >
          <TouchableOpacity style={$modalContainer} onPress={() => onHide()}>
            <View style={$container} testID="container">
              <View style={[$card, { height: members?.length ? members.length * 45 : 450 }]}>
                <ScrollView style={$styleScroll}>{_renderItem()}</ScrollView>
              </View>
            </View>
          </TouchableOpacity>
        </Modal>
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

export default CustomPicker
const $container: ViewStyle = {
  //backgroundColor: "rgba(51, 51, 51, 0.59)",
  width: "100%",
  height: "100%",
  flex: 1,
  justifyContent: "center",
  alignItems: "center",
}
const $modalContainer: ViewStyle = {
  flex: 1,
  justifyContent: "center",
  alignItems: "center",
}
const $textLabel: TextStyle = {
  // marginLeft: 12,
  marginTop: 8,
  fontFamily: typography.fonts.inter.normal,
  fontSize: 14,
  fontStyle: "normal",
  fontWeight: "400",
  color: "#333333",
}
const $card: ViewStyle = {
  backgroundColor: "#fff",
  display: "flex",
  width: "80%",
  maxHeight: 400,
  borderRadius: 10,
  shadowColor: "#000",
  shadowOffset: { height: 10, width: 0 },
  shadowOpacity: 0.07,
  shadowRadius: 25.5,
  elevation: 5,
  //paddingVertical: 10,
}
const $textInput: ViewStyle = {
  backgroundColor: "#FFFFFF",
  flex: 1,
  //margin: 12,
}
const $textPlaceholder: TextStyle = {
  height: 40,
  flex: 1,
  paddingHorizontal: 0,
  paddingVertical: 0,
  minHeight: 41.6,
  textAlign: "left",
  justifyContent: "flex-start",
  borderWidth:0
}
const $buttonSelect: TextStyle = {
  color: "#564E4A",
  fontSize: 16,
  fontFamily: typography.fonts.inter.normal,
  textAlign: "left",
  marginLeft: 12,
}
const $button: ViewStyle = {
  flex: 1,
  height: 45,
  justifyContent: "center",
  borderBottomWidth: 1,
  borderBottomColor: "#c4c4c4",
}
const $buttonActive: ViewStyle = {
  flex: 1,
  height: 45,
  justifyContent: "center",
  backgroundColor: "#c4c4c4",
}
const $textButton: TextStyle = {
  textAlign: "left",
  fontSize: 16,
  fontFamily: typography.fonts.inter.normal,
  paddingLeft: 12,
}
const $styleScroll: ViewStyle = {
  flex: 1,
  borderRadius: 10,
  flexDirection: "column",
  display: "flex",
}
const $body = {
  margin: 22,
  width: "100%",
  flex: 1,
}
const $buttonCancel = { marginTop: 24, marginHorizontal: 12, right: 0 }
