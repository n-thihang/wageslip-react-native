import { View, Text, FlatList, ActivityIndicator, Modal, ViewStyle, TextStyle } from "react-native"
import React, { useEffect, useState } from "react"
import { useStores } from "../../../models"
import { ApplicationType } from "../../../types"
import { FetchProblem, postFetch } from "../../../services/fetch"
import ApplicationBox from "../../../components/common/ApplicationBox"
import { typography } from "../../../theme"
import TimeLine from "../../../components/timeline/TimeLine"
import { observer } from "mobx-react-lite"
import { Screen } from "../../../components/container/Screen"
import { ScrollView, TouchableOpacity } from "react-native-gesture-handler"
import { AntDesign } from "@expo/vector-icons"
import { TextField } from "../../../components/input/TextField"
import ReasonModal from "../../../components/common/ReasonModal"
import { ApprovalFlowApplicationType } from "../../../types/ApprovalFlow.type"
import { useIsFocused } from "@react-navigation/native"
type Props = {
  mode: "EditTime" | "DayOff" | "OverTime" | "GoingOut" | "MenstrualTime"
  onNavigate?: (code: number, title: string, appType: string, timer: Date) => void
  type?: "User" | "Approval" | "Application"
  rest?: any
  date?: Date
  empCode?: string
}
// useReduce
interface State {
  isLoading: boolean
  dataApplication: (ApplicationType[] & ApprovalFlowApplicationType[]) | null
  applications: ApplicationType[] | ApprovalFlowApplicationType[]
  isModalVisible: boolean
  selectedApplication: ApplicationType | undefined
  reason: string
  isReasonModalVisible: boolean
  requestCode: number | undefined
  reload: boolean
}
type Action =
  | { type: "SET_LOADING"; payload: boolean }
  | {
      type: "SET_DATA_APPLICATION"
      payload: (ApplicationType[] & ApprovalFlowApplicationType[]) | null
    }
  | { type: "SET_APPLICATIONS"; payload: ApplicationType[] | ApprovalFlowApplicationType[] }
  | { type: "SET_MODAL_VISIBLE"; payload: boolean }
  | { type: "SET_SELECTED_APPLICATION"; payload: ApplicationType | undefined }
  | { type: "SET_REASON"; payload: string }
  | { type: "SET_REASON_MODAL_VISIBLE"; payload: boolean }
  | { type: "SET_REQUEST_CODE"; payload: number }
  | { type: "SET_RELOAD"; payload: boolean }

