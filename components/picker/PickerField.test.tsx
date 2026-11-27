import { act, fireEvent, render } from "@testing-library/react-native"
import React, { useState as useStateMock } from "react"
import reactNative from "react-native"
import PickerField from "./PickerField"
import { getAllByText } from "@testing-library/react"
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
describe("PickerField", () => {
  it("renders correctly default props", async () => {
    const props = {
      onCancel: jest.fn(),

      onConfirm: jest.fn(),

      onDisplay: jest.fn(),
    }
    reactNative.Platform.OS = "android"
    const wrapper = render(
      <PickerField
        label="Test"
        mode="date"
        onCancel={props.onCancel}
        onConfirm={props.onConfirm}
        onDisplay={props.onDisplay}
        show={true}
        value={new Date()}
        valueString={"01/01/2023"}
        initData={[
          { label: "test1", value: "123" },
          { label: "test2", value: "321" },
        ]}
      />,
    )
    expect(wrapper.getByTestId("textLabel")).toBeDefined()
    expect(wrapper.getByTestId("buttonField")).toBeDefined()
    expect(wrapper.getByTestId("dateTimePicker")).toBeDefined()
    fireEvent(wrapper.getByTestId("dateTimePicker"), "onChange", {
      nativeEvent: { timestamp: "01/01/1976" },
    })
    await act(async () => {
      fireEvent.press(wrapper.getByText('Confirm'));
    });
    expect(props.onConfirm).toBeCalled()

    fireEvent(wrapper.getByTestId("dateTimePicker"), "onChange",  {
      nativeEvent: { timestamp: "01/01/1976" },
    })
    await act(async () => {
      fireEvent.press(wrapper.getByText('Cancel'));
    });
    expect(props.onCancel).toBeCalled()
  })

  it("renders correctly with mode props is select for Platform IOS", async () => {
    const props = {
      onCancel: jest.fn(),

      onConfirm: jest.fn(),

      onDisplay: jest.fn(),
    }
    reactNative.Platform.OS = "ios"
    const wrapper = render(
      <PickerField
        label="Test"
        mode="select"
        onCancel={props.onCancel}
        onConfirm={props.onConfirm}
        onDisplay={props.onDisplay}
        show={true}
        value={"123"}
        valueString={"01/01/2023"}
        initData={[
          { label: "test1", value: "123" },
          { label: "test2", value: "321" },
        ]}
      />,
    )

    expect(wrapper.getByTestId("textLabel")).toBeDefined()
    expect(wrapper.getByTestId("buttonIOS")).toBeDefined()
    expect(wrapper.getByTestId("modalIOS")).toBeDefined()
    expect(wrapper.getByTestId("container")).toBeDefined()
    expect(wrapper.getByTestId("body")).toBeDefined()
    expect(wrapper.getByTestId("buttonCancel")).toBeDefined()
    expect(wrapper.getByTestId("pickerMember")).toBeDefined()
    expect(wrapper.queryAllByTestId("pickerItem")[0].props.value).toBe("123")
    expect(wrapper.queryAllByTestId("pickerItem")[1].props.value).toBe("321")

    fireEvent.press(wrapper.getByTestId("buttonCancel"))
    expect(props.onCancel).toBeCalled()
  })

  it("renders correctly with mode props is select for Platform Android", async () => {
    const props = {
      onCancel: jest.fn(),

      onConfirm: jest.fn(),

      onDisplay: jest.fn(),
    }
    reactNative.Platform.OS = "android"
    const wrapper = render(
      <PickerField
        label="Test"
        mode="select"
        onCancel={props.onCancel}
        onConfirm={props.onConfirm}
        onDisplay={props.onDisplay}
        show={true}
        value={"123"}
        valueString={"01/01/2023"}
        initData={[
          { label: "test1", value: "123" },
          { label: "test2", value: "321" },
        ]}
      />,
    )

    expect(wrapper.getByTestId("textLabel")).toBeDefined()
    expect(wrapper.getByTestId("containerAndroid")).toBeDefined()
    expect(wrapper.getByTestId("pickerAndroid")).toBeDefined()
    expect(wrapper.queryAllByTestId("pickerItem")[0].props.value).toBe("123")
    expect(wrapper.queryAllByTestId("pickerItem")[1].props.value).toBe("321")
  })
})
