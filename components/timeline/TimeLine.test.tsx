import { fireEvent, render, waitFor } from "@testing-library/react-native"
import TimeLine from "./TimeLine"
import { typography } from "../../theme"
import { postFetch } from "../../services/fetch"
import { AntDesign } from "@expo/vector-icons"
import { useStores } from "../../models"
import React, { useState as useStateMock } from "react"
import { ActivityIndicator } from "react-native"
import { statusApplication } from "../../utils/check"

jest.mock("@expo/vector-icons", () => ({
  AntDesign: "AntDesign",
}))
jest.mock("react", () => ({
  ...jest.requireActual("react"),
  useState: jest.fn(),
}))
jest.mock("expo-font")
jest.mock("expo-asset")
jest.mock("../../services/fetch")
jest.mock("../../models", () => ({
  useStores: jest.fn(),
}))

describe("TimeLine", () => {
  let getProp = jest.fn()
  let setState = jest.fn()
  let authToken =
    "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJDb2RlIjoiNDQ1IiwiTmFtZSI6Ik5ndXllbiBWYW4gNDQ1IiwiRW1haWwiOiJ0dC10dXlldG1haUBwYXNvbmF0ZWNoLnZuIiwiRW1wbG95ZWVJRCI6IntlZmYwY2JiYi1hZWRmLTRmMDEtYTcwNy1jOTRkMjE3NWY2N2V9IiwiU2V4IjoiMSIsIkRlcHQiOiJHQSIsIlBvc2l0aW9uIjoiVGVhbSBMZWFkZXIiLCJTZWN0aW9uSUQiOiJ7OWMwMDllOTUtMTIwMy00MzkwLWFiNDctNjJhOGE4YzM2Y2YwfSIsIlBvc2l0aW9uSUQiOiJ7MzdiNGZmNWUtZmMyNC00MjcwLTk5ZDAtNGMzZjEzM2RhZGFhfSIsIkxvY2F0aW9uIjowLCJUaW1lU2hlZXQiOjEsInR5cGUiOiIzIiwiaWF0IjoxNjg5ODE5MjYxLCJleHAiOjE2OTA2ODMyNjF9.uJzkGUQoKsF2ZO6G74h29hXim8G53ko2v3dzMprrx24"
  let propsFailed = {
    onCancel: jest.fn(),
    application: {
      RequestCode: 123123,
      Title: "Edit Time",
      DateRequest: "2023-07-04T08:29:59.970Z",
      DatEffect: "2023-07-03T00:00:00.000Z",
      CurrentState: "5    ",
      Value: "08:00",
      ValueText: "08:00",
      Reason: "Test",
      Project: "",
      AppType: "Check In",
      StatusSH: null,
      Location: 0,
    },
  }
  let props = {
    onCancel: jest.fn(),
    application: {
      RequestCode: 912452,
      Title: "Edit Time",
      DateRequest: "2023-07-04T08:29:59.970Z",
      DatEffect: "2023-07-03T00:00:00.000Z",
      CurrentState: "5    ",
      Value: "08:00",
      ValueText: "08:00",
      Reason: "Test",
      Project: "",
      AppType: "Check In",
      StatusSH: null,
      Location: 0,
    },
  }
  let postFetchResponseFailed = {
    error: null,
    data: [
      {
        RequestCode: 912452,
        Code: "445",
        Name: "Nguyen Van 445",
        Status: "1",
        UpdateDate: null,
        Note: null,
        Prioritize: 1,
        DateRequest: "2023-07-13T11:31:45.103Z",
        CurrentState: "1    ",
      },
      {
        RequestCode: 912452,
        Code: "1188",
        Name: "Nguyen Van 1188",
        Status: "0",
        UpdateDate: null,
        Note: null,
        Prioritize: 2,
        DateRequest: "2023-07-13T11:31:45.103Z",
        CurrentState: "1    ",
      },
    ],
    success: true,
  }
  let postFetchResponse = {
    error: null,
    data: [
      {
        RequestCode: 912452,
        Code: "445",
        Name: "Nguyen Van 445",
        Status: "1",
        UpdateDate: null,
        Note: null,
        Prioritize: 1,
        DateRequest: "2023-07-13T11:31:45.103Z",
        CurrentState: "1    ",
      },
      {
        RequestCode: 912452,
        Code: "1188",
        Name: "Nguyen Van 1188",
        Status: "0",
        UpdateDate: null,
        Note: null,
        Prioritize: 2,
        DateRequest: "2023-07-13T11:31:45.103Z",
        CurrentState: "1    ",
      },
    ],
    success: true,
  }
  const postFetchMock = postFetch as jest.Mock
  beforeEach(() => {
    const authenticationStore = {
      authToken: authToken,
    }
    const userStore = {
      getProp,
    }
    ;(useStores as jest.Mock).mockReturnValue({
      authenticationStore,
      userStore,
    })
    ;(useStateMock as jest.Mock).mockImplementation((init) => [init, setState])
    getProp.mockReturnValue(0)
  })
  afterEach(() => {
    jest.clearAllMocks()
  })

  it("Should sreceen renders correctly with CurrentState: 5", async () => {
    const wrapper = render(<TimeLine onCancel={props.onCancel} application={props.application} />)
    await new Promise((resolve) => setTimeout(resolve, 0))
    expect(wrapper.getByTestId("container")).toBeDefined()
    expect(wrapper.getByTestId("containerHeader")).toBeDefined()
    expect(wrapper.getByTestId("headerApplication")).toBeDefined()
    expect(wrapper.getByTestId("requestCode").props.children).toBe(
      `#${props.application.RequestCode} - ${
        statusApplication(props.application.CurrentState.trim(), "object").text
      }`,
    )
    expect(wrapper.getByTestId("dateRequest")).toBeDefined()
    expect(wrapper.getByTestId("dateRequest").props.children).toBe(props.application.DateRequest)
    expect(wrapper.getByTestId("containerButtonCancel")).toBeDefined()
    expect(wrapper.getByTestId("buttonCancel")).toBeDefined()
    expect(wrapper.getByTestId("iconButton")).toBeDefined()
  })

  it("Should sreceen renders correctly with CurrentState: 4", async () => {
    props = { ...props, application: { ...props.application, CurrentState: "4" } }
    const wrapper = render(<TimeLine onCancel={props.onCancel} application={props.application} />)
    await new Promise((resolve) => setTimeout(resolve, 0))
    expect(wrapper.getByTestId("requestCode").props.children).toBe(
      `#${props.application.RequestCode} - ${
        statusApplication(props.application.CurrentState.trim(), "object").text
      }`,
    )
    expect(wrapper.getByTestId("dateRequest").props.children).toBe(props.application.DateRequest)
  })

  it("Should sreceen renders correctly with CurrentState: 3", async () => {
    props = { ...props, application: { ...props.application, CurrentState: "3" } }
    const wrapper = render(<TimeLine onCancel={props.onCancel} application={props.application} />)
    await new Promise((resolve) => setTimeout(resolve, 0))
    expect(wrapper.getByTestId("requestCode").props.children).toBe(
      `#${props.application.RequestCode} - ${
        statusApplication(props.application.CurrentState.trim(), "object").text
      }`,
    )
    expect(wrapper.getByTestId("dateRequest").props.children).toBe(props.application.DateRequest)
  })

  it("Should sreceen renders correctly with CurrentState: 2", async () => {
    props = { ...props, application: { ...props.application, CurrentState: "2" } }
    const wrapper = render(<TimeLine onCancel={props.onCancel} application={props.application} />)
    await new Promise((resolve) => setTimeout(resolve, 0))
    expect(wrapper.getByTestId("requestCode").props.children).toBe(
      `#${props.application.RequestCode} - ${
        statusApplication(props.application.CurrentState.trim(), "object").text
      }`,
    )
    expect(wrapper.getByTestId("dateRequest").props.children).toBe(props.application.DateRequest)
  })

  it("Should sreceen renders correctly with CurrentState: 1", async () => {
    props = { ...props, application: { ...props.application, CurrentState: "1" } }
    const wrapper = render(<TimeLine onCancel={props.onCancel} application={props.application} />)
    await new Promise((resolve) => setTimeout(resolve, 0))
    expect(wrapper.getByTestId("requestCode").props.children).toBe(
      `#${props.application.RequestCode} - ${
        statusApplication(props.application.CurrentState.trim(), "object").text
      }`,
    )
    expect(wrapper.getByTestId("dateRequest").props.children).toBe(props.application.DateRequest)
  })

  it("Should sreceen renders correctly with CurrentState: 0", async () => {
    props = { ...props, application: { ...props.application, CurrentState: "0" } }
    const wrapper = render(<TimeLine onCancel={props.onCancel} application={props.application} />)
    await new Promise((resolve) => setTimeout(resolve, 0))
    expect(wrapper.getByTestId("requestCode").props.children).toBe(
      `#${props.application.RequestCode} - ${
        statusApplication(props.application.CurrentState.trim(), "object").text
      }`,
    )
    expect(wrapper.getByTestId("dateRequest").props.children).toBe(props.application.DateRequest)
  })

  it("Should sreceen renders correctly with CurrentState: 6", async () => {
    props = { ...props, application: { ...props.application, CurrentState: "6" } }
    const wrapper = render(<TimeLine onCancel={props.onCancel} application={props.application} />)
    await new Promise((resolve) => setTimeout(resolve, 0))
    expect(wrapper.getByTestId("requestCode").props.children).toBe(
      `#${props.application.RequestCode} - ${
        statusApplication(props.application.CurrentState.trim(), "object").text
      }`,
    )
    expect(wrapper.getByTestId("dateRequest").props.children).toBe(props.application.DateRequest)
  })

  it("calls onCancel function when cancel button is pressed", async () => {
    const wrapper = render(<TimeLine onCancel={props.onCancel} application={props.application} />)
    await new Promise((resolve) => setTimeout(resolve, 0))
    fireEvent.press(wrapper.getByTestId("buttonCancel"))
    expect(props.onCancel).toHaveBeenCalled()
  })

  it("Should sreceen renders correctly after fetch data success", async () => {
    postFetchMock.mockResolvedValue(postFetchResponse)
    const wrapper = render(<TimeLine onCancel={props.onCancel} application={props.application} />)
    expect(setState).toHaveBeenCalledWith(true)
    await new Promise((resolve) => setTimeout(resolve, 0))
    expect(postFetchMock).toHaveBeenCalledWith(
      `api/application/getapplicationstatus`,
      {
        code: props.application.RequestCode,
        location: getProp("Location"),
      },
      { "X-Access-Token": authToken },
    )
    expect(setState).toHaveBeenCalledWith(postFetchResponse.data)
    expect(setState).toHaveBeenCalledWith(false)
  })

  it("Should sreceen renders correctly after fetch data failed", async () => {
    postFetchMock.mockResolvedValue(postFetchResponseFailed)
    const wrapper = render(<TimeLine onCancel={props.onCancel} application={props.application} />)
    expect(setState).toHaveBeenCalledWith(true)
    await new Promise((resolve) => setTimeout(resolve, 0))
    expect(postFetchMock).toHaveBeenCalledWith(
      `api/application/getapplicationstatus`,
      {
        code: props.application.RequestCode,
        location: getProp("Location"),
      },
      { "X-Access-Token": authToken },
    )
    expect(setState).toHaveBeenCalledWith(postFetchResponseFailed.data)
    expect(setState).toHaveBeenCalledWith(false)
  })

  it("Should sreceen renders correctly after fetch data failed", async () => {
    postFetchMock.mockResolvedValue({
      error: "Timeout",
      status: "failed",
      success: false,
      exists: false,
    })
    const wrapper = render(<TimeLine onCancel={props.onCancel} application={props.application} />)
    expect(setState).toHaveBeenCalledWith(true)
    await new Promise((resolve) => setTimeout(resolve, 0))
    await waitFor(async () => {
      expect(postFetchMock).toHaveBeenCalledWith(
        `api/application/getapplicationstatus`,
        {
          code: props.application.RequestCode,
          location: getProp("Location"),
        },
        { "X-Access-Token": authToken },
      )
    })
    expect(setState).toHaveBeenCalledWith(false)
  })
})
