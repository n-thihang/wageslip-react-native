import { fireEvent, render } from "@testing-library/react-native"
import ForgotStep1Screen from "./ForgotStep1Screen"
import { AppStackScreenProps } from "../../navigators"
import { Screen } from "../../components/container/Screen"
import React, { useState as useStateMock } from "react"
import { FetchProblem, postFetch } from "../../services/fetch"
import imageLogo from "../../assets/images/logo/logo-login.png"
// Ject Mock
jest.mock("../../components/container/Screen", () => {
  return {
    Screen: ({ children }) => {
      return <>{children}</>
    },
  }
})
jest.mock("../../services/fetch")

describe("ForgotStep1Screen", () => {
  const createTestProps = {
    navigation: {
      navigate: jest.fn(),
    } as unknown,
    route: jest.fn() as unknown,
  } as AppStackScreenProps<"ForgotStep1">

  test("Should renders correctly", async () => {
    const wrapper = render(<ForgotStep1Screen {...createTestProps} />)

    expect(wrapper.getByTestId("container-image")).toBeDefined()
    expect(wrapper.getByTestId("container-touch-email")).toBeDefined()

    expect(wrapper.getByTestId("container-send")).toBeDefined()
    expect(wrapper.getByTestId("send-button")).toBeDefined()
    expect(wrapper.getByText("SEND LINK")).toBeTruthy()

    expect(wrapper.getByTestId("container-login")).toBeDefined()
    expect(wrapper.getByTestId("login-button")).toBeDefined()
    expect(wrapper.getByText("Back To Login")).toBeTruthy()
  })

  test("Should AuthLogo renders correctly", async () => {
    const { getByTestId,getByText } = render(<ForgotStep1Screen {...createTestProps} />)
    expect(getByTestId("image")).toBeDefined()
    expect(getByText("Forgot Password?")).toBeTruthy()
    expect(getByText("Enter your email and we will send you instruction to reset your password.")).toBeTruthy()
  })

  test("Should TextField Email renders correctly", async () => {
    const { getByTestId,getByText } = render(<ForgotStep1Screen {...createTestProps} />)
    expect(getByTestId("container-touch-email")).toBeDefined()
    expect(getByTestId("formLabel-email")).toBeDefined()
    expect(getByText("Email")).toBeTruthy()
    expect(getByTestId("container-input-email")).toBeDefined()
    expect(getByTestId("input-email")).toBeDefined()
  })

  test("Should handle handleForgotPassword and handle onChangeText correct", async () => {
    const setStateMock = jest.fn()
    const useStateSpy = jest.spyOn(React, "useState")
    const useStateMock: any = (initState: any) => [initState, setStateMock]
    useStateSpy.mockImplementation(useStateMock)

    const wrapper = render(<ForgotStep1Screen {...createTestProps} />)

    fireEvent.changeText(wrapper.getByTestId("input-email"), "email@gmail.com")
    expect(setStateMock).toBeCalledWith("email@gmail.com")

    fireEvent.press(wrapper.getByTestId("login-button"))
    expect(createTestProps.navigation.navigate).toHaveBeenCalledWith("Login")

    fireEvent.press(wrapper.getByTestId("send-button"))
    expect(setStateMock).toBeCalledWith(true)
  })

  test("should navigate to ForgotStep2 when send-button is pressed and request succeeds", async () => {
    const postFetchMock = postFetch as jest.Mock
    postFetchMock.mockResolvedValue({ success: true, token: "token" })
    const wrapper = render(<ForgotStep1Screen {...createTestProps} />)
    fireEvent.press(wrapper.getByTestId("send-button"))
    expect(postFetchMock).toHaveBeenCalledWith("api/auth/forgot", { email: "" })
    await Promise.resolve()
    expect(createTestProps.navigation.navigate).toHaveBeenCalledWith("ForgotStep2", {
      token: "token",
    })
  })

  test("should show error message when send-button is pressed and request fails", async () => {
    const setStateMock = jest.fn()
    const useStateSpy = jest.spyOn(React, "useState")
    const useStateMock: any = (initState: any) => [initState, setStateMock]
    useStateSpy.mockImplementation(useStateMock)

    const postFetchMock = postFetch as jest.Mock
    postFetchMock.mockResolvedValue({ error: true })
    const wrapper = render(<ForgotStep1Screen {...createTestProps} />)
    fireEvent.press(wrapper.getByTestId("send-button"))
    expect(postFetchMock).toHaveBeenCalledWith("api/auth/forgot", { email: "" })
    await Promise.resolve()
    expect(setStateMock).toBeCalledWith("Reset password failed. Please check Email field")
  })
})
