import React, { useState as useStateMock } from "react"
import reactNative from "react-native"
import { render, fireEvent, act, waitFor } from "@testing-library/react-native"
import DayOffModal from "./DayOffModal"
import { NavigationProp } from "@react-navigation/native"
import { postFetch } from "../../../services/fetch"
import { useStores } from "../../../models"
import { isValid } from "../../../utils/check"
import { formatDateString } from "../../../utils/formatDate"
jest.mock("../../../services/fetch")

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

jest.mock("../../../utils/check")

describe("DayOffModal", () => {
  reactNative.Platform.OS = "ios"
  const props = {
    date: new Date().toISOString(),
    code: "123456",
    onCancel: jest.fn(),
    navigation: {
      navigate: jest.fn() as any,
    } as NavigationProp<any>,
  }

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
    })
  })

  afterEach(() => {
    jest.clearAllMocks()
  })

  it("renders correctly with default props", async () => {
    const wrapper = render(<DayOffModal onCancel={props.onCancel} navigation={props.navigation} />)
    expect(wrapper.getByText("Date")).toBeDefined()
    expect(wrapper.getByText("Total of time off")).toBeDefined()
    expect(wrapper.getByText("Full day")).toBeDefined()
    expect(wrapper.getByText("Leave Type")).toBeDefined()
    expect(wrapper.getByText("Paid leave")).toBeDefined()
    expect(wrapper.getByText("Reason")).toBeDefined()
    expect(wrapper.getByText("Save")).toBeDefined()
    expect(wrapper.getByText("Cancel")).toBeDefined()
    expect(wrapper.getByTestId("textField")).toBeDefined()
  })

  it("handles save button press", async () => {
    const postFetchMock = postFetch as jest.Mock
    const valid = isValid as jest.Mock
    valid.mockResolvedValue(true)
    postFetchMock.mockResolvedValue({
      success: true,
      exists: true,
      error: false,
      token: "token",
      user: "user",
    })

    const wrapper = render(<DayOffModal onCancel={props.onCancel} navigation={props.navigation} />)

    await waitFor(() =>
      expect(postFetchMock).toHaveBeenCalledWith(
        "api/application/getapprovedbylist",
        { location: 0 },
        { "X-Access-Token": "123321" },
      ),
    )
    expect(postFetchMock).toBeCalledTimes(1)

    fireEvent.press(wrapper.getByTestId("buttonCancel"))
    expect(props.onCancel).toBeCalled()

    fireEvent.press(wrapper.getByTestId("buttonSave"))

    await waitFor(() =>
      expect(postFetchMock).toHaveBeenLastCalledWith(
        "api/application/createapplication",
        {
          param: {
            Approval: null,
            DOCountDays: 1,
            DOLeaveType: 1,
            DOPartDays: 3,
            DateEffect: formatDateString(new Date(),"yyyy-mm-dd"),
            ETLogID: null,
            EmpCode: "1q2w3e",
            FT: null,
            OTDeduct: null,
            OTFT: null,
            OTProject: null,
            OTType: null,
            OTValue: null,
            ProcessID: null,
            Reason: null,
            ReplaceApp: null,
            Title: "Absent",
            Value: formatDateString(new Date(),"yyyy-mm-dd"),
            ValueText: formatDateString(new Date(),"yyyy-mm-dd"),
          },
        },
        { "X-Access-Token": "123321" },
      ),
    )
  })
})
