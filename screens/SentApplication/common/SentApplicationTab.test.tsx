import { render, fireEvent, act, renderHook, waitFor } from "@testing-library/react-native"
import { useStores } from "../../../models"
import SentApplicationTab from "./SentApplicationTab"
import { postFetch } from "../../../services/fetch"

jest.mock("expo-font")
jest.mock("expo-asset")
jest.mock("../../../components/container/Screen", () => {
  return {
    Screen: ({ children }) => {
      return <>{children}</>
    },
  }
})
jest.mock("../../../models", () => ({
  useStores: jest.fn(),
}))
jest.mock("../../../services/fetch")
describe("SentApplicationTab", () => {
  const onNavigate = jest.fn()
  let timer = new Date()
  ;(useStores as jest.Mock).mockReturnValue({
    authenticationStore: { authToken: "authToken" },
    userStore: { getProp: jest.fn().mockReturnValue("Code") },
    timerStore: { timer: timer },
  })
  afterEach(() => {
    jest.clearAllMocks()
  })

  it("renders correctly with default props", async () => {
    const wrapper = render(<SentApplicationTab mode="EditTime" onNavigate={onNavigate} />)
    expect(wrapper.getByTestId("containerFlatList")).toBeDefined()
    expect(wrapper.getByTestId("containerIndicator")).toBeDefined()
    expect(wrapper.getByTestId("iconIndicator")).toBeDefined()
    expect(wrapper.getByTestId("modalReason")).toBeDefined()
    await waitFor(() => {
      expect(wrapper.getByText("No data available")).toBeDefined()
    })
  })

  it("renders correctly when ftech data", async () => {
    const postFetchMock = postFetch as jest.Mock
    postFetchMock.mockResolvedValue({
      error: null,
      success: true,
      data: [
        {
          RequestCode: 912351,
          Title: "Edit Time",
          DateRequest: "2023-07-04T08:39:40.207Z",
          DatEffect: "2023-07-04T00:00:00.000Z",
          CurrentState: "1    ",
          Value: "08:00",
          ValueText: "08:00",
          Reason: "Test",
          Project: "",
          AppType: "Check In",
          StatusSH: null,
          Location: 0,
        },
        {
          RequestCode: 912352,
          Title: "Edit Time",
          DateRequest: "2023-07-04T08:42:05.233Z",
          DatEffect: "2023-07-03T00:00:00.000Z",
          CurrentState: "1    ",
          Value: "17:00",
          ValueText: "17:00",
          Reason: "Test",
          Project: "",
          AppType: "Check Out",
          StatusSH: null,
          Location: 0,
        },
      ],
    })
    const wrapper = render(<SentApplicationTab mode="EditTime" onNavigate={onNavigate} />)
    await waitFor(async () => {
      expect(postFetchMock).toHaveBeenCalledWith(
        "api/application/getsentapplications",
        {
          location: "Code",
          emp: "Code",
          month: ("0" + (timer.getMonth() + 1)).slice(-2),
          year: timer.getFullYear(),
        },
        { "X-Access-Token": "authToken" },
      )
      expect(wrapper.getByText("912351")).toBeDefined()
      expect(wrapper.getByText("912352")).toBeDefined()
    })
  })

  it("Should navigate to Application when Replace button is pressed", async () => {
    const postFetchMock = postFetch as jest.Mock
    postFetchMock.mockResolvedValue({
      error: null,
      success: true,
      data: [
        {
          RequestCode: 912351,
          Title: "Edit Time",
          DateRequest: "2023-07-04T08:39:40.207Z",
          DatEffect: "2023-07-04T00:00:00.000Z",
          CurrentState: "1    ",
          Value: "08:00",
          ValueText: "08:00",
          Reason: "Test",
          Project: "",
          AppType: "Check In",
          StatusSH: null,
          Location: 0,
        },
      ],
    })
    const wrapper = render(<SentApplicationTab mode="EditTime" onNavigate={onNavigate} />)
    await waitFor(async () => {
      expect(postFetchMock).toHaveBeenCalledWith(
        "api/application/getsentapplications",
        {
          location: "Code",
          emp: "Code",
          month: ("0" + (timer.getMonth() + 1)).slice(-2),
          year: timer.getFullYear(),
        },
        { "X-Access-Token": "authToken" },
      )
    })
    fireEvent.press(wrapper.getAllByTestId("textButton")[0])
    expect(onNavigate).toBeCalled()
  })

  it("Should navigate to Application when Cancel button is pressed", async () => {
    const postFetchMock = postFetch as jest.Mock
    postFetchMock.mockResolvedValue({
      error: null,
      success: true,
      data: [
        {
          RequestCode: 912351,
          Title: "Edit Time",
          DateRequest: "2023-07-04T08:39:40.207Z",
          DatEffect: "2023-07-04T00:00:00.000Z",
          CurrentState: "1    ",
          Value: "08:00",
          ValueText: "08:00",
          Reason: "Test",
          Project: "",
          AppType: "Check In",
          StatusSH: null,
          Location: 0,
        },
      ],
    })
    const wrapper = render(<SentApplicationTab mode="EditTime" onNavigate={onNavigate} />)
    await waitFor(async () => {
      expect(postFetchMock).toHaveBeenCalledWith(
        "api/application/getsentapplications",
        {
          location: "Code",
          emp: "Code",
          month: ("0" + (timer.getMonth() + 1)).slice(-2),
          year: timer.getFullYear(),
        },
        { "X-Access-Token": "authToken" },
      )
    })
    fireEvent.press(wrapper.getAllByTestId("textButton")[1])
    expect(wrapper.getByText(" CANCEL REASON")).toBeDefined()
  })

  it("Should navigate to Application when Status button is pressed", async () => {
    const postFetchMock = postFetch as jest.Mock
    postFetchMock.mockResolvedValue({
      error: null,
      success: true,
      data: [
        {
          RequestCode: 912351,
          Title: "Edit Time",
          DateRequest: "2023-07-04T08:39:40.207Z",
          DatEffect: "2023-07-04T00:00:00.000Z",
          CurrentState: "1    ",
          Value: "08:00",
          ValueText: "08:00",
          Reason: "Test",
          Project: "",
          AppType: "Check In",
          StatusSH: null,
          Location: 0,
        },
      ],
    })
    const wrapper = render(<SentApplicationTab mode="EditTime" onNavigate={onNavigate} />)
    await waitFor(async () => {
      expect(postFetchMock).toHaveBeenCalledWith(
        "api/application/getsentapplications",
        {
          location: "Code",
          emp: "Code",
          month: ("0" + (timer.getMonth() + 1)).slice(-2),
          year: timer.getFullYear(),
        },
        { "X-Access-Token": "authToken" },
      )
    })

    act(async () => {
      fireEvent.press(wrapper.getByTestId("buttonIcon"))
    })
    
    expect(wrapper.getByText("#912351 - Proccessing")).toBeDefined()
  })
})
