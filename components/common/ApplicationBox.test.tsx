import { fireEvent, render } from "@testing-library/react-native"
import ApplicationBox from "./ApplicationBox"
import Collection from "../../screens/Application/common/Collection"

jest.mock("@expo/vector-icons", () => ({
  MaterialCommunityIcons: "MaterialCommunityIcons",
  Fontisto: "Fontisto",
  Feather: "Feather",
  MaterialIcons: "MaterialIcons",
}))
jest.mock("expo-font")
jest.mock("expo-asset")

describe("ApplicationBox", () => {
  const props = {
    item: {
      Location: 0,
      RequestCode: 912336,
      Title: "Absent",
      DateRequest: "2023-06-22T14:29:46.433Z",
      DatEffect: "2023-06-01T00:00:00.000Z",
      CurrentState: "1    ",
      Value: "1.0",
      ValueText: "2023-06-01",
      Reason: "Bị đau",
      Project: "",
      Status: "2",
      Name: "Nguyen Van 2040",
      Code: "2040",
      SectionID: "{56a58c4f-9994-4bae-821a-7d6316dbaf4b}",
      CancelReason: null,
      AppType: "Paid leave (Full)",
    },
    replaceRequestApp: jest.fn(),
    cancelRequestApp: jest.fn(),
    displayStatus: jest.fn(),
    type: "User",
  }

  it("renders correctly with the provided props", () => {
    const { getByText, getAllByTestId } = render(
      <ApplicationBox
        item={props.item}
        cancelRequestApp={props.cancelRequestApp}
        displayStatus={props.cancelRequestApp}
        replaceRequestApp={props.replaceRequestApp}
        type="User"
      />,
    )
    expect(getAllByTestId("container")).toBeDefined()
    expect(getByText("App No.")).toBeTruthy()
    expect(getByText("Date")).toBeTruthy()
    expect(getByText("Time")).toBeTruthy()
    expect(getByText("Reason")).toBeTruthy()
    expect(getByText("Status")).toBeTruthy()
    expect(getByText("Action")).toBeTruthy()

    expect(getByText("912336")).toBeTruthy()
    expect(getByText("22/06/2023")).toBeTruthy()
    expect(getByText("01/06/2023")).toBeTruthy()
    expect(getByText("Paid leave (Full)")).toBeTruthy()
    expect(getByText("Bị đau")).toBeTruthy()
    expect(getByText("1.0")).toBeTruthy()
  })

  it("calls replaceRequestApp when the 'Replace' button is pressed", () => {
    const { getByText } = render(
      <ApplicationBox
        item={props.item}
        cancelRequestApp={props.cancelRequestApp}
        displayStatus={props.cancelRequestApp}
        replaceRequestApp={props.replaceRequestApp}
        type="User"
      />,
    )

    const replaceButton = getByText("Replace")
    expect(replaceButton).toBeTruthy()

    fireEvent.press(replaceButton)
    expect(props.replaceRequestApp).toHaveBeenCalledWith(912336)
  })

  it("calls cancelRequestApp when the 'Cancel' button is pressed", () => {
    const { getByText } = render(
      <ApplicationBox
        item={props.item}
        cancelRequestApp={props.cancelRequestApp}
        displayStatus={props.cancelRequestApp}
        replaceRequestApp={props.replaceRequestApp}
        type="User"
      />,
    )

    const cancelButton = getByText("Cancel")
    expect(cancelButton).toBeTruthy()

    fireEvent.press(cancelButton)
    expect(props.cancelRequestApp).toHaveBeenCalledWith(912336)
  })

  it("calls displayStatus when the status section is pressed", () => {
    const { getByTestId } = render(
      <ApplicationBox
        item={props.item}
        cancelRequestApp={props.cancelRequestApp}
        displayStatus={props.displayStatus}
        replaceRequestApp={props.replaceRequestApp}
        type="User"
      />,
    )
    const statusSection = getByTestId("buttonIcon")
    expect(statusSection).toBeTruthy()

    fireEvent.press(statusSection)
    expect(props.displayStatus).toHaveBeenCalledWith(912336)
  })
})
