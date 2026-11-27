import { fireEvent, render } from "@testing-library/react-native"
import React, { useState as useStateMock } from "react"
import DatePicker from "./DatePicker"
import reactNative from "react-native"

jest.mock("react", () => ({
  ...jest.requireActual("react"),
  useState: jest.fn(),
}))

describe("DatePicker", () => {
  it("renders correctly default props with Platform IOS", async () => {
    reactNative.Platform.OS = "ios"
    const setState = jest.fn()
    ;(useStateMock as jest.Mock).mockImplementation((init) => [init, setState])
    const props = {
      mode: "date",
      onCancel: jest.fn(),
      onConfirm: jest.fn(),
      themeVariant: "dark",
      type: "spinner",
      visible: true,
      value: new Date(),
    }
    const wrapper = render(
      <DatePicker
        mode="date"
        themeVariant="dark"
        type="spinner"
        visible={true}
        value={new Date()}
        onCancel={props.onCancel}
        onConfirm={props.onConfirm}
      />,
    )
    expect(wrapper.getByTestId("dateTimePicker")).toBeDefined()

    fireEvent.press(wrapper.getByText("Confirm"))
    expect(props.onConfirm).toBeCalled()

    fireEvent.press(wrapper.getByText("Cancel"))
    expect(props.onCancel).toBeCalled()

    fireEvent(wrapper.getByTestId("dateTimePicker"), "onChange", {
      nativeEvent: { timestamp: "01/01/1976" },
    })
    fireEvent.press(wrapper.getByText("Confirm"))
    expect(props.onConfirm).toBeCalled()
  })
})
