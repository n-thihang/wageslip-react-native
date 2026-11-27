import { render, fireEvent } from "@testing-library/react-native"
import HeaderTable from "./HeaderTable"

jest.mock("@expo/vector-icons", () => ({
  MaterialCommunityIcons: "MaterialCommunityIcons",
}))

describe("HeaderTable", () => {
  const props = {
    label: "label",
    dateNumber: "dateNumber",
    dateString: "dateString",
    icon: "calendar",
    testID: "testID",
  }
  it("renders correctly with default props", () => {
    const { getByTestId,getByText } = render(
      <HeaderTable
        dateNumber={props.dateNumber}
        dateString={props.dateString}
        icon="calendar"
        label={props.label}
        testID="TEST"
      />,
    )

    expect(getByTestId("container-headerTableTEST")).toBeTruthy()
    expect(getByTestId("container1")).toBeTruthy()
    expect(getByTestId("icon")).toBeTruthy()
    expect(getByTestId("textLabel")).toBeTruthy()
    expect(getByTestId("container2")).toBeTruthy()
    expect(getByTestId("textNumber")).toBeTruthy()
    expect(getByTestId("textString")).toBeTruthy()
    expect(getByTestId("textString")).toBeTruthy()
    expect(getByText("label")).toBeTruthy()
    expect(getByText("dateNumber")).toBeTruthy()
    expect(getByText("dateString")).toBeTruthy()
  })
})
