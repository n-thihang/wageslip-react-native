import React from "react"
import { render } from "@testing-library/react-native"
import EventItem from "./EventItem"

jest.mock("@expo/vector-icons", () => ({
  Feather: "Feather",
  FontAwesome: "FontAwesome",
  MaterialCommunityIcons: "MaterialCommunityIcons",
}))

describe("EventItem component", () => {
  const mockEvent = {
    EventID: "1",
    Title: "Sample Event",
    Content: "Sample content",
    Cover: "sample-cover.jpg",
    PublicDate: "1628659200",
    Code: "SAMPLE123",
    Creator: "HangNgo",
    isDraft: true,
    Total: 100,
  }

  it("renders title correctly", () => {
    const { getByText } = render(<EventItem item={mockEvent} />)
    const titleElement = getByText("Sample Event")
    expect(titleElement).toBeTruthy()
  })

  it("renders creator correctly", () => {
    const { getByText } = render(<EventItem item={mockEvent} />)
    const creatorElement = getByText("HangNgo")
    expect(creatorElement).toBeTruthy()
  })

  it("renders draft icon for draft events", () => {
    const { getByTestId } = render(<EventItem item={mockEvent} />)
    const draftIcon = getByTestId("draft-icon")
    expect(draftIcon).toBeTruthy()
  })

  //   it("renders publication date correctly", () => {
  //     const { getByText } = render(<EventItem item={mockEvent} />)
  //     const dateElement = getByText("11/08/2023")
  //     expect(dateElement).toBeTruthy()
  //   })
})
