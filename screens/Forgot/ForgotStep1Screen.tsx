import { StyleSheet, View, ViewStyle, TextStyle, TouchableOpacity } from "react-native"
import React from "react"
import { AppStackScreenProps } from "../../navigators"
import { Screen } from "../../components/container/Screen"
import { spacing, typography } from "../../theme"
import { AuthLogo } from "../../components/container/AuthLogo"
import imageLogo from "../../assets/images/logo/logo-login.png"
import { Text } from "../../components/input/Text"
import { TextField } from "../../components/input/TextField"
import { Icon } from "../../components/icon/Icon"
import { ForgotResponse } from "../../types"
import { FetchProblem, postFetch } from "../../services/fetch"

interface ForgotScreenProps extends AppStackScreenProps<"ForgotStep1"> {}
export const ForgotStep1Screen: React.FC<ForgotScreenProps> = (props) => {
  const [authEmail, setAuthEmail] = React.useState<string>("")
  const [isSubmitted, setIsSubmitted] = React.useState<boolean>(false)
  const [message, setMessage] = React.useState<string>("")
  const validationError = React.useCallback(() => {
    if (authEmail.length === 0) return "Cannot be blank"
    if (authEmail.length < 6) return "Must be at least 6 characters"
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(authEmail)) return "Must be a valid email address"
    return ""
  }, [authEmail])
  const error = isSubmitted ? validationError() : ""
  const handleForgotPassword = async () => {
    setIsSubmitted(true)
    setMessage("")
    if (validationError()) return
    try {
      const response: ForgotResponse | FetchProblem = await postFetch(`api/auth/forgot`, {
        email: authEmail,
      })
      if (!response.error && response.success && response.token) {
        // Notification : "Please check your email." and go to the Login Screen
        props.navigation.navigate("ForgotStep2", { token: response.token })
      } else {
        //setMessage((response as FetchProblem).error)
        setMessage("Reset password failed. Please check Email field")
      }
    } catch (e) {
    } finally {
      setIsSubmitted(false)
      setAuthEmail("")
    }
  }

  return (
    <Screen
      preset="auto"
      contentContainerStyle={$screenContentContainer}
      safeAreaEdges={["top", "bottom"]}
    >
      <AuthLogo
        source={imageLogo}
        txHeader={"Forgot Password?"}
        txInfo="Enter your email and we will send you instruction to reset your password."
      />
      {message !== "" && (
        <Text testID="test-message" style={$textMessage}>
          {message}
        </Text>
      )}
      <TextField
        value={authEmail}
        onChangeText={(text) => {
          setAuthEmail(text)
        }}
        containerStyle={$textField}
        autoCapitalize="none"
        autoComplete="email"
        autoCorrect={false}
        keyboardType="email-address"
        labelTx="loginScreen.emailFieldLabel"
        placeholderTx="loginScreen.emailFieldPlaceholder"
        helper={error}
        HelperTextProps={{ style: $textMessage }}
        status={error ? "error" : undefined}
        onSubmitEditing={handleForgotPassword}
        LabelTextProps={{ style: $textLabel }}
        inputWrapperStyle={$inputWrapperStyle}
      />

      <View testID="container-send" style={[$container, { marginTop: 162 }]}>
        <TouchableOpacity style={$buttonLogin} onPress={handleForgotPassword} testID="send-button">
          <Text style={$buttonLoginText} testID="send-text">SEND LINK</Text>
        </TouchableOpacity>
      </View>

      <View testID="container-login" style={$container}>
        <View style={$buttonSignUp}>
          <TouchableOpacity
            testID="login-button"
            style={{ flexDirection: "row", justifyContent: "center", alignItems: "center" }}
            onPress={() => {
              props.navigation.navigate("Login")
            }}
          >
            <Icon icon="caretLeft" color="#EE4235" />
            <Text style={$textSignUp} testID="login-text">{"Back To Login"}</Text>
          </TouchableOpacity>
        </View>
      </View>
    </Screen>
  )
}

export default ForgotStep1Screen

const $screenContentContainer: ViewStyle = {
  paddingVertical: spacing.xxl,
  paddingHorizontal: 10,
}

const $textMessage: TextStyle = {
  color: "#EE4235",
  fontSize: 12,
}
const $textField: ViewStyle = {
  marginTop: spacing.lg,
  //marginBottom: spacing.lg,
}
const $textLabel: TextStyle = {
  fontSize: 14,
  fontFamily: typography.primary.normal,
  color: "#333",
  marginBottom: 5,
}
const $inputWrapperStyle: TextStyle = {
  //color:"#BCBEC0"
  backgroundColor: "#FFF",
  borderRadius: 5,
  borderWidth: 1,
  borderColor: "#C4C4C4",
  borderStyle: "solid",
}
const $container: ViewStyle = {
  flex: 1,
}
const $buttonLogin: ViewStyle = {
  flex: 1,
  backgroundColor: "#EE4235",
  justifyContent: "center",
  alignItems: "center",
  borderRadius: 5,
  marginTop: 24,
}
const $buttonLoginText: TextStyle = {
  color: "#FFF",
  fontSize: 17,
  fontFamily: typography.primary.bold,
  paddingVertical: 10,
}
const $buttonSignUp: ViewStyle = {
  justifyContent: "center",
  alignItems: "center",
  marginTop: spacing.xl,
  flexDirection: "row",
}
const $textSignUp: TextStyle = {
  color: "#EE4235",
  fontSize: 14,
  fontWeight: "400",
  lineHeight: 18,
  letterSpacing: -0.8,
  fontFamily: typography.primary.bold,
  marginLeft: 8,
}
