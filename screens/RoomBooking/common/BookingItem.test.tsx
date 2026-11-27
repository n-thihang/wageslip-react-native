import { render } from "@testing-library/react-native"
import React from "react"
import BookingItem from "./BookingItem"
describe("BookingItem", () => {
  const defaultProps = {
    item: {
      ID: 49,
      RoomID: 3,
      Title: "Test Booking",
      Date: "2023-06-29T00:00:00.000Z",
      StartTime: "1688036400000",
      EndTime: "1688037300000",
      Description: "",
      CreateUserID: "2040",
      EmpName: "Nguyen Van 2040",
      Dept: "ADC",
      RoomName: "Red Area",
      CreateDate: "1687920500",
      UpdateDate: null,
    },
  }
  it("renders correctly with default props", () => {
    const wrapper = render(<BookingItem item={defaultProps.item} />)
    expect(wrapper.getByTestId("container")).toBeDefined()
    expect(wrapper.getByTestId("roomName")).toHaveTextContent(defaultProps.item.RoomName)
    expect(wrapper.getByTestId("dayStartTime")).toHaveTextContent("29")
    expect(wrapper.getByTestId("dateStartTime")).toHaveTextContent("Thu")
    expect(wrapper.getByTestId("title")).toHaveTextContent(defaultProps.item.Title)
    expect(wrapper.getByTestId("duringTime")).toHaveTextContent("18:00 - 18:15")
  })
})
