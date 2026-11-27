import { fireEvent, render } from "@testing-library/react-native"
import ReasonModal from "./ReasonModal"

jest.mock("@expo/vector-icons", () => ({
  AntDesign: "AntDesign",
}))
jest.mock("expo-font")
jest.mock("expo-asset")

describe("ReasonModal", () => {
  const props = {
    visible: true,
    onChangeText: jest.fn(),
    onCancel: jest.fn(),
    onSend: jest.fn(),
  }
  it("renders correctly when visible", async () => {
    const wrapper = render(
      <ReasonModal
        onCancel={props.onCancel}
        onChangeText={props.onChangeText}
        onSend={props.onSend}
        visible={props.visible}
      />,
    )
    expect(wrapper.getByTestId("modal")).toBeDefined()
    expect(wrapper.getByTestId("container")).toBeDefined()
    expect(wrapper.getByTestId("card")).toBeDefined()
    expect(wrapper.getByTestId("cardHeader")).toBeDefined()
    expect(wrapper.getByTestId("cardHeaderContainerText")).toBeDefined()
    expect(wrapper.getByTestId("cardHeaderText")).toBeDefined()
    expect(wrapper.getByTestId("cardHeaderContainerButton")).toBeDefined()
    expect(wrapper.getByTestId("cardHeaderButton")).toBeDefined()
    expect(wrapper.getByTestId("iconButton")).toBeDefined()
    expect(wrapper.getByTestId("cardBody")).toBeDefined()
    expect(wrapper.getByTestId("container-touch-off")).toBeDefined()
    expect(wrapper.getByTestId("container-input-off")).toBeDefined()
    expect(wrapper.getByTestId("textFiled")).toBeDefined()
    expect(wrapper.getByTestId("buttonSend")).toBeDefined()
    expect(wrapper.getByTestId("textSend")).toBeDefined()
    expect(wrapper.getByTestId("buttonCancel")).toBeDefined()
    expect(wrapper.getByTestId("textCancel")).toBeDefined()
  })

  it("hides the modal when visible is false", () => {
    const wrapper = render(
      <ReasonModal
        onCancel={props.onCancel}
        onChangeText={props.onChangeText}
        onSend={props.onSend}
        visible={!props.visible}
      />,
    )
    expect(wrapper.queryByTestId("modal")).toBeDefined()
    expect(wrapper.queryByTestId("container")).toBeNull()
  })
  it("calls onCancel when the cancel button is pressed", () => {
    const wrapper = render(
      <ReasonModal
        onCancel={props.onCancel}
        onChangeText={props.onChangeText}
        onSend={props.onSend}
        visible={props.visible}
      />,
    )
    const cancelButton = wrapper.getByTestId("buttonCancel")
    const cardHeaderButton = wrapper.getByTestId("cardHeaderButton")
    fireEvent.press(cancelButton)
    fireEvent.press(cardHeaderButton)

    expect(props.onCancel).toHaveBeenCalled()
    expect(props.onCancel).toHaveBeenCalled()
  })
  it("calls onCancel when the cancel button in header is pressed", () => {
    const wrapper = render(
      <ReasonModal
        onCancel={props.onCancel}
        onChangeText={props.onChangeText}
        onSend={props.onSend}
        visible={props.visible}
      />,
    )
    const cardHeaderButton = wrapper.getByTestId("cardHeaderButton")
    fireEvent.press(cardHeaderButton)

    expect(props.onCancel).toHaveBeenCalled()
  })
  it("calls onSend when the send button is pressed", () => {
    const wrapper = render(
      <ReasonModal
        onCancel={props.onCancel}
        onChangeText={props.onChangeText}
        onSend={props.onSend}
        visible={props.visible}
      />,
    )

    const sendButton = wrapper.getByTestId("buttonSend")
    fireEvent.press(sendButton)

    expect(props.onSend).toHaveBeenCalled()
  })
})
