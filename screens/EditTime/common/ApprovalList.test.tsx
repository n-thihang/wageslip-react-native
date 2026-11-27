import React, { useState as useStateMock } from "react"
import { render, fireEvent, act } from "@testing-library/react-native"
import ApprovalList from "./ApprovalList"

jest.mock("@expo/vector-icons", () => ({
  Octicons: "Octicons",
}))

describe("ApprovalList", () => {
  const props = {
    name: "mockName",
    position: "mockPosition",
    section: "mockSection",
    prioritize: 1,
    employeeID: "mockEmployeeID",
    onRemove: jest.fn(),
  }
  it("renders correctly with default props", async () => {
    const wrapper = render(
      <ApprovalList
        employeeID={props.employeeID}
        name={props.name}
        onRemove={props.onRemove}
        position={props.position}
        prioritize={props.prioritize}
        section={props.section}
      />,
    )
    expect(wrapper.getByTestId("container")).toBeDefined()
    expect(wrapper.getByTestId("containerContent")).toBeDefined()
    expect(wrapper.getByTestId("textName")).toBeDefined()
    expect(wrapper.getByTestId("textPosition")).toBeDefined()
    expect(wrapper.getByTestId("containerAction")).toBeDefined()
    expect(wrapper.getByTestId("textSection")).toBeDefined()
    expect(wrapper.getByTestId("button")).toBeDefined()
    expect(wrapper.getByTestId("icon")).toBeDefined()
  })

  it("calls onRemove when the remove button is pressed", () => {
    const wrapper = render(
      <ApprovalList
        employeeID={props.employeeID}
        name={props.name}
        onRemove={props.onRemove}
        position={props.position}
        prioritize={props.prioritize}
        section={props.section}
      />,
    )
    fireEvent.press(wrapper.getByTestId("button"))
    expect(props.onRemove).toHaveBeenCalledWith(props.employeeID)
  })

  it("does not render remove button when prioritize is 3", () => {
    const wrapper = render(
      <ApprovalList
        employeeID={props.employeeID}
        name={props.name}
        onRemove={props.onRemove}
        position={props.position}
        prioritize={3}
        section={props.section}
      />,
    )
    const button = wrapper.queryByTestId("button")

    expect(button).toBeNull()
  })
})
