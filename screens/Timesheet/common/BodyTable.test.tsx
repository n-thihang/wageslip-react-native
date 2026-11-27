import { render, fireEvent } from "@testing-library/react-native"
import BodyTable from "./BodyTable"

describe("BodyTable", () => {
  const props = {
    data: "Item 1|5;Item 2|1",
    type: "active",
    label: "label",
    value: "10:00",
    testID: "TestId",
    onHandle: jest.fn(),
  }
  it("renders correctly with default props", () => {
    const { getByTestId,getAllByTestId } = render(
      <BodyTable data={props.data} label={props.label} type="active" value={props.value} testID={props.testID} onHandle={props.onHandle} />,
    )
    expect(getByTestId("containerTestId")).toBeTruthy()
    expect(getByTestId("containerLabel")).toBeTruthy()
    expect(getByTestId("textLabel")).toBeTruthy()
    expect(getByTestId("containerValue")).toBeTruthy()
    expect(getByTestId("button")).toBeTruthy()

    const textValues = getAllByTestId(/^textValue-/);
    expect(textValues.length).toBe(2);

    expect(textValues[0].props.children).toBe("Item 1|");
    expect(textValues[1].props.children).toBe("Item 2");

    fireEvent.press(getByTestId("button"))
    expect(props.onHandle).toBeCalled()
  })
})
