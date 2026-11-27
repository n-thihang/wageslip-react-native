import React, { useState } from "react"
import {
  StyleSheet,
  View,
  ViewStyle,
  TextStyle,
  Text,
  Modal,
  TouchableOpacity,
  Platform,
} from "react-native"
import { Feather } from "@expo/vector-icons"
import { useStores } from "../../models"
import { ChangePasswordResponse } from "../../types"
import { FetchProblem, postFetch } from "../../services/fetch"
import { Button, TextField } from "../../components"
import Colors from "../../constants/Colors"
import { spacing, typography } from "../../theme"
import { TouchableWithoutFeedback } from "react-native"
import { KeyboardAvoidingView } from "react-native"

interface ChangePasswordScreenProps {}
export const ChangePasswordScreen: React.FC<ChangePasswordScreenProps> = () => {
  const { authenticationStore } = useStores()
  const authToken = authenticationStore.authToken

  const [showCurrentPassword, setShowCurrentPassword] = useState<boolean>(false)
  const [showNewPassword, setShowNewPassword] = useState<boolean>(false)
  const [showConfirmPassword, setShowConfirmPassword] = useState<boolean>(false)

  const [currentPassword, setCurrentPassword] = useState<string>("")
  const [newPassword, setNewPassword] = useState<string>("")
  const [confirmPassword, setConfirmPassword] = useState<string>("")

  // const [error, setError] = useState<string>("");
  // const [errorMessage, setErrorMessage] = useState<string>("");

  const [isErrorModalVisible, setIsErrorModalVisible] = useState<boolean>(false)
  const [errorModalMessage, setErrorModalMessage] = useState<string>("")

  const [isSuccessModalVisible, setIsSuccessModalVisible] = useState<boolean>(false)
  const [successModalMessage, setSuccessModalMessage] = useState<string>("")

  const handleChangeCurrentPassword = (text: string) => {
    setCurrentPassword(text)
  }

  const handleChangeNewPassword = (text: string) => {
    setNewPassword(text)
  }

  const handleChangeConfirmPassword = (text: string) => {
    setConfirmPassword(text)
  }

  // const authenticatePassword = (password: string) => {
  //   const currentUserPassword = "123456";

  //   return password === currentUserPassword;
  // };

  const setErrorState = (message: string) => {
    // setError(error);
    // setErrorMessage(errorMessage);
    setErrorModalMessage(message)
    setIsErrorModalVisible(true)
  }

  const setSuccessState = (message: string) => {
    setSuccessModalMessage(message)
    setIsSuccessModalVisible(true)
  }

  const hangdleSaveChangePassword = async () => {
    // if (!authenticatePassword(currentPassword)) {
    //   setErrorState("currentPassword", "Mật khẩu hiện tại không đúng!");
    //   return;
    // }

    if (newPassword !== confirmPassword) {
      setErrorState("New password and confirm password do not match!")
      return
    }

    if (newPassword.length < 6) {
      setErrorState("New password must be at least 6 characters long!")
      return
    }

    const headers = {
      "X-Access-Token": authToken,
    }

    const body = {
      pass: {
        cpass: currentPassword,
        npass: newPassword,
      },
    }

    try {
      const response: ChangePasswordResponse | FetchProblem = await postFetch(
        `api/auth/changepass`,
        body,
        headers,
      )

      if (response && response.success) {
        setCurrentPassword("")
        setNewPassword("")
        setConfirmPassword("")
        setSuccessState("Password changed successfully!")
      }
    } catch (error) {
      setErrorState("Current password is incorrect!")
    }
  }

  const isSubmitDisabled =
    currentPassword.trim() === "" || newPassword.trim() === "" || confirmPassword.trim() === ""

  const handleModalClose = () => {
    setIsErrorModalVisible(false)
    setIsSuccessModalVisible(false)
    setCurrentPassword("")
    setNewPassword("")
    setConfirmPassword("")
  }

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === "ios" ? "padding" : "height"}
      style={styles.container}
    >
      <View style={styles.textFieldsContainer}>
        <TextField
          testID="current-password-input"
          autoCapitalize="none"
          labelTx="changePasswordScreen.currentPasswordFieldLabel"
          placeholderTx="changePasswordScreen.passwordFieldPlaceholder"
          LabelTextProps={{ style: $textLabel }}
          inputWrapperStyle={$inputWrapperStyle}
          placeholderTextColor={Colors.grey}
          style={{ fontSize: 14 }}
          secureTextEntry={!showCurrentPassword}
          value={currentPassword}
          onChangeText={handleChangeCurrentPassword}
          RightAccessory={({ style }) => (
            <View style={[$iconStyle, style]}>
              <Feather
                name={showCurrentPassword ? "eye-off" : "eye"}
                size={20}
                color={Colors.grey}
                style={[showCurrentPassword && styles.activeIcon]}
                onPress={() => setShowCurrentPassword(!showCurrentPassword)}
              />
            </View>
          )}
        />
        <TextField
          testID="new-password-input"
          autoCapitalize="none"
          labelTx="changePasswordScreen.newPasswordFieldLabel"
          placeholderTx="changePasswordScreen.passwordFieldPlaceholder"
          LabelTextProps={{ style: $textLabel }}
          inputWrapperStyle={$inputWrapperStyle}
          placeholderTextColor={Colors.grey}
          style={{ fontSize: 14 }}
          secureTextEntry={!showNewPassword}
          value={newPassword}
          onChangeText={handleChangeNewPassword}
          RightAccessory={({ style }) => (
            <View style={[$iconStyle, style]}>
              <Feather
                name={showNewPassword ? "eye-off" : "eye"}
                size={20}
                color={Colors.grey}
                style={[showNewPassword && styles.activeIcon]}
                onPress={() => setShowNewPassword(!showNewPassword)}
              />
            </View>
          )}
        />
        <TextField
          testID="confirm-password-input"
          autoCapitalize="none"
          labelTx="changePasswordScreen.confirmPasswordFieldLabel"
          placeholderTx="changePasswordScreen.passwordFieldPlaceholder"
          LabelTextProps={{ style: $textLabel }}
          inputWrapperStyle={$inputWrapperStyle}
          placeholderTextColor={Colors.grey}
          style={{ fontSize: 14 }}
          secureTextEntry={!showConfirmPassword}
          value={confirmPassword}
          onChangeText={handleChangeConfirmPassword}
          RightAccessory={({ style }) => (
            <View style={[$iconStyle, style]}>
              <Feather
                name={showConfirmPassword ? "eye-off" : "eye"}
                size={20}
                color={Colors.grey}
                style={[showConfirmPassword && styles.activeIcon]}
                onPress={() => setShowConfirmPassword(!showConfirmPassword)}
              />
            </View>
          )}
        />
        {/* {error !== "" && (
          <Text style={styles.errorText}>{errorMessage}</Text>
        )} */}
      </View>
      <View style={styles.buttonContainer}>
        <Button
          testID="save-button"
          tx="changePasswordScreen.buttonSave"
          style={[$tapButton, isSubmitDisabled && $disabledButton]}
          preset="reversed"
          onPress={hangdleSaveChangePassword}
          disabled={isSubmitDisabled}
        />
      </View>

      <Modal visible={isErrorModalVisible} transparent animationType="fade" testID="error-modal">
        <TouchableWithoutFeedback onPress={handleModalClose}>
          <View style={styles.modalContainer}>
            <View style={styles.modalContent}>
              <Text style={styles.modalMessage}>{errorModalMessage}</Text>
              <View style={styles.outerContainer}>
                <TouchableOpacity
                  style={[$modalButton, $modalButtonCancel]}
                  onPress={handleModalClose}
                >
                  <Text style={$buttonText}>CANCEL</Text>
                </TouchableOpacity>
              </View>
            </View>
          </View>
        </TouchableWithoutFeedback>
      </Modal>
      <Modal
        visible={isSuccessModalVisible}
        transparent
        animationType="fade"
        testID="success-modal"
      >
        <TouchableWithoutFeedback onPress={handleModalClose}>
          <View style={styles.modalContainer}>
            <View style={styles.modalContent}>
              <Text style={styles.modalMessage}>{successModalMessage}</Text>
              <View style={styles.outerContainer}>
                <TouchableOpacity style={[$modalButton, $modalButtonOK]} onPress={handleModalClose}>
                  <Text style={$buttonText}>OK</Text>
                </TouchableOpacity>
              </View>
            </View>
          </View>
        </TouchableWithoutFeedback>
      </Modal>
    </KeyboardAvoidingView>
  )
}

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 10,
    paddingVertical: 20,
    flex: 1,
    justifyContent: "space-between",
    background: Colors.background,
  },

  textFieldsContainer: {
    flexGrow: 1,
    justifyContent: "flex-start",
  },

  buttonContainer: {
    justifyContent: "flex-end",
    marginBottom: 50,
  },

  activeIcon: {
    color: Colors.primary,
  },

  errorText: {
    color: "red",
    fontSize: 12,
    marginTop: 5,
  },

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
    fontSize: 18,
    marginBottom: 40,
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

