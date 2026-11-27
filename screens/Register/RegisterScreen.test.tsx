import { fireEvent, render, waitFor } from "@testing-library/react-native"
import RegisterScreen from "./RegisterScreen"
import { Screen } from "../../components/container/Screen"
import React, { useState as useStateMock } from "react"
import { postFetch } from "../../services/fetch/fetch"
import { FetchProblem } from "../../services/fetch/fetch.types"
import { useStores } from "../../models"
import { AppStackScreenProps } from "../../navigators"
import "@testing-library/jest-dom"
// Ject Mock
jest.mock("../../components/container/Screen", () => {
  return {
    Screen: ({ children }) => {
      return <>{children}</>
    },
  }
})
jest.mock("../../services/fetch/fetch")
jest.mock("react", () => ({
  ...jest.requireActual("react"),
  useState: jest.fn(),
}))
jest.mock("../../models", () => ({
  useStores: jest.fn(),
}))
describe("RegisterScreen", () => {
  const createTestProps = {
    navigation: {
      navigate: jest.fn(),
    } as unknown,
    route: jest.fn() as unknown,
  } as AppStackScreenProps<"Register">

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

  test("renders correctly", async () => {
    const { getByTestId, getAllByTestId, getByText } = render(
      <RegisterScreen {...createTestProps} />,
    )

    expect(getByTestId("container-image")).toBeDefined()
    expect(getByTestId("container-touch-email")).toBeDefined()
    expect(getAllByTestId("container-touch-password")).toHaveLength(2)

    expect(getByTestId("container-signup")).toBeDefined()
    expect(getByTestId("signup-button")).toBeDefined()
    expect(getByText("SIGN UP")).toBeTruthy()

    expect(getByTestId("container-login")).toBeDefined()
    expect(getByText("Already have an account?")).toBeTruthy()
    expect(getByTestId("login-button")).toBeDefined()
    expect(getByText("Sign In")).toBeTruthy()
  })

  test("Should AuthLogo renders correctly", async () => {
    const { getByTestId, getByText } = render(<RegisterScreen {...createTestProps} />)
    expect(getByTestId("image")).toBeDefined()
    expect(getByText("Create Payroll System account")).toBeTruthy()
    expect(getByText("Please input your information")).toBeTruthy()
  })

  test("Should TextField Email renders correctly", async () => {
    const { getByTestId, getByText } = render(<RegisterScreen {...createTestProps} />)
    expect(getByTestId("container-touch-email")).toBeDefined()
    expect(getByTestId("formLabel-email")).toBeDefined()
    expect(getByText("Email")).toBeTruthy()
    expect(getByTestId("container-input-email")).toBeDefined()
    expect(getByTestId("input-email")).toBeDefined()
  })

  test("Should TextField Password renders correctly", async () => {
    const wrapper = render(<RegisterScreen {...createTestProps} />)

    expect(wrapper.getAllByTestId("container-touch-password")[0]).toBeDefined()
    expect(wrapper.getAllByTestId("formLabel-password")[0]).toBeDefined()
    expect(wrapper.getByText("Password")).toBeTruthy()
    expect(wrapper.getAllByTestId("container-input-password")[0]).toBeDefined()
    expect(wrapper.getAllByTestId("input-password")[0]).toBeDefined()

    expect(wrapper.getAllByTestId("container-touch-password")[1]).toBeDefined()
    expect(wrapper.getAllByTestId("formLabel-password")[1]).toBeDefined()
    expect(wrapper.getByText("Confirm Password")).toBeTruthy()
    expect(wrapper.getAllByTestId("container-input-password")[1]).toBeDefined()
    expect(wrapper.getAllByTestId("input-password")[1]).toBeDefined()
  })

  test("Should button action correctly", () => {
    const wrapper = render(<RegisterScreen {...createTestProps} />)

    fireEvent.changeText(wrapper.getByTestId("input-email"), "email@gmail.com")
    expect(setState).toBeCalledWith("email@gmail.com")

    fireEvent.changeText(wrapper.getAllByTestId("input-password")[0], "password1")
    expect(setState).toBeCalledWith("password1")

    fireEvent.changeText(wrapper.getAllByTestId("input-password")[1], "password2")
    expect(setState).toBeCalledWith("password2")

    fireEvent.press(wrapper.getByTestId("login-button"))
    expect(createTestProps.navigation.navigate).toBeCalled()

    const loginButton = wrapper.getByTestId("signup-button")
    fireEvent.press(loginButton)
    expect(setState).toBeCalled()
  })

  test("Should signup-button renders correctly when signup-button is pressed and request succeeds", async () => {
    const postFetchMock = postFetch as jest.Mock
    postFetchMock.mockResolvedValue({ success: true, error: false })
    const wrapper = render(<RegisterScreen {...createTestProps} />)
    fireEvent.changeText(wrapper.getByTestId("input-email"), "email@gmail.com")
    fireEvent.changeText(wrapper.getAllByTestId("input-password")[0], "password1")
    fireEvent.changeText(wrapper.getAllByTestId("input-password")[1], "password1")
    
    fireEvent.press(wrapper.getByTestId("signup-button"))
    expect(postFetchMock).toHaveBeenCalledWith("api/auth/signup", { email: "", pass: "" })
    await Promise.resolve()
    expect(createTestProps.navigation.navigate).toHaveBeenCalledWith("Login")
  })
  
  test("Should signup-button renders correctly when signup-button is pressed and request fails", async () => {

    const postFetchMock = postFetch as jest.Mock
    postFetchMock.mockResolvedValue({error: true })
    const wrapper = render(<RegisterScreen {...createTestProps} />)

    fireEvent.press(wrapper.getByTestId("signup-button"))
    expect(postFetchMock).toHaveBeenCalledWith("api/auth/signup", { email: "", pass: "" })
    await Promise.resolve()
    expect(setState).toHaveBeenCalledWith("Signup failed. Please check Email field")
  })
})
