import {
  Modal,
  StyleSheet,
  Text,
  TextStyle,
  TouchableOpacity,
  TouchableWithoutFeedback,
  View,
  ViewStyle,
} from "react-native"
import React, { useState } from "react"
import Colors from "../../../constants/Colors"
type Props = {
    message?: string
    isModalVisible: boolean
    handleModelClose: () => void
}

const NotifyModal = (props: Props) => {

  const handleModalClose = () => {
    props.handleModelClose()
  }
  return (
    <Modal visible={props.isModalVisible} transparent animationType="fade" >
      <TouchableWithoutFeedback onPress={handleModalClose}>
        <View style={styles.modalContainer}>
          <View style={styles.modalContent}>
            <Text style={styles.modalMessage}>{props.message}</Text>
            <View style={styles.outerContainer}>
              <TouchableOpacity style={$modalButton} onPress={handleModalClose}>
                <Text style={$buttonText}>OK</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </TouchableWithoutFeedback>
    </Modal>
  )
}

export default NotifyModal

const styles = StyleSheet.create({
  modalContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "rgba(0, 0, 0, 0.5)",
  },

  modalContent: {
    backgroundColor: "#FFF",
    padding: 20,
    borderRadius: 5,
    width: "90%",
  },

  modalMessage: {
    fontSize: 16,
    marginBottom: 30,
    marginTop: 20,
    color: Colors.black,
    textAlign: "center",
  },

  outerContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 30,
  },
})

const $modalButton: ViewStyle = {
  backgroundColor: Colors.primary,
  justifyContent: "center",
  alignItems: "center",
  borderRadius: 5,
  width: "50%",
  height: 38,
  minHeight: 38,
}

const $buttonText: TextStyle = {
  color: Colors.white,
  fontSize: 16,
  paddingVertical: 10,
  // textTransform: 'uppercase'
}
