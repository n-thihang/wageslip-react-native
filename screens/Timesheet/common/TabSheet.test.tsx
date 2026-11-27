import { render, fireEvent } from "@testing-library/react-native"
import TabSheet from "./TabSheet"
import { useStores } from "../../../models"

jest.mock("expo-font")
jest.mock("expo-asset")
jest.mock("../../../models", () => ({
    useStores: jest.fn(),
  }))
describe("TabSheet", () => {
  const userStore = {
    Sex: 1,
  }
  beforeEach(() => {
    ;(useStores as jest.Mock).mockReturnValue({
        userStore,
      })
  })
  const props = {
    data: {
      EmpCode: "445",
      day: "2023-07-05T00:00:00.000Z",
      dow: 4,
      down: "Wednesday",
      downs: "Wed",
      LogInHours: "07:55",
      LogOutHours: "17:11",
      LogInTime: new Date(1688543746).toISOString(),
      LogOutTime: new Date(1688577079).toISOString(),
      LateTime: "00:00",
      EarlyTime: "00:00",
      ETIApp: "08:00|5    ",
      ETOApp: null,
      DOApp: null,
      OTApp: "01:00|1    ",
      GOApp: null,
      MLApp: "08:00|1    ",
      DATELOG: "2023-07-05",
      WorkingTime: "08:00",
      RequestCount: 3,
    },
    icon: "",
    labelIcon: "",
    testID: "Test",
    onHandle: jest.fn(),
  }
  it("renders correctly with default props", () => {
    const { getByTestId, getByText } = render(
      <TabSheet
        labelIcon={props.labelIcon}
        data={props.data}
        onHandle={props.onHandle}
        testID={props.testID}
        icon="calendar"
      />,
    )
    expect(getByTestId(props.testID)).toBeTruthy()
    expect(getByText("Date")).toBeTruthy()
    expect(getByText("5")).toBeTruthy()
    expect(getByText("Wed")).toBeTruthy()
    expect(getByText("In time")).toBeTruthy()
    expect(getByText("Out time")).toBeTruthy()
    expect(getByText("Working time")).toBeTruthy()
    expect(getByText("Late")).toBeTruthy()
    expect(getByText("Early")).toBeTruthy()
    expect(getByText("Going out")).toBeTruthy()
    expect(getByText("Day Off")).toBeTruthy()
    expect(getByText("OT")).toBeTruthy()
  })

  it("should call onHandle function with correct parameters when a BodyTable button is pressed", () => {
    const { getAllByTestId } = render(
      <TabSheet
        labelIcon={props.labelIcon}
        data={props.data}
        onHandle={props.onHandle}
        testID={props.testID}
        icon="calendar"
      />,
    )
    const button = getAllByTestId("button")
    fireEvent.press(button[0])
    fireEvent.press(button[1])
    expect(props.onHandle).toHaveBeenCalledTimes(2)
    expect(props.onHandle).toHaveBeenCalledWith(props.data.day, "In time")
    expect(props.onHandle).toHaveBeenCalledWith(props.data.day, "Out time")
  })
})
