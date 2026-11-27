import { act, fireEvent, render } from "@testing-library/react-native"
import EditTimeScreen, { PropsNaviagtion } from "./EditTimeScreen"
import { useStores } from "../../models"
import { formatDateString } from "../../utils/formatDate"
import { postFetch } from "../../services/fetch"

jest.mock("../../services/fetch")
jest.mock("expo-font")
jest.mock("expo-asset")
jest.mock("../../models", () => ({
  useStores: jest.fn(),
}))
jest.mock("../../components/container/Screen", () => {
  return {
    Screen: ({ children }) => {
      return <>{children}</>
    },
  }
})
describe("EditTimeScreen", () => {
  let props = {
    navigation: {
      navigate: jest.fn(),
    } as unknown,
    route: jest.fn() as unknown,
  } as PropsNaviagtion

  beforeEach(() => {
    const authenticationStore = {
      authEmail: "test@example.com",
      validationError: "",
      authToken: "123321",
    }
    const userStore = {
      Location: 0,
      getProp: jest.fn().mockReturnValue("1q2w3e"),
    }
    const approvedListStore = {
      approvedByList: [],
      setApprovedList: jest.fn(),
    }
    ;(useStores as jest.Mock).mockReturnValue({
      authenticationStore,
      userStore,
      approvedListStore,
      reloadStore: { setProp: jest.fn() },
      projectList: { projectList: [], setProjectList: jest.fn() },
    })
  })

  afterEach(() => {
    jest.clearAllMocks()
  })

  it("renders correctly with default props", async () => {
    const wrapper = render(<EditTimeScreen navigation={props.navigation} route={props.route} />)
    expect(wrapper.getByText("Date")).toBeDefined()
    expect(wrapper.getByText(formatDateString(new Date(), "dd/mm/yyyy"))).toBeDefined()
    expect(wrapper.getByText("Time")).toBeDefined()
    expect(wrapper.getByText("Edit Time")).toBeDefined()
    expect(wrapper.getByText("Check In")).toBeDefined()
    expect(wrapper.getByText("Reason")).toBeDefined()
    expect(wrapper.getByTestId("textField")).toBeDefined()
    expect(wrapper.getByText("Save")).toBeDefined()
    expect(wrapper.getByText("Cancel")).toBeDefined()

    fireEvent.press(wrapper.getByTestId("buttonCancel"))
    expect(props.navigation.navigate).toBeCalledWith("TimeSheetScreen")
  })

  it("renders correctly with props mode === Out time", async () => {
    let propsOutTime = {
      navigation: {
        navigate: jest.fn(),
      } as unknown,
      route: {
        params: {
          type: "Out time",
          code: null,
          date: new Date().toISOString(),
        },
      },
    } as PropsNaviagtion

    const postFetchMock = postFetch as jest.Mock
    const wrapper = render(
      <EditTimeScreen navigation={propsOutTime.navigation} route={propsOutTime.route} />,
    )
    expect(wrapper.getByText("Date")).toBeDefined()
    expect(wrapper.getByText(formatDateString(new Date(), "dd/mm/yyyy"))).toBeDefined()
    expect(wrapper.getByText("Time")).toBeDefined()
    expect(wrapper.getByText("Edit Time")).toBeDefined()
    expect(wrapper.getByText("Check Out")).toBeDefined()
    expect(wrapper.getByText("Reason")).toBeDefined()
    expect(wrapper.getByTestId("textField")).toBeDefined()
    expect(wrapper.getByText("Save")).toBeDefined()
    expect(wrapper.getByText("Cancel")).toBeDefined()

    fireEvent.press(wrapper.getByTestId("buttonCancel"))
    expect(propsOutTime.navigation.navigate).toBeCalledWith("TimeSheetScreen")

    fireEvent.press(wrapper.getByTestId("buttonSave"))
    expect(postFetchMock).toBeCalled()
  })
  it("renders correctly with props mode === Going out", async () => {
    let propsOutTime = {
      navigation: {
        navigate: jest.fn(),
      } as unknown,
      route: {
        params: {
          type: "Going out",
          code: null,
          date: new Date().toISOString(),
        },
      },
    } as PropsNaviagtion
    const postFetchMock = postFetch as jest.Mock
    const wrapper = render(
      <EditTimeScreen navigation={propsOutTime.navigation} route={propsOutTime.route} />,
    )
    expect(wrapper.getByText("Date")).toBeDefined()
    expect(wrapper.getByText("From")).toBeDefined()
    expect(wrapper.getByText("To")).toBeDefined()
    expect(wrapper.getByText("Reason")).toBeDefined()
    expect(wrapper.getByTestId("textField")).toBeDefined()
    expect(wrapper.getByText("Save")).toBeDefined()
    expect(wrapper.getByText("Cancel")).toBeDefined()

    fireEvent.press(wrapper.getByTestId("buttonCancel"))
    expect(propsOutTime.navigation.navigate).toBeCalledWith("TimeSheetScreen")

    fireEvent.press(wrapper.getByTestId("buttonSave"))
    expect(postFetchMock).toBeCalled()
  })
  it("renders correctly with props mode === Day Off", async () => {
    let propsOutTime = {
      navigation: {
        navigate: jest.fn(),
      } as unknown,
      route: {
        params: {
          type: "Day Off",
          code: null,
          date: new Date().toISOString(),
        },
      },
    } as PropsNaviagtion
    const postFetchMock = postFetch as jest.Mock
    const wrapper = render(
      <EditTimeScreen navigation={propsOutTime.navigation} route={propsOutTime.route} />,
    )
    expect(wrapper.getByText("Date")).toBeDefined()
    expect(wrapper.getByText("Total of time off")).toBeDefined()
    expect(wrapper.getByText("Full day")).toBeDefined()
    expect(wrapper.getByText("Leave Type")).toBeDefined()
    expect(wrapper.getByText("Paid leave")).toBeDefined()
    expect(wrapper.getByText("Reason")).toBeDefined()
    expect(wrapper.getByText("Save")).toBeDefined()
    expect(wrapper.getByText("Cancel")).toBeDefined()
    expect(wrapper.getByTestId("textField")).toBeDefined()

    fireEvent.press(wrapper.getByTestId("buttonCancel"))
    expect(propsOutTime.navigation.navigate).toBeCalledWith("TimeSheetScreen")

    fireEvent.press(wrapper.getByTestId("buttonSave"))
    expect(postFetchMock).toBeCalled()
  })
  it("renders correctly with props mode === OT", async () => {
    let propsOutTime = {
      navigation: {
        navigate: jest.fn(),
      } as unknown,
      route: {
        params: {
          type: "OT",
          code: null,
          date: new Date().toISOString(),
        },
      },
    } as PropsNaviagtion
    const postFetchMock = postFetch as jest.Mock
    const wrapper = render(
      <EditTimeScreen navigation={propsOutTime.navigation} route={propsOutTime.route} />,
    )
    expect(wrapper.getByText("Date")).toBeDefined()
    expect(wrapper.getByText("Overtime For")).toBeDefined()
    expect(wrapper.getByText(" Overtime Type")).toBeDefined()
    expect(wrapper.getByText("From")).toBeDefined()
    expect(wrapper.getByText("To")).toBeDefined()
    expect(wrapper.getByText("Deduct (hours)")).toBeDefined()
    expect(wrapper.queryAllByTestId("textField")).toHaveLength(2)
    expect(wrapper.getByText("Save")).toBeDefined()
    expect(wrapper.getByText("Cancel")).toBeDefined()

    fireEvent.press(wrapper.getByTestId("buttonCancel"))
    expect(propsOutTime.navigation.navigate).toBeCalledWith("TimeSheetScreen")

    fireEvent.press(wrapper.getByTestId("buttonSave"))
    expect(postFetchMock).toBeCalled()
  })
  it("renders correctly with props mode === Menstrual Time", async () => {
    let propsOutTime = {
      navigation: {
        navigate: jest.fn(),
      } as unknown,
      route: {
        params: {
          type: "Menstrual Time",
          code: null,
          date: new Date().toISOString(),
        },
      },
    } as PropsNaviagtion
    const postFetchMock = postFetch as jest.Mock
    const wrapper = render(
      <EditTimeScreen navigation={propsOutTime.navigation} route={propsOutTime.route} />,
    )
    expect(wrapper.getByText("Date")).toBeDefined()
    expect(wrapper.getByText("From")).toBeDefined()
    expect(wrapper.getByText("To")).toBeDefined()
    expect(wrapper.getByText("Reason")).toBeDefined()
    expect(wrapper.getByTestId("textField")).toBeDefined()
    expect(wrapper.getByText("Save")).toBeDefined()
    expect(wrapper.getByText("Cancel")).toBeDefined()

    fireEvent.press(wrapper.getByTestId("buttonCancel"))
    expect(propsOutTime.navigation.navigate).toBeCalledWith("TimeSheetScreen")

    fireEvent.press(wrapper.getByTestId("buttonSave"))
    expect(postFetchMock).toBeCalled()
  })
})
