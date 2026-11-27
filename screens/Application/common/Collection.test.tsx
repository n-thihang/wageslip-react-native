import { fireEvent, render } from "@testing-library/react-native"
import Collection from "./Collection"
jest.mock("@expo/vector-icons", () => ({
  MaterialCommunityIcons: "MaterialCommunityIcons",
  Fontisto: "Fontisto",
  Feather: "Feather",
  MaterialIcons: "MaterialIcons",
}))
jest.mock("expo-font")
jest.mock("expo-asset")

describe("Collection", () => {
  const props = {
    label: "Test Label",
    value: "Test Value",
    comment: "Test Comment",
    type: "Display",
    actionType: "User",
    code: 123,
    replaceRequestApp: jest.fn(),
    cancelRequestApp: jest.fn(),
    displayStatus: jest.fn(),
    status: "5",
  }
  it("renders correctly with Display type", () => {
    const { getByTestId, getByText } = render(
      <Collection
        label={props.label}
        type="Display"
        actionType="User"
        cancelRequestApp={props.cancelRequestApp}
        code={props.code}
        comment={props.comment}
        displayStatus={props.displayStatus}
        replaceRequestApp={props.replaceRequestApp}
        status={props.status}
        value={props.value}
      />,
    )

    expect(getByTestId("container")).toBeTruthy()
    expect(getByTestId("containerHeader")).toBeTruthy()
    expect(getByTestId("label")).toBeTruthy()

    expect(getByTestId("containerBody")).toBeTruthy()
    expect(getByTestId("textValue")).toBeTruthy()
    expect(getByTestId("textComment")).toBeTruthy()

    expect(getByText("Test Label")).toBeTruthy()
    expect(getByText("Test Value")).toBeTruthy()
    expect(getByText("Test Comment")).toBeTruthy()
  })

  it("renders correctly with Action type and User actionType", () => {
    const { getByTestId, getByText } = render(
      <Collection
        label={props.label}
        type="Action"
        actionType="User"
        cancelRequestApp={props.cancelRequestApp}
        code={props.code}
        comment={props.comment}
        displayStatus={props.displayStatus}
        replaceRequestApp={props.replaceRequestApp}
        status="5"
        value={props.value}
      />,
    )
    expect(getByTestId("containerBody")).toBeTruthy()
    expect(getByTestId("button")).toBeTruthy()
    expect(getByTestId("textButton")).toBeTruthy()
    expect(getByText("Cancel")).toBeTruthy()

    fireEvent.press(getByTestId("textButton"))
    expect(props.cancelRequestApp).toHaveBeenCalledWith(123)
  })

  it("renders correctly with Action type , User actionType and Status 1", () => {
    const { getByText, getAllByTestId } = render(
      <Collection
        label={props.label}
        type="Action"
        actionType="User"
        cancelRequestApp={props.cancelRequestApp}
        code={props.code}
        comment={props.comment}
        displayStatus={props.displayStatus}
        replaceRequestApp={props.replaceRequestApp}
        status="1"
        value={props.value}
      />,
    )

    expect(getAllByTestId("textButton")).toBeTruthy()
    expect(getByText("Cancel")).toBeTruthy()
    expect(getByText("Replace")).toBeTruthy()

    fireEvent.press(getByText("Replace"))
    expect(props.replaceRequestApp).toHaveBeenCalledWith(123)

    fireEvent.press(getByText("Cancel"))
    expect(props.cancelRequestApp).toHaveBeenCalledWith(123)
  })

  it("renders correctly with Status type and Value 1", () => {
    const { getByText, getByTestId } = render(
      <Collection
        label={props.label}
        type="Status"
        actionType="User"
        cancelRequestApp={props.cancelRequestApp}
        code={props.code}
        comment={props.comment}
        displayStatus={props.displayStatus}
        replaceRequestApp={props.replaceRequestApp}
        status="1"
        value="1"
      />,
    )

    expect(getByTestId("containerBody")).toBeTruthy()
    expect(getByTestId("button")).toBeTruthy()
    expect(getByTestId("iconStatus")).toBeTruthy()
  })
})
