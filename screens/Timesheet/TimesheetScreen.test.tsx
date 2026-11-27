import { render, fireEvent, act, renderHook, waitFor } from "@testing-library/react-native"
import { PropsNaviagtion, TimesheetScreen, State, Action, reducer } from "./TimesheetScreen"
import { NavigationContainer } from "@react-navigation/native"
import React, { useState as useStateMock, useReducer } from "react"
import reactNative from "react-native"
import { postFetch } from "../../services/fetch"
import { useStores } from "../../models"
import { formatDateString } from "../../utils/formatDate"
jest.mock("../../components/container/Screen", () => {
  return {
    Screen: ({ children }) => {
      return <>{children}</>
    },
  }
})

jest.mock("@expo/vector-icons", () => ({
  ActivityIndicator: "ActivityIndicator",
  MaterialCommunityIcons: "MaterialCommunityIcons",
}))

jest.mock("../../services/fetch")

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
jest.mock("../../models", () => ({
  useStores: jest.fn(),
}))

describe("TimesheetScreen", () => {
  const props = {
    navigation: {
      navigate: jest.fn(),
    } as unknown,
    route: jest.fn() as unknown,
  } as PropsNaviagtion

  const authenticationStore = {
    authToken: "123321",
  }
  const userStore = {
    getProp: jest.fn().mockReturnValue("1q2w3e"),
  }
  const reloadStore = {
    TimeSheet: false,
    setProp: jest.fn().mockReturnValue(false),
  }
  const initialState = {
    loading: false,
    data: null,
    list: null,
    applications: null,
    members: null,
    index: 0,
    timer: new Date(),
    employee: "1q2w3e",
    employees: [],
    show: false,
    showMembers: false,
  }
  let dataSuccess = [
    {
      EmpCode: "445",
      day: "2023-07-23T00:00:00.000Z",
      dow: 1,
      down: "Sunday",
      downs: "Sun",
      LogInHours: null,
      LogOutHours: null,
      LogInTime: null,
      LogOutTime: null,
      LateTime: "00:00",
      EarlyTime: "00:00",
      ETIApp: null,
      ETOApp: null,
      DOApp: null,
      OTApp: null,
      GOApp: null,
      MLApp: null,
      DATELOG: null,
      WorkingTime: "00:00",
      RequestCount: null,
    },
    {
      EmpCode: "445",
      day: "2023-07-24T00:00:00.000Z",
      dow: 2,
      down: "Monday",
      downs: "Mon",
      LogInHours: null,
      LogOutHours: null,
      LogInTime: null,
      LogOutTime: null,
      LateTime: "00:00",
      EarlyTime: "00:00",
      ETIApp: null,
      ETOApp: null,
      DOApp: null,
      OTApp: null,
      GOApp: null,
      MLApp: null,
      DATELOG: null,
      WorkingTime: "00:00",
      RequestCount: null,
    },
    {
      EmpCode: "445",
      day: "2023-07-25T00:00:00.000Z",
      dow: 3,
      down: "Tuesday",
      downs: "Tue",
      LogInHours: null,
      LogOutHours: null,
      LogInTime: null,
      LogOutTime: null,
      LateTime: "00:00",
      EarlyTime: "00:00",
      ETIApp: null,
      ETOApp: null,
      DOApp: null,
      OTApp: null,
      GOApp: null,
      MLApp: null,
      DATELOG: null,
      WorkingTime: "00:00",
      RequestCount: null,
    },
  ]
  beforeEach(async () => {
    ;(useStores as jest.Mock).mockReturnValue({
      authenticationStore,
      userStore,
      reloadStore,
    })
  })

  afterEach(() => {
    jest.clearAllMocks()
  })

  it("renders correctly with default props in process", async () => {
    const test = render(
      <NavigationContainer>
        <TimesheetScreen navigation={props.navigation} route={props.route} />
      </NavigationContainer>,
    )
    expect(test.getByTestId("iconLoanging")).toBeDefined()
    expect(test.getByTestId("containerIcon")).toBeDefined()
    await waitFor(() => {
      expect(test.getByTestId("iconLoanging")).toBeDefined()
      expect(test.getByTestId("containerIcon")).toBeDefined()
    })
  })

  it("renders correctly with default props after process", async () => {
    const postFetchMock = postFetch as jest.Mock
    postFetchMock.mockResolvedValue({
      success: true,
      error: null,
      data: dataSuccess,
    })
    const test = render(
      <NavigationContainer>
        <TimesheetScreen navigation={props.navigation} route={props.route} />
      </NavigationContainer>,
    )
    await waitFor(() => {
      expect(postFetchMock).toBeCalled()
    })
    expect(test.getByTestId("header-container")).toBeDefined()
    expect(test.getByTestId("headerButton")).toBeDefined()
    expect(test.getByText(formatDateString(new Date(), "dd/mm/yyyy"))).toBeDefined()
    expect(test.getByText(formatDateString(new Date(Date.now() + 1), "dd/mm/yyyy"))).toBeDefined()
    expect(test.getByText(formatDateString(new Date(Date.now() + 2), "dd/mm/yyyy"))).toBeDefined()
  })

  it("Should navigate to Application when button is pressed", async () => {
    const postFetchMock = postFetch as jest.Mock
    postFetchMock.mockResolvedValueOnce({
      success: true,
      error: null,
      data: dataSuccess,
    })
    const test = render(
      <NavigationContainer>
        <TimesheetScreen navigation={props.navigation} route={props.route} />
      </NavigationContainer>,
    )
    await act(async () => {
      expect(postFetchMock).toBeCalled()
    })
    expect(test.getAllByTestId("button")).toHaveLength(24)
    fireEvent.press(test.getAllByTestId("button")[0])
    expect(props.navigation.navigate).toBeCalledWith("TabTimeSheetNavigator", {
      params: { code: null, data: null, date: dataSuccess[0].day, type: "In time" },
      screen: "EditTime",
    })
  })

  // it("renders when fetch faild", async () => {
  //   const postFetchMock = postFetch as jest.Mock
  //   postFetchMock.mockResolvedValue({
  //     success: false,
  //     error: null,
  //     data: [],
  //   })
  //   const test = render(
  //     <NavigationContainer>
  //       <TimesheetScreen navigation={props.navigation} route={props.route} />
  //     </NavigationContainer>,
  //   )

  //   expect(postFetchMock).toBeCalledWith(
  //     "api/admin/getemptimesheet",
  //     {
  //       emp: "1q2w3e",
  //       location: "1q2w3e",
  //       month: ("0" + (new Date().getMonth() + 1)).slice(-2),
  //       year: new Date().getFullYear(),
  //     },
  //     { "X-Access-Token": "123321" },
  //   )
  //   expect(postFetchMock).toBeCalledWith(
  //     "api/application/getsentapplications",
  //     {
  //       emp: "1q2w3e",
  //       location: "1q2w3e",
  //       month: ("0" + (new Date().getMonth() + 1)).slice(-2),
  //       year: new Date().getFullYear(),
  //     },
  //     { "X-Access-Token": "123321" },
  //   )
  //   expect(postFetchMock).toBeCalledWith(
  //     "api/admin/getemptimesheet",
  //     {
  //       emp: "1q2w3e",
  //       location: "1q2w3e",
  //       month: ("0" + (new Date().getMonth() + 1)).slice(-2),
  //       year: new Date().getFullYear(),
  //     },
  //     { "X-Access-Token": "123321" },
  //   )
  //   await act(async () => {})

  //   expect(test.getByText("No data available")).toBeDefined()
  // })
})
