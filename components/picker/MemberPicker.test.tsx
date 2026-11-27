import reactNative from "react-native"
import { fireEvent, render } from "@testing-library/react-native"
import React, { useState as useStateMock } from "react"
import MemberPicker from "./MemberPicker"
import { Picker } from "@react-native-picker/picker"
jest.mock("@react-native-picker/picker", () => {
  const React = require("React")
  const RealComponent = jest.requireActual("@react-native-picker/picker")

  class Picker extends React.Component {
    static Item = (props: { children: never }) => {
      return React.createElement("Item", props, props.children)
    }

    render() {
      return React.createElement("Picker", this.props, this.props.children)
    }
  }

  Picker.propTypes = RealComponent.propTypes
  return {
    Picker,
  }
})
describe("MemberPicker", () => {
  it("renders correctly default props with Platform Android", async () => {
    const props = {
      onSelect: jest.fn(),
      onHide: jest.fn(),
    }
    reactNative.Platform.OS = "android"
    const wrapper = render(
      <MemberPicker
        value="123"
        onSelect={props.onSelect}
        members={[
          { label: "test1", value: "123" },
          { label: "test2", value: "321" },
        ]}
        onHide={props.onHide}
        opened={true}
      />,
    )

    expect(wrapper.getByTestId("containerAndroid")).toBeDefined()
    expect(wrapper.getByTestId("pickerAndroid")).toBeDefined()
    expect(wrapper.queryAllByTestId("pickerItem")[0].props.value).toBe("123")
    expect(wrapper.queryAllByTestId("pickerItem")[1].props.value).toBe("321")
  })
  it("renders correctly default props with Platform IOS", async () => {
    const props = {
      onSelect: jest.fn(),
      onHide: jest.fn(),
    }
    reactNative.Platform.OS = "ios"
    const wrapper = render(
      <MemberPicker
        value="123"
        onSelect={props.onSelect}
        members={[
          { label: "test1", value: "123" },
          { label: "test2", value: "321" },
        ]}
        onHide={props.onHide}
        opened={true}
      />,
    )

    expect(wrapper.getByTestId("modalIOS")).toBeDefined()
    expect(wrapper.getByTestId("container")).toBeDefined()
    expect(wrapper.getByTestId("body")).toBeDefined()
    expect(wrapper.getByTestId("buttonCancel")).toBeDefined()
    expect(wrapper.getByTestId("pickerMember")).toBeDefined()
    expect(wrapper.queryAllByTestId("pickerItem")[0].props.value).toBe("123")
    expect(wrapper.queryAllByTestId("pickerItem")[1].props.value).toBe("321")

    fireEvent.press(wrapper.getByTestId("buttonCancel"))
    expect(props.onHide).toBeCalled()
  })
})
