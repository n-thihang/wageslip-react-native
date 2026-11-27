import { render } from "@testing-library/react-native"
import { Feather, MaterialCommunityIcons } from "@expo/vector-icons"
import React from "react"
import Content from "./Content"

jest.mock("expo-font")
jest.mock("expo-asset")
describe("LineData", () => {
  it("renders correctly with default props", async () => {
    const wrapper = render(<Content status="0" />)

    expect(wrapper.getByTestId("textContent")).toBeDefined()
    expect(wrapper.getByTestId("textContent").props.children).toBe("Pending")
  })
  it("renders correctly with default props", async () => {
    const wrapper = render(<Content status="1" />)
    expect(wrapper.getByTestId("textContent")).toBeDefined()
    expect(wrapper.getByTestId("textContent").props.children).toBe("Proccessing")
  })
  it("renders correctly with default props", async () => {
    const wrapper = render(<Content status="2" />)
    expect(wrapper.getByTestId("textContent")).toBeDefined()
    expect(wrapper.getByTestId("textContent").props.children).toBe("Approved")
  })
  it("renders correctly with default props", async () => {
    const wrapper = render(<Content status="3" />)
    expect(wrapper.getByTestId("textContent")).toBeDefined()
    expect(wrapper.getByTestId("textContent").props.children).toBe("Rejected")
  })
  it("renders correctly with default props", async () => {
    const wrapper = render(<Content status="4" />)
    expect(wrapper.getByTestId("textContent")).toBeDefined()
    expect(wrapper.getByTestId("textContent").props.children).toBe("Finally Approved")
  })
  it("renders correctly with default props", async () => {
    const wrapper = render(<Content status="5" />)
    expect(wrapper.getByTestId("textContent")).toBeDefined()
    expect(wrapper.getByTestId("textContent").props.children).toBe("Cancelled")
  })
  it("renders correctly with wrong props", async () => {
    const wrapper = render(<Content status="6" />)
    expect(wrapper.getByTestId("textContent")).toBeDefined()
    expect(wrapper.getByTestId("textContent").props.children).toBe("Not Found")
  })
})
