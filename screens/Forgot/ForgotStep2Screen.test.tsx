import { fireEvent, render } from "@testing-library/react-native"
import ForgotStep2Screen from "./ForgotStep2Screen"
import { AppStackScreenProps } from "../../navigators"
import { Screen } from "../../components/container/Screen"
import React, { useState as useStateMock } from "react"
import { FetchProblem, postFetch } from "../../services/fetch"

// Ject Mock
jest.mock("../../components/container/Screen", () => {
  return {
    Screen: ({ children }) => {
      return <>{children}</>
    },
  }
})
jest.mock("../../services/fetch")
jest.mock("react", () => ({
  ...jest.requireActual("react"),
  useState: jest.fn(),
}))
describe("ForgotStep2Screen", () => {
  const setState = jest.fn()
  beforeEach(() => {
    ;(useStateMock as jest.Mock).mockImplementation((init) => [init, setState])
  })

  const createTestProps = {
    navigation: {
      navigate: jest.fn(),
    } as unknown,
    route: {
      params: {
        token: "token",
      },
    },
  } as AppStackScreenProps<"ForgotStep2">

  test("Should renders correctly when mode is setting", async () => {
    const wrapper = render(<ForgotStep2Screen {...createTestProps} />)

    expect(wrapper.getByTestId("container-image")).toBeDefined()
    expect(wrapper.getAllByTestId("container-touch-password")).toHaveLength(2)

    expect(wrapper.getByTestId("container-login")).toBeDefined()
    expect(wrapper.getByTestId("login-button")).toBeDefined()
    expect(wrapper.getByText("Back To Login")).toBeDefined()

    expect(wrapper.getByTestId("container-save")).toBeDefined()
    expect(wrapper.getByTestId("save-button")).toBeDefined()
    expect(wrapper.getByText("SAVE")).toBeDefined()
  })

  test("Should renders correctly when mode is success", async () => {
    const wrapper = render(<ForgotStep2Screen {...createTestProps} mode="Success" />)
    expect(wrapper.getByText("Success!")).toBeDefined()
    expect(wrapper.getByText("Password change successful!")).toBeDefined()
  })

  test("Should renders correctly when mode is error", async () => {
    const wrapper = render(<ForgotStep2Screen {...createTestProps} mode="Error" />)
    expect(wrapper.getByText("Ooops...")).toBeDefined()
    expect(wrapper.getByText("Password change error")).toBeDefined()
  })

  test("Should AuthLogo renders correctly", async () => {
    const { getByTestId,getByText } = render(<ForgotStep2Screen {...createTestProps} />)
    expect(getByTestId("image")).toBeDefined()
    expect(getByText("Forgot Password?")).toBeDefined()
    expect(getByText("Your new password must be different from previous used passwords")).toBeDefined()
  })

  test("Should TextField Password renders correctly", async () => {
    const wrapper = render(<ForgotStep2Screen {...createTestProps} />)

    expect(wrapper.getAllByTestId("container-touch-password")[0]).toBeDefined()
    expect(wrapper.getAllByTestId("formLabel-password")[0]).toBeDefined()
    expect(wrapper.getByText("New Password")).toBeDefined()
    expect(wrapper.getAllByTestId("container-input-password")[0]).toBeDefined()
    expect(wrapper.getAllByTestId("input-password")[0]).toBeDefined()

    expect(wrapper.getAllByTestId("container-touch-password")[1]).toBeDefined()
    expect(wrapper.getAllByTestId("formLabel-password")[1]).toBeDefined()
    expect(wrapper.getByText("Confirm Password")).toBeDefined()
    expect(wrapper.getAllByTestId("container-input-password")[1]).toBeDefined()
    expect(wrapper.getAllByTestId("input-password")[1]).toBeDefined()
  })

  test("Should save-button renders when save-button is pressed and request succeeds", async () => {
    const postFetchMock = postFetch as jest.Mock
    postFetchMock.mockResolvedValue({ success: true, error: false })
    const wrapper = render(<ForgotStep2Screen {...createTestProps} />)

    fireEvent.press(wrapper.getByTestId("save-button"))
    expect(postFetchMock).toHaveBeenCalledWith("api/auth/resetpass", { pass: "", token: "token" })
    await Promise.resolve()
    expect(setState).toHaveBeenCalledWith("Success")
    expect(wrapper.queryByTestId("notify-successs")).toBeNull()
  })

  test("Should  save-button renders correctly when save-button is pressed and request fails", async () => {
    const postFetchMock = postFetch as jest.Mock
    postFetchMock.mockResolvedValue({ success: false, error: true })
    const wrapper = render(<ForgotStep2Screen {...createTestProps} />)

    fireEvent.press(wrapper.getByTestId("save-button"))
    expect(postFetchMock).toHaveBeenCalledWith("api/auth/resetpass", { pass: "", token: "token" })
    await Promise.resolve()
    expect(setState).toHaveBeenCalledWith("Error")
    expect(wrapper.queryByTestId("notify-error")).toBeNull()
  })
})
