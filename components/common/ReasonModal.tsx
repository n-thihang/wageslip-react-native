import { View, Text, Modal, TouchableOpacity, ViewStyle, TextStyle, Dimensions } from "react-native"
import React from "react"
import { AntDesign } from "@expo/vector-icons"
import { TextField } from "../input/TextField"
import { typography } from "../../theme"

type Props = {
  visible: boolean
  onChangeText: (text: string) => void
  onCancel: () => void
  onSend: () => void
}

const ReasonModal: React.FC<Props> = ({ visible, onChangeText, onCancel, onSend }) => {
  return (
    <Modal
      testID="modalReason"
      animationType="slide"
      transparent={true}
      visible={visible}
      onRequestClose={onCancel}
      style={{ flex: 1 }}
    >
      <View style={$centeredView} testID="container">
        <View style={$card} testID="card">
          <View style={$cardHeader} testID="cardHeader">
            <View style={{}} testID="cardHeaderContainerText">
              <Text style={$textTitle} testID="cardHeaderText">
                Cancel Reason
              </Text>
            </View>
            <View style={$buttonIconCancel} testID="cardHeaderContainerButton">
              <TouchableOpacity onPress={onCancel} testID="cardHeaderButton">
                <AntDesign
                  name="closecircleo"
                  size={24}
                  color="red"
                  onPress={onCancel}
                  testID="iconButton"
                />
              </TouchableOpacity>
            </View>
          </View>
          {/*  */}
          <View style={{ columnGap: 10 }} testID="cardBody">
            <TextField
              testID="textFiled"
              containerStyle={{}}
              inputWrapperStyle={{ backgroundColor: "#fff" }}
              placeholder="Reason"
              autoComplete="off"
              multiline={true}
              numberOfLines={3}
              style={{}}
              onChangeText={(text) => {
                onChangeText(text)
              }}
            />
            <TouchableOpacity style={$buttonSave} onPress={onSend} testID="buttonSend">
              <Text style={$textButtonSave} onPress={onSend} testID="textSend">
                Send
              </Text>
            </TouchableOpacity>
            <TouchableOpacity style={$buttonCancel} onPress={onCancel} testID="buttonCancel">
              <Text style={$textButtonCancel} onPress={onCancel} testID="textCancel">
                Cancel
              </Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </Modal>
  )
}

export default ReasonModal
const $centeredView: ViewStyle = {
  flex: 1,
  marginTop: 22,
  justifyContent: "center",
  alignItems: "center",
  backgroundColor: "rgba(0, 0, 0, 0.3)",
}
const $card: ViewStyle = {
  backgroundColor: "#fff",
  width: Dimensions.get("screen").width - 20,
  borderRadius: 5,
  paddingHorizontal: 10,
}
const $cardHeader: ViewStyle = {
  flexDirection: "row",
  justifyContent: "space-between",
  alignItems: "center",
  marginVertical: 10,
}
const $buttonIconCancel: ViewStyle = {
  backgroundColor: "#FDCEDF",
  width: 24,
  height: 24,
  borderRadius: 12,
}

const $textTitle: TextStyle = {
  color: "#333333",
  fontFamily: typography.fonts.inter.bold,
  fontSize: 16,
  fontWeight: "600",
  fontStyle: "normal",
}

const $buttonSave: ViewStyle = {
  marginVertical: 12,
  padding: 0,
  borderRadius: 5,
  height: 42,
  justifyContent: "center",
  backgroundColor: "#EE4235",
}
const $textButtonSave: TextStyle = {
  color: "#FFF",
  fontSize: 16,
  fontFamily: typography.fonts.inter.bold,
  padding: 4,
  fontWeight: "700",
  fontStyle: "normal",

  textAlign: "center",
}
const $buttonCancel: ViewStyle = {
  // marginVertical: 12,
  padding: 0,
  borderRadius: 5,
  height: 42,
  justifyContent: "center",
}
const $textButtonCancel: TextStyle = {
  color: "#8A8D93",
  fontSize: 16,
  fontFamily: typography.fonts.inter.bold,
  padding: 4,
  fontWeight: "700",
  fontStyle: "normal",

  textAlign: "center",
}
