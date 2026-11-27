import { TextInput, TextStyle, TouchableOpacity, View, ViewStyle } from "react-native"
import React, { useRef, useState } from "react"
import { AppStackScreenProps } from "../../navigators"
import { Screen } from "../../components/container/Screen"
import { colors, spacing, typography } from "../../theme"
import imageLogo from "../../assets/images/logo/logo-login.png"
import { TextField, TextFieldAccessoryProps } from "../../components/input/TextField"
import { Icon } from "../../components/icon/Icon"
import { useStores } from "../../models"
import { observer } from "mobx-react-lite"
import { LoginResponse } from "../../types"
import { Text } from "../../components/input/Text"
import { AuthLogo } from "../../components/container/AuthLogo"
import { FetchProblem, postFetch } from "../../services/fetch"

export interface LoginScreenProps extends AppStackScreenProps<"Login"> {}
export const LoginScreen: React.FC<LoginScreenProps> = observer((props) => {
  const authPasswordInput = useRef<TextInput>(null)
  const [authPassword, setAuthPassword] = useState<string>("")
  const [isSubmitted, setIsSubmitted] = useState<boolean>(false)
  const [isAuthPasswordHidden, setIsAuthPasswordHidden] = useState<boolean>(true)
  const [message, setMessage] = useState<string>("")
  const {
    authenticationStore: { authEmail, setAuthEmail, setAuthToken, validationError, authToken },
    userStore: { setUser },
  } = useStores()
  const error = isSubmitted ? validationError : ""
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
  const handleLogin = async () => {
    setIsSubmitted(true)
    setMessage("")
    if (validationError) return
    try {
      const response: LoginResponse | FetchProblem = await postFetch(`api/auth/login`, {
        email: authEmail,
        pass: authPassword,
      })
      if (!response.error && response.success && response.exists) {
        setUser((response as LoginResponse).user)
        setAuthToken((response as LoginResponse).token)
      } else {
        setMessage("Login failed. Please check Email field or Password field")
      }
    } catch (e) {
    } finally {
      setIsSubmitted(false)
      setIsAuthPasswordHidden(true)
      setAuthPassword("")
    }
  }
  React.useEffect(() => {
    setAuthEmail("tt-tuyetmai@pasonatech.vn")
    setAuthPassword("123456")
  }, [])
  return (
    <Screen
      preset="auto"
      contentContainerStyle={$screenContentContainer}
      safeAreaEdges={["top", "bottom"]}
    >
      <AuthLogo
        testID="AuthLogo"
        data-testid="AuthLogo"
        source={imageLogo}
        txHeader={"Welcome to Payroll, Attendance System"}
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
        onSubmitEditing={handleLogin}
        RightAccessory={PasswordRightAccessory}
        LabelTextProps={{ style: $textLabel }}
        inputWrapperStyle={$inputWrapperStyle}
      />
      <View testID="container-forgot" style={[$container, { marginBottom: 47 }]}>
        <TouchableOpacity
          testID="forgot-button"
          style={$buttonForgot}
          onPress={() => {
            props.navigation.navigate("ForgotStep1")
          }}
        >
          <Text style={$buttonForgotText} testID="forgot-text">
            Forgot Password?
          </Text>
        </TouchableOpacity>
      </View>

      <View testID="container-login" style={$container}>
        <TouchableOpacity style={$buttonLogin} onPress={handleLogin} testID="login-button">
          <Text style={$buttonLoginText} testID="login-text">
            LOGIN
          </Text>
        </TouchableOpacity>
      </View>

      <View testID="container-signup" style={$container}>
        <View style={$buttonSignUp}>
          <Text style={$textSignUpNote} testID="signup-text-label">
            Already have an account?
          </Text>
          <TouchableOpacity
            testID="signup-button"
            onPress={() => {
              props.navigation.navigate("Register")
            }}
          >
            <Text style={$textSignUp} testID="signup-text">
              Sign Up
            </Text>
          </TouchableOpacity>
        </View>
      </View>
    </Screen>
  )
})
export default LoginScreen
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
const $buttonForgot: ViewStyle = {
  flexDirection: "row-reverse",
  marginTop: spacing.lg,
}
const $buttonForgotText: TextStyle = {
  color: "#EE4235",
  fontSize: 12,
  fontFamily: typography.primary.normal,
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
