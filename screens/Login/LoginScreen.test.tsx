import { fireEvent, render, waitFor } from "@testing-library/react-native"
import LoginScreen from "./LoginScreen"
// import { SafeAreaProvider } from "react-native-safe-area-context"
import { Screen } from "../../components/container/Screen"
import React, { useState as useStateMock } from "react"
import "react-native-gesture-handler/jestSetup"
import { FetchProblem, postFetch } from "../../services/fetch"
import { useStores } from "../../models"
import "@testing-library/jest-dom"
import { AppStackScreenProps } from "../../navigators"
jest.mock("../../components/container/Screen", () => {
  return {
    Screen: ({ children }) => {
      return <>{children}</>
    },
  }
})
// jest.mock("react-native-safe-area-context", () => {
//   const inset = { top: 0, right: 0, bottom: 0, left: 0 }
//   return {
//     SafeAreaProvider: jest.fn().mockImplementation(({ children }) => children),
//     SafeAreaConsumer: jest.fn().mockImplementation(({ children }) => children(inset)),
//     useSafeAreaInsets: jest.fn().mockImplementation(() => inset),
//   }
// })
jest.mock("@react-native-async-storage/async-storage", () =>
  require("@react-native-async-storage/async-storage/jest/async-storage-mock"),
)
jest.mock("react", () => ({
  ...jest.requireActual("react"),
  useState: jest.fn(),
}))

jest.mock("../../services/fetch")
jest.mock("../../models", () => ({
  useStores: jest.fn(),
}))
describe("LoginScreen", () => {
  const createTestProps = {
    navigation: {
      navigate: jest.fn(),
    } as unknown,
    route: jest.fn() as unknown,
  } as AppStackScreenProps<"Login">

  const setState = jest.fn()

  const setAuthEmail = jest.fn()
  const setAuthToken = jest.fn()
  const setUser = jest.fn()
  beforeEach(() => {
    ;(useStateMock as jest.Mock).mockImplementation((init) => [init, setState])
    const authenticationStore = {
      authEmail: "test@example.com",
      setAuthEmail,
      setAuthToken,
      validationError: "",
      authToken: "",
    }

    const userStore = {
      setUser,
    }

    ;(useStores as jest.Mock).mockReturnValue({
      authenticationStore,
      userStore,
    })
  })

  afterEach(() => {
    jest.clearAllMocks()
  })

  test("Should sreceen renders correctly", async () => {
    const { getByTestId, getByText  } = render(<LoginScreen {...createTestProps} />)
    expect(getByTestId("container-image")).toBeDefined()
    expect(getByTestId("container-touch-email")).toBeDefined()
    expect(getByTestId("container-touch-password")).toBeDefined()

    expect(getByTestId("container-forgot")).toBeDefined()
    expect(getByTestId("forgot-button")).toBeDefined()
    expect(getByText("Forgot Password?")).toBeTruthy()

    expect(getByTestId("container-login")).toBeDefined()
    expect(getByTestId("login-button")).toBeDefined()
    expect(getByText("LOGIN")).toBeTruthy()

    expect(getByTestId("container-signup")).toBeDefined()
    expect(getByText("Already have an account?")).toBeTruthy()
    expect(getByTestId("signup-button")).toBeDefined()
    expect(getByText("Sign Up")).toBeTruthy()
  })

  test("Should AuthLogo renders correctly", async () => {
    const { getByTestId,getByText } = render(<LoginScreen {...createTestProps} />)
    expect(getByTestId("image")).toBeDefined()
    expect(getByText("Welcome to Payroll, Attendance System")).toBeTruthy()
    expect(getByText("Please input your information")).toBeTruthy()
  })

  test("Should TextField Email renders correctly", async () => {
    const { getByTestId } = render(<LoginScreen {...createTestProps} />)
    expect(getByTestId("container-touch-email")).toBeDefined()
    expect(getByTestId("formLabel-email")).toBeDefined()
    expect(getByTestId("container-input-email")).toBeDefined()
    expect(getByTestId("input-email")).toBeDefined()
  })

  test("Should TextField Password renders correctly", async () => {
    const { getByTestId } = render(<LoginScreen {...createTestProps} />)
    expect(getByTestId("container-touch-password")).toBeDefined()
    expect(getByTestId("formLabel-password")).toBeDefined()
    expect(getByTestId("container-input-password")).toBeDefined()
    expect(getByTestId("input-password")).toBeDefined()
  })

  test("Should navigate to ForgotStep1 when forgot-button is pressed", () => {
    const wrapper = render(<LoginScreen {...createTestProps} />)
    fireEvent.press(wrapper.getByTestId("forgot-button"))
    expect(createTestProps.navigation.navigate).toBeCalledWith("ForgotStep1")
  })

  test("Should navigate to ForgotStep1 when signup-button is pressed", async () => {
    const wrapper = render(<LoginScreen {...createTestProps} />)
    fireEvent.press(wrapper.getByTestId("signup-button"))
    expect(createTestProps.navigation.navigate).toBeCalledWith("Register")
  })

  test("Should navigate to ForgotStep1 when login-button is pressed and request succeeds", async () => {
    const postFetchMock = postFetch as jest.Mock
    postFetchMock.mockResolvedValue({
      success: true,
      exists: true,
      error: false,
      token: "token",
      user: "user",
    })

    const wrapper = render(<LoginScreen {...createTestProps} />)
    fireEvent.press(wrapper.getByTestId("login-button"))
    expect(postFetchMock).toHaveBeenCalledWith("api/auth/login", {
      email: "test@example.com",
      pass: "",
    })
    await Promise.resolve()
    expect(setAuthToken).toBeCalledWith("token")
    expect(setUser).toBeCalledWith("user")
  })

  test("Should navigate to ForgotStep1 when login-button is pressed and request fails", async () => {
    const postFetchMock = postFetch as jest.Mock
    postFetchMock.mockResolvedValue({
      success: false,
      exists: false,
      error: true,
    })
    const wrapper = render(<LoginScreen {...createTestProps} />)
    fireEvent.press(wrapper.getByTestId("login-button"))
    expect(postFetchMock).toHaveBeenCalledWith("api/auth/login", {
      email: "test@example.com",
      pass: "",
    })
    await Promise.resolve()
    expect(setState).toHaveBeenCalledWith(
      "Login failed. Please check Email field or Password field",
    )
  })
})
