import { act, fireEvent, render } from "@testing-library/react-native"
import ApplicationScreen, { PropsNaviagtion } from "./ApplicationScreen"
import { useStores } from "../../models"
import { postFetch } from "../../services/fetch"
jest.mock("expo-font")
jest.mock("expo-asset")
jest.mock("../../models", () => ({
  useStores: jest.fn(),
}))
jest.mock("../../services/fetch")
describe("ApplicationScreen", () => {
  const propsHaveData = {
    navigation: {
      navigate: jest.fn(),
    } as unknown,
    route: {
      params: {
        data: [
          {
            RequestCode: 912502,
            Title: "Edit Time",
            DateRequest: "2023-07-21T09:43:53.263Z",
            DatEffect: "2023-07-19T00:00:00.000Z",
            CurrentState: "1    ",
            Value: "08:00",
            ValueText: "08:00",
            Reason: "CI",
            Project: "",
            AppType: "Check In",
            StatusSH: "1",
            Location: 0,
          },
          {
            RequestCode: 912503,
            Title: "Edit Time",
            DateRequest: "2023-07-21T09:49:48.297Z",
            DatEffect: "2023-07-19T00:00:00.000Z",
            CurrentState: "1    ",
            Value: "17:00",
            ValueText: "17:00",
            Reason: "Co",
            Project: "",
            AppType: "Check Out",
            StatusSH: "1",
            Location: 0,
          },
        ],
        date: "2023-07-19T00:00:00.000Z",
        type: "In Time",
      },
    } as unknown,
  } as PropsNaviagtion

  const propsNoData = {
    navigation: {
      navigate: jest.fn(),
    } as unknown,
    route: {
      params: {
        data: [],
        date: "2023-07-19T00:00:00.000Z",
        type: "In Time",
      },
    } as unknown,
  } as PropsNaviagtion

  beforeEach(() => {
    const authenticationStore = {
      authToken: "123321",
    }
    const userStore = {
      getProp: jest.fn(),
    }
    ;(useStores as jest.Mock).mockReturnValue({
      authenticationStore,
      userStore,
    })
  })

  afterEach(() => {
    jest.clearAllMocks()
  })

  it("renders correctly with no data", () => {
    const wrapper = render(
      <ApplicationScreen navigation={propsNoData.navigation} route={propsNoData.route} />,
    )
    expect(wrapper.getByTestId("containerNoData")).toBeDefined()
    expect(wrapper.getByTestId("textNoData")).toBeDefined()
    expect(wrapper.getByText("No data available")).toBeDefined()
  })

  it("renders correctly with data", () => {
    const wrapper = render(
      <ApplicationScreen navigation={propsHaveData.navigation} route={propsHaveData.route} />,
    )
    expect(wrapper.getAllByTestId("container")).toBeDefined()
    expect(wrapper.getByTestId("flatList")).toBeDefined()
    expect(wrapper.getByTestId("modalTimeLine")).toBeDefined()
    expect(wrapper.getByTestId("modalReason")).toBeDefined()
    expect(wrapper.getByText("912502")).toBeDefined()
    expect(wrapper.getByText("912503")).toBeDefined()
    expect(wrapper.getAllByTestId("button")).toHaveLength(4)
    //expect(wrapper.getByTestId("button123")).toHaveLength(4)
    fireEvent.press(wrapper.getAllByTestId("button")[0])
    expect(propsHaveData.navigation.navigate).toBeCalledWith("EditTime", {
      code: propsHaveData.route.params.data[0].RequestCode,
      date: propsHaveData.route.params.date,
      type: propsHaveData.route.params.type,
    })
    fireEvent.press(wrapper.getAllByTestId("button")[1])
    expect(wrapper.getByText("CANCEL REASON")).toBeDefined()
  })

  it("calls cancelRequestApp when the 'Replace' button is pressed", () => {
    const wrapper = render(
      <ApplicationScreen navigation={propsHaveData.navigation} route={propsHaveData.route} />,
    )
    fireEvent.press(wrapper.getAllByTestId("button")[0])
    expect(propsHaveData.navigation.navigate).toBeCalledWith("EditTime", {
      code: propsHaveData.route.params.data[0].RequestCode,
      date: propsHaveData.route.params.date,
      type: propsHaveData.route.params.type,
    })
    fireEvent.press(wrapper.getAllByTestId("button")[1])
    expect(wrapper.getByText("CANCEL REASON")).toBeDefined()
  })

  it("calls cancelRequestApp when the 'Cancel' button is pressed", () => {
    const wrapper = render(
      <ApplicationScreen navigation={propsHaveData.navigation} route={propsHaveData.route} />,
    )
    fireEvent.press(wrapper.getAllByTestId("button")[1])
    expect(wrapper.getByText("CANCEL REASON")).toBeDefined()
  })

  it("calls cancelRequestApp when the 'Status Icon' button is pressed", async () => {
    const postFetchMock = postFetch as jest.Mock
    postFetchMock.mockResolvedValue({
      error: null,
      data: [
        {
          RequestCode: 912502,
          Code: "445",
          Name: "Nguyen Van 445",
          Status: "1",
          UpdateDate: null,
          Note: null,
          Prioritize: 1,
          DateRequest: "2023-07-21T09:43:53.263Z",
          CurrentState: "1    ",
        },
        {
          RequestCode: 912502,
          Code: "1188",
          Name: "Nguyen Van 1188",
          Status: "0",
          UpdateDate: null,
          Note: null,
          Prioritize: 2,
          DateRequest: "2023-07-21T09:43:53.263Z",
          CurrentState: "1    ",
        },
      ],
      success: true,
    })
    const wrapper = render(
      <ApplicationScreen navigation={propsHaveData.navigation} route={propsHaveData.route} />,
    )

    act(async () => {
      /* fire events that update state */
      fireEvent.press(wrapper.getAllByTestId("buttonIcon")[0])
    })

    await new Promise((resolve) => setTimeout(resolve, 0))
    expect(wrapper.getByText("#912502 - Proccessing")).toBeDefined()
  })
})