const initialState: State = {
  isLoading: false,
  dataApplication: null,
  applications: [],
  isModalVisible: false,
  selectedApplication: undefined,
  reason: "",
  isReasonModalVisible: false,
  requestCode: undefined,
  reload: false,
}
const reducer = (state: State, action: Action): State => {
  switch (action.type) {
    case "SET_LOADING":
      return { ...state, isLoading: action.payload }
    case "SET_DATA_APPLICATION":
      return { ...state, dataApplication: action.payload }
    case "SET_APPLICATIONS":
      return { ...state, applications: action.payload }
    case "SET_MODAL_VISIBLE":
      return { ...state, isModalVisible: action.payload }
    case "SET_SELECTED_APPLICATION":
      return { ...state, selectedApplication: action.payload }
    case "SET_REASON":
      return { ...state, reason: action.payload }
    case "SET_REASON_MODAL_VISIBLE":
      return { ...state, isReasonModalVisible: action.payload }
    case "SET_REQUEST_CODE":
      return { ...state, requestCode: action.payload }
    case "SET_RELOAD":
      return { ...state, reload: action.payload }
    default:
      return state
  }
}
const SentApplicationTab: React.FC<Props> = ({
  mode,
  onNavigate,
  type = "User",
  date,
  empCode,
}) => {

  const {
    authenticationStore: { authToken },
    userStore: { getProp },
    timerStore: { timer },
    reloadStore: { setReload, SendApplication },
  } = useStores()
  const [state, dispatch] = React.useReducer(reducer, initialState)
  const [visibleData, setVisibleData] = useState<any[]>([])
  const {
    approvalFlowStore: { approvalFlowList, setApprovalFlowList, updateApprovalFlowList },
  } = useStores()

  const {
    applicationStore: { applicationList, setApplications, updateApplications },
  } = useStores()

  const {
    isLoading,
    dataApplication,
    applications,
    isModalVisible,
    selectedApplication,
    reason,
    isReasonModalVisible,
    requestCode,
    reload,
  } = state

  const getSentApplication = async () => {

    dispatch({ type: "SET_LOADING", payload: true })
    try {
      const response:
        | { error: string | null; data: ApplicationType[]; success: boolean }
        | FetchProblem = await postFetch(
        `api/application/getsentapplications`,
        {
          month: ("0" + (timer.getMonth() + 1)).slice(-2),
          year: timer.getFullYear(),
          emp: type === "Application" ? empCode : getProp("Code"),
          location: getProp("Location"),
        },
        { "X-Access-Token": authToken },
      )
      if (!response.error && response.success) {
        setApplications(response.data)
        dispatch({
          type: "SET_DATA_APPLICATION",
          payload: JSON.parse(JSON.stringify(response.data)),
        })
      } else {
        dispatch({ type: "SET_DATA_APPLICATION", payload: [] })
        dispatch({ type: "SET_APPLICATIONS", payload: [] })
      }
    } catch (e) {
      console.log(`136-SentApplicationTab`, e)
    }
  }

  const filterApplication = (title: string) => {
    if (!dataApplication || dataApplication.length === 0) return []
    if (date) {
      return dataApplication.filter((e) => {
        return (
          e.Title === title &&
          new Date(date).getMonth() === new Date(e.DatEffect).getMonth() &&
          e.Status === "1"
        )
      })
    } else {
      return dataApplication.filter((e: ApplicationType | ApprovalFlowApplicationType) => {
        let timeSelected = new Date(timer)
        let timeApplication = new Date(e.DatEffect)
        return (
          e.Title === title &&
          timeSelected.getMonth() === timeApplication.getMonth() &&
          timeSelected.getDate() === timeApplication.getDate() &&
          timeSelected.getFullYear() === timeApplication.getFullYear()
        )
      })
    }
  }
  React.useEffect(() => {
    if (type === "Approval") {
      if (
        dataApplication &&
        dataApplication.length > 0 &&
        timer.getMonth() === new Date(dataApplication[0].DatEffect).getMonth() &&
        timer.getDay() === new Date(dataApplication[0].DatEffect).getDay() &&
        timer.getFullYear() === new Date(dataApplication[0].DatEffect).getFullYear()
      ) {
      } else {
        dispatch({
          type: "SET_DATA_APPLICATION",
          payload: JSON.parse(JSON.stringify(approvalFlowList)),
        })
      }
    }
  }, [approvalFlowList])
  React.useEffect(() => {
    if (type === "Approval") {
    } else if (type === "User") {
      if (
        applicationList &&
        applicationList.length > 0 &&
        timer.getMonth() === new Date(applicationList[0].DatEffect).getMonth() &&
        timer.getFullYear() === new Date(applicationList[0].DatEffect).getFullYear()
      ) {
        if (
          dataApplication &&
          dataApplication.length > 0 &&
          timer.getFullYear() === new Date(dataApplication[0].DatEffect).getFullYear() &&
          timer.getMonth() === new Date(dataApplication[0].DatEffect).getMonth() &&
          timer.getDay() === new Date(dataApplication[0].DatEffect).getDay()
        ) {
        } else {
          dispatch({
            type: "SET_DATA_APPLICATION",
            payload: JSON.parse(JSON.stringify(applicationList)),
          })
        }
      } else {
        getSentApplication().finally(() => {
          dispatch({ type: "SET_LOADING", payload: false })
        })
      }
    }
  }, [applicationList, timer, SendApplication])

  React.useEffect(() => {
    if (type === "Application") {
      dispatch({
        type: "SET_DATA_APPLICATION",
        payload: JSON.parse(JSON.stringify(applicationList)),
      })
    }
  }, [applicationList])

  React.useEffect(() => {
    if (dataApplication && dataApplication.length > 0) {
      switch (mode) {
        case "EditTime":
          dispatch({ type: "SET_APPLICATIONS", payload: filterApplication("Edit Time") })
          break
        case "DayOff":
          dispatch({ type: "SET_APPLICATIONS", payload: filterApplication("Absent") })
          break
        case "OverTime":
          dispatch({ type: "SET_APPLICATIONS", payload: filterApplication("Over Time") })
          break
        case "GoingOut":
          dispatch({ type: "SET_APPLICATIONS", payload: filterApplication("Out Time") })
          break
        case "MenstrualTime":
          dispatch({ type: "SET_APPLICATIONS", payload: filterApplication("Menstrual Time") })
          break
      }
    }
  }, [mode, dataApplication])

  React.useEffect(() => {
    if (applications && applications.length > 0) {
      setVisibleData(applications)
    }
  }, [applications])

  const replaceApplication = React.useCallback(
    (code: number, title: string, appType: string, date: string) => {
      onNavigate(code, title, appType, new Date(date))
    },
    [applications],
  )

  const cancelApplication = React.useCallback(
    async (code: number) => {
      dispatch({ type: "SET_REQUEST_CODE", payload: code })
      dispatch({ type: "SET_REASON_MODAL_VISIBLE", payload: true })
    },
    [applications],
  )

  const sendCancelAppication = async () => {
    try {
      const response: { error: string | null; data: any; success: boolean } | FetchProblem =
        await postFetch(
          `api/application/cancelapplication`,
          {
            code: requestCode,
            reason: reason,
          },
          { "X-Access-Token": authToken },
        )
      if (!response.error && response.success) {
        try {
          const index = applicationList.findIndex((item) => item.RequestCode === requestCode)
          if (index !== -1) {
            try {
              let newApplicationList = JSON.parse(JSON.stringify(applicationList))
              newApplicationList[index].CurrentState = "5"
              dispatch({ type: "SET_DATA_APPLICATION", payload: newApplicationList })
              updateApplications(index, newApplicationList[index])
            } catch (error) {
              console.error(error)
            }
          }
        } catch (error) {
          console.error(error)
        }
        dispatch({ type: "SET_REASON_MODAL_VISIBLE", payload: false })
      }
    } catch (error) {}
  }
  const sendCancelApprovalAppication = async () => {
    try {
      const response: { error: string | null; data: any; success: boolean } | FetchProblem =
        await postFetch(
          `api/application/updateapplicationstatus`,
          {
            appno: requestCode,
            location: getProp("Location"),
            status: 3,
            note: reason,
          },
          { "X-Access-Token": authToken },
        )
      if (!response.error && response.success) {
        try {
          const index = approvalFlowList.findIndex((item) => item.RequestCode === requestCode)
          if (index !== -1) {
            try {
              let newApprovalFlowList = JSON.parse(JSON.stringify(approvalFlowList))
              newApprovalFlowList[index].Status = "3"
              newApprovalFlowList[index].CurrentState = "3"
              dispatch({ type: "SET_DATA_APPLICATION", payload: newApprovalFlowList })
              updateApprovalFlowList(index, newApprovalFlowList[index])
            } catch (error) {
              console.error(error)
            }
          }
        } catch (error) {
          console.error(error)
        }

        //dispatch({ type: "SET_RELOAD", payload: true })
      }
      dispatch({ type: "SET_REASON_MODAL_VISIBLE", payload: false })
    } catch (error) {}
  }
  const statusApplication = (code: number) => {
    if (!dataApplication) return
    let resultFind = dataApplication.find((e) => e.RequestCode === code)
    if (!resultFind) return
    dispatch({ type: "SET_SELECTED_APPLICATION", payload: resultFind })
    dispatch({ type: "SET_MODAL_VISIBLE", payload: true })
  }
  const _renderItem = React.useCallback(
    ({ item }) => {
      return (
        <ApplicationBox
          item={item}
          cancelRequestApp={(code) => cancelApplication(code)}
          displayStatus={(code) => statusApplication(code)}
          replaceRequestApp={(code) => {
            replaceApplication(code, item.Title, item.AppType, item.DatEffect)
          }}
          type={type ?? "User"}
          containerStyle={{marginHorizontal:10}}
        />
      )
    },
    [visibleData],
  )

  const visibleNum = 3
  const loadMoreData = () => {
    if (applications.length === visibleData.length) return
    const nextVisibleData =
      applications.slice(visibleData.length, visibleData.length + visibleNum) ?? []
    setVisibleData([...visibleData, ...nextVisibleData])
  }
  return (
    <Screen
      preset="fixed"
      contentContainerStyle={$screenContentContainer}
      // safeAreaEdges={type != "Approval" ? ["bottom"] : []}
    >
      <View style={$card} testID="container">
        <View style={$cardBody} testID="containerFlatList">
          {applications && applications.length > 0 && !isLoading && (
            <FlatList
              // contentContainerStyle={{paddingHorizontal:10}}
              testID="flatList"
              data={visibleData}
              keyExtractor={(item) => item.RequestCode.toString()}
              initialNumToRender={visibleNum}
              onEndReached={() => {
                loadMoreData()
              }}
              onEndReachedThreshold={0.5}
              renderItem={_renderItem}
              style={{columnGap:10,}}
            />
          )}
          {(!applications || applications.length === 0) && !isLoading && (
            <View style={$containerAlarm} testID="containerAlarm">
              <Text style={$textAlarm} testID="textAlarm">
                No data available
              </Text>
            </View>
          )}
          {isLoading && (
            <View style={$containerAlarm} testID="containerIndicator">
              <ActivityIndicator size="small" color="#EE4235" testID="iconIndicator" />
            </View>
          )}
        </View>
        {/*  */}
        <Modal
          animationType="slide"
          transparent={true}
          visible={isModalVisible}
          onRequestClose={() => {
            dispatch({ type: "SET_MODAL_VISIBLE", payload: false })
          }}
          style={{ flex: 1 }}
        >
          {selectedApplication && (
            <View style={$centeredView}>
              <TimeLine
                application={selectedApplication}
                onCancel={() => {
                  dispatch({ type: "SET_MODAL_VISIBLE", payload: false })
                }}
              />
            </View>
          )}
        </Modal>
        {/*  */}
        <ReasonModal
          onCancel={() => {
            dispatch({ type: "SET_REASON_MODAL_VISIBLE", payload: false })
          }}
          onChangeText={(text) => {
            dispatch({ type: "SET_REASON", payload: text })
          }}
          onSend={() => {
            if (type === "User") {
              sendCancelAppication()
            } else {
              sendCancelApprovalAppication()
            }
          }}
          visible={isReasonModalVisible}
        />
      </View>
    </Screen>
  )
}

export default React.memo(observer(SentApplicationTab))

const $screenContentContainer: ViewStyle = {
  flex: 1,
  width: "100%",
  backgroundColor:"#F3F4F6"
}
const $containerAlarm: ViewStyle = { flex: 1, justifyContent: "center", alignItems: "center" }
const $textAlarm: TextStyle = {
  color: "#EE4235",
  fontFamily: typography.fonts.inter.normal,
  fontSize: 16,
  fontStyle: "normal",
  fontWeight: "500",
}
const $card: ViewStyle = {
  flex: 1,
  backgroundColor: "#FFF",
}
const $cardBody: ViewStyle = {
  flex: 1,
  // marginHorizontal: 10,
  backgroundColor:"#F3F4F6",
}
const $cardFooter: ViewStyle = {
  flex: 1,
  maxHeight: 56,
}
const $centeredView: ViewStyle = {
  flex: 1,
  marginTop: 22,
  justifyContent: "center",
  alignItems: "center",
  backgroundColor: "rgba(0, 0, 0, 0.3)",
}
