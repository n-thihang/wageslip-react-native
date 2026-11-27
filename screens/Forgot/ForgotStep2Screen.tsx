import {
	StyleSheet,
	View,
	ViewStyle,
	TextStyle,
	TouchableOpacity,
	TextInput,
	Platform,
	Image,
	ImageSourcePropType,
  } from "react-native"
  import React from "react"
  import { AppStackScreenProps } from "../../navigators"
  import { Screen } from "../../components/container/Screen"
  import { colors, spacing, typography } from "../../theme"
  import { AuthLogo } from "../../components/container/AuthLogo"
  import imageLogo from "../../assets/images/logo/logo-login.png"
  import imageNotifySuccess from "../../assets/images/success.png"
  import imageNotifyError from "../../assets/images/error.png"
  import { Text } from "../../components/input/Text"
  import { TextField } from "../../components/input/TextField"
  import { Icon } from "../../components/icon/Icon"
  import { TextFieldAccessoryProps } from "../../components"
  import { ResetPassResponse } from "../../types"
  import { NotificationImage } from "../../components/notify/NotificationImage"
  import { FetchProblem, postFetch } from "../../services/fetch"
  
  interface ForgotScreenProps extends AppStackScreenProps<"ForgotStep2"> {
	mode?:"Success" | "Error" | "Setting"
  }
  export const ForgotStep2Screen: React.FC<ForgotScreenProps> = (props) => {
	const authPasswordInput = React.useRef<TextInput>()
	const authConfirmPasswordInput = React.useRef<TextInput>()
	const [mode, setMode] = React.useState<"Success" | "Error" | "Setting">(props.mode ? props.mode : "Setting")
	const [authPassword, setAuthPassword] = React.useState<string>("")
	const [authConfirmPassword, setAuthConfirmPassword] = React.useState<string>("")
	const [isAuthPasswordHidden, setIsAuthPasswordHidden] = React.useState<boolean>(true)
	const [isSubmitted, setIsSubmitted] = React.useState<boolean>(false)
	const [message, setMessage] = React.useState<string>("")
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
	React.useEffect(() => {
	  if (!props.route.params.token) {
		props.navigation.navigate("Login")
	  }
	}, [props.route.params.token])
	const handleResetPassword = async () => {
	  setIsSubmitted(true)
	  setMessage("")
	  if (authPassword !== authConfirmPassword) {
		setMessage("The Confirm Password field confirmation does not match")
		return
	  }
	  try {
		const response: ResetPassResponse | FetchProblem = await postFetch(`api/auth/resetpass`, {
		  pass: authPassword,
		  token: props.route.params.token,
		})
		// !!!! Need confirm response of api 'api/auth/signup' when success and fail ???
		if (!response.error && response.success) {
		  setMode("Success")
		} else {
		  setMode("Error")
		}
	  } catch (e) {
	  } finally {
		setIsSubmitted(false)
		setIsAuthPasswordHidden(true)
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
		  txHeader={"Forgot Password?"}
		  txInfo="Your new password must be different from previous used passwords"
		  showtx={mode === "Setting" ? true : false}
		/>
  
		{mode === "Setting" && (
		  <>
			{message !== "" && (
			  <Text testID="test-message" style={$textMessage}>
				{message}
			  </Text>
			)}
			<TextField
			  ref={authPasswordInput}
			  value={authPassword}
			  onChangeText={setAuthPassword}
			  containerStyle={$textField}
			  autoCapitalize="none"
			  autoComplete="password"
			  autoCorrect={false}
			  secureTextEntry={isAuthPasswordHidden}
			  labelTx="loginScreen.newPasswordFieldLabel"
			  placeholderTx="loginScreen.newPasswordFieldPlaceholder"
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
			  onSubmitEditing={handleResetPassword}
			  RightAccessory={PasswordRightAccessory}
			  LabelTextProps={{ style: $textLabel }}
			  inputWrapperStyle={$inputWrapperStyle}
			/>
  
			<View testID="container-save" style={[$container, { marginTop: 71 }]}>
			  <TouchableOpacity
				testID="save-button"
				style={$buttonLogin}
				onPress={handleResetPassword}
			  >
				<Text style={$buttonLoginText} testID="save-text">
				  SAVE
				</Text>
			  </TouchableOpacity>
			</View>
		  </>
		)}
  
		{mode === "Success" && (
		  <NotificationImage
			testID="notify-successs"
			source={imageNotifySuccess}
			txMessageHeader="Success!"
			txMesaageBody="Password change successful!"
			styleHeader={$textMessageSuccess}
			styleBody={$textMessageBody}
		  />
		)}
  
		{mode === "Error" && (
		  <NotificationImage
			testID="notify-error"
			source={imageNotifyError}
			txMessageHeader="Ooops..."
			txMesaageBody="Password change error"
			styleHeader={$textMessageError}
			styleBody={$textMessageBody}
		  />
		)}
  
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
			  <Text style={$textSignUp} testID="login-text">
				{"Back To Login"}
			  </Text>
			</TouchableOpacity>
		  </View>
		</View>
	  </Screen>
	)
  }
  export default ForgotStep2Screen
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
  const $imageContainer: ViewStyle = {
	alignItems: "center",
	justifyContent: "center",
	marginTop: spacing.lg,
  }
  const $textMessageError: TextStyle = {
	color: "#FF4C51",
  }
  const $textMessageSuccess: TextStyle = {
	color: "#26CF36",
  }
  const $textMessageBody: TextStyle = {
	color: "#8A8D93",
  }
  