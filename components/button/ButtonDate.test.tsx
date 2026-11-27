import { render, fireEvent, act } from "@testing-library/react-native"
import { Platform } from "react-native"
import React, { useState as useStateMock } from "react"
import ButtonDate from "./ButtonDate"
import DatePicker from "../picker/DatePicker"
import { useStores } from "../../models"
import { formatDateString } from "../../utils/formatDate"

jest.mock("../../models", () => ({
  useStores: jest.fn(),
}))

describe("ButtonDate", () => {
  const setTime = jest.fn()
  beforeEach(() => {
    ;(useStores as jest.Mock).mockReturnValue({
      timerStore: {
        timer: new Date(),
        setTime: setTime,
      },
    })
  })
  let dataSet = [
    {
      type: "set",
      nativeEvent: {
        timestamp: new Date().setHours(0, 0, 0, 0),
      },
    },
    new Date().setHours(0, 0, 0, 0),
  ]
  it("renders correctly with default props", () => {
    Platform.OS = "ios"
    const { getByTestId, getByText } = render(<ButtonDate />)

    expect(getByTestId("button")).toBeTruthy()
    expect(getByText(formatDateString(new Date(), "dd/mm/yyyy"))).toBeTruthy()
  })

  it("opens the date picker on button press", async () => {
    Platform.OS = "ios"
    const { getByTestId, getByText } = render(<ButtonDate />)

    const button = getByTestId("button")
    expect(button).toBeTruthy()

    fireEvent.press(button)

    const datePicker = getByTestId("dateTimePicker")
    expect(datePicker).toBeTruthy()
    expect(getByText("Cancel")).toBeDefined()
    expect(getByText("Confirm")).toBeDefined()

    await act(async () => {
      fireEvent.press(getByText("Confirm"))
    })
    expect(setTime).toBeCalled()
  })
})