const $textLabel: TextStyle = {
  fontSize: 14,
  fontFamily: typography.primary.medium,
  color: Colors.black,
  fontWeight: "400",
}

const $inputWrapperStyle: ViewStyle = {
  flexDirection: "row",
  alignItems: "flex-start",
  position: "relative",
  overflow: "hidden",
  justifyContent: "space-between",
  backgroundColor: "#FFF",
  borderRadius: 5,
  borderWidth: 0,
  borderColor: Colors.greyBorderInput,
  borderStyle: "solid",
  marginBottom: 10,
  paddingRight: 50,
}

const $iconStyle: ViewStyle = {
  position: "absolute",
  right: 10,
  top: 0,
  bottom: 0,
  justifyContent: "center",
  zIndex: 1,
}

const $tapButton: ViewStyle = {
  marginTop: spacing.xs,
  borderRadius: 5,
  backgroundColor: Colors.primary,
  height: 42,
  minHeight: 42,
}
const $modalButton: ViewStyle = {
  justifyContent: "center",
  alignItems: "center",
  borderRadius: 5,
  width: "50%",
  height: 38,
  minHeight: 38,
}

const $modalButtonOK: ViewStyle = {
  backgroundColor: Colors.primary,
}

const $modalButtonCancel: ViewStyle = {
  backgroundColor: Colors.grey,
}

const $buttonText: TextStyle = {
  color: Colors.white,
  fontSize: 16,
  paddingVertical: 10,
  // textTransform: 'uppercase'
}

const $disabledButton: ViewStyle = {
  opacity: 0.6,
}
