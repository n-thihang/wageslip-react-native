import { TextInput, ViewStyle, TextStyle, View, TouchableOpacity } from "react-native"
import React from "react"
import { AppStackScreenProps } from "../../navigators"
import { Icon } from "../../components/icon/Icon"
import { colors, spacing, typography } from "../../theme"
import { TextField, TextFieldAccessoryProps } from "../../components/input/TextField"
import { RegisterResponse } from "../../types"
import { FetchProblem } from "../../services/fetch/fetch.types"
import { postFetch } from "../../services/fetch/fetch"
import { Screen } from "../../components/container/Screen"
import { AuthLogo } from "../../components/container/AuthLogo"
import imageLogo from "../../assets/images/logo/logo-login.png"
import { Text } from "../../components/input/Text"

interface RegisterScreenProps extends AppStackScreenProps<"Register"> {}
export const RegisterScreen: React.FC<RegisterScreenProps> = (props) => {
  const authPasswordInput = React.useRef<TextInput>()
  const authConfirmPasswordInput = React.useRef<TextInput>()
  const [authEmail, setAuthEmail] = React.useState<string>("")
  const [authPassword, setAuthPassword] = React.useState<string>("")
  const [authConfirmPassword, setAuthConfirmPassword] = React.useState<string>("")
  const [isSubmitted, setIsSubmitted] = React.useState<boolean>(false)
  const [isAuthPasswordHidden, setIsAuthPasswordHidden] = React.useState<boolean>(true)
  const [message, setMessage] = React.useState<string>("")
  const validationError = React.useCallback(() => {
    if (authEmail.length === 0) return "Cannot be blank"
    if (authEmail.length < 6) return "Must be at least 6 characters"
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(authEmail)) return "Must be a valid email address"
    return ""
  }, [authEmail])
  const error = isSubmitted ? validationError() : ""
  const PasswordRightAccessory = React.useMemo(
    () =>
      function PasswordRightAccessory(props: TextFieldAccessoryProps) {
        return (
          <Icon
            icon={isAuthPasswordHidden ? "view" : "hidden"}
            color={colors.palette.neutral800}
            containerStyle={props.style}
            size={20}
            onPress={() => setIsAuthPasswordHidden(!isAuthPasswordHidden)}
          />
        )
      },
    [isAuthPasswordHidden],
  )
  const handleRegister = async () => {
    setIsSubmitted(true)
    setMessage("")
    if (validationError()) return
    if (authPassword !== authConfirmPassword) {
      setMessage("The Confirm Password field confirmation does not match")
      return
    }
    try {
      const response: RegisterResponse | FetchProblem = await postFetch(`api/auth/signup`, {
        email: authEmail,
        pass: authPassword,
      })
      // !!!! Need confirm response of api 'api/auth/signup' when success and fail ???
      if (!response.error && response.success) {
        props.navigation.navigate("Login")
      } else {
        //setMessage((response as FetchProblem).error)
        setMessage("Signup failed. Please check Email field")
      }
    } catch (e) {
    } finally {
      setIsSubmitted(false)
      setIsAuthPasswordHidden(true)
      setAuthEmail("")
      setAuthPassword("")
      setAuthConfirmPassword("")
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
        txHeader={"Create Payroll System account"}
        txInfo="Please input your information"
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
        onSubmitEditing={() => authPasswordInput.current?.focus()}
        LabelTextProps={{ style: $textLabel }}
        inputWrapperStyle={$inputWrapperStyle}
      />

      <TextField
        ref={authPasswordInput}
        value={authPassword}
        onChangeText={setAuthPassword}
        containerStyle={$textField}
        autoCapitalize="none"
        autoComplete="password"
        autoCorrect={false}
        secureTextEntry={isAuthPasswordHidden}
        labelTx="loginScreen.passwordFieldLabel"
        placeholderTx="loginScreen.passwordFieldPlaceholder"
        onSubmitEditing={() => {
          authConfirmPasswordInput.current?.focus()
        }}
        RightAccessory={PasswordRightAccessory}
        LabelTextProps={{ style: $textLabel }}
        inputWrapperStyle={$inputWrapperStyle}
      />
      <TextField
        ref={authConfirmPasswordInput}
        value={authConfirmPassword}
        onChangeText={setAuthConfirmPassword}
        containerStyle={$textField}
        autoCapitalize="none"
        autoComplete="password"
        autoCorrect={false}
        secureTextEntry={isAuthPasswordHidden}
        labelTx="loginScreen.confirmPasswordFieldLabel"
        placeholderTx="loginScreen.confirmPasswordFieldPlaceholder"
        onSubmitEditing={handleRegister}
        RightAccessory={PasswordRightAccessory}
        LabelTextProps={{ style: $textLabel }}
        inputWrapperStyle={$inputWrapperStyle}
      />

      <View testID="container-signup" style={$container}>
        <TouchableOpacity style={$buttonLogin} onPress={handleRegister} testID="signup-button">
          <Text style={$buttonLoginText} testID="signup-text">
            SIGN UP
          </Text>
        </TouchableOpacity>
      </View>

      <View testID="container-login" style={$container}>
        <View style={$buttonSignUp}>
          <Text style={$textSignUpNote} testID="login-text-label">
            Already have an account?
          </Text>
          <TouchableOpacity
            testID="login-button"
            onPress={() => {
              props.navigation.navigate("Login")
            }}
          >
            <Text style={$textSignUp} testID="login-text">
              Sign In
            </Text>
          </TouchableOpacity>
        </View>
      </View>
    </Screen>
  )
}
export default RegisterScreen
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
const $textSignUpNote: TextStyle = {
  color: "#333",
  fontSize: 14,
  fontFamily: typography.primary.normal,
  lineHeight: 18,
  letterSpacing: -0.8,
  fontWeight: "400",
}
const $textSignUp: TextStyle = {
  color: "#333",
  fontSize: 14,
  fontWeight: "700",
  lineHeight: 18,
  letterSpacing: -0.8,
  fontFamily: typography.primary.bold,
  marginLeft: 8,
}
