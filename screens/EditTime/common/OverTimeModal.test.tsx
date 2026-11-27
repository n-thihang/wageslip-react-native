import React, { useState as useStateMock } from "react"
import reactNative from "react-native"
import { render, fireEvent, act, waitFor } from "@testing-library/react-native"
import { NavigationProp } from "@react-navigation/native"
import { postFetch } from "../../../services/fetch"
import { useStores } from "../../../models"
import { isValid } from "../../../utils/check"
import { formatDateString } from "../../../utils/formatDate"
import { calculateGoingOutTime, calculateOverTime } from "../../../utils/calculateTime"
import OverTimeModal from "./OverTimeModal"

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

describe("OverTimeModal", () => {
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
      projectList: { projectList: [], setProjectList: jest.fn() },
    })
  })

  afterEach(() => {
    jest.clearAllMocks()
  })

  it("renders correctly with default props", async () => {
    const wrapper = render(
      <OverTimeModal
        navigation={props.navigation}
        onCancel={props.onCancel}
        code={+props.code}
        date={props.date}
      />,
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
  })

  it("handles save button press", async () => {
    const valid = isValid as jest.Mock
    valid.mockResolvedValue(true)
    const postFetchMock = postFetch as jest.Mock
    postFetchMock.mockResolvedValue({
      success: true,
      error: null,
      data: [
        {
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
        {
          Location: 0,
          RequestCode: 912337,
          Title: "Out Time",
          DateRequest: "2023-06-28T09:37:03.887Z",
          DatEffect: "2023-06-29T00:00:00.000Z",
          CurrentState: "5    ",
          Value: "00:00",
          ValueText: "00:00 ~ 00:00",
          Reason: "Headache",
          Project: "",
          Status: "0",
          Name: "Nguyen Van 2040",
          Code: "2040",
          SectionID: "{56a58c4f-9994-4bae-821a-7d6316dbaf4b}",
          CancelReason: "",
          AppType: "",
        },
      ],
    })

    const wrapper = render(
      <OverTimeModal
        navigation={props.navigation}
        onCancel={props.onCancel}
        code={+props.code}
        date={props.date}
      />,
    )

    await waitFor(() =>
      expect(postFetchMock).toHaveBeenCalledWith(
        "api/application/getapprovedbylist",
        { location: 0 },
        { "X-Access-Token": "123321" },
      ),
    )
    expect(postFetchMock).toBeCalledTimes(2)

    fireEvent.press(wrapper.getByTestId("buttonCancel"))
    expect(props.onCancel).toBeCalled()

    fireEvent.press(wrapper.getByTestId("buttonSave"))

    await waitFor(() =>
      expect(postFetchMock).toHaveBeenLastCalledWith(
        "api/application/createapplication",
        {
          param: {
            Approval: null,
            DOCountDays: null,
            DOLeaveType: null,
            DOPartDays: null,
            DateEffect: formatDateString(new Date(), "yyyy-mm-dd"),
            ETLogID: null,
            EmpCode: "1q2w3e",
            FT: `${formatDateString(new Date(), "hh:mm")} ~ ${formatDateString(
              new Date(),
              "hh:mm",
            )}`,
            OTDeduct: null,
            OTFT: null,
            OTProject: null,
            OTType: "1",
            OTValue: null,
            ProcessID: null,
            Reason: null,
            ReplaceApp: 123456,
            Title: "Over Time",
            Value: calculateOverTime(new Date(), new Date(), 0),
            ValueText: calculateOverTime(new Date(),new Date(),0),
          },
        },
        { "X-Access-Token": "123321" },
      ),
    )
  })
})
