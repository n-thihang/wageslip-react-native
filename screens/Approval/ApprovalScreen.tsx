import {
  View,
  ActivityIndicator,
  Text,
  ViewStyle,
  Platform,
  TextStyle,
  TouchableOpacity,
  Modal,
  FlatList,
} from "react-native"
import React from "react"
import { NavigationProp, ParamListBase, RouteProp } from "@react-navigation/native"
import { Screen } from "../../components/container/Screen"
import { Button } from "../../components/button/Button"
import { formatDateString } from "../../utils/formatDate"
import { typography } from "../../theme"
import {
  ApplicationStatusType,
  ApplicationType,
  ApprovalApplicationType,
  MemberType,
} from "../../types"
import { useStores } from "../../models"
import MemberPicker from "../../components/picker/MemberPicker"
import Collection from "../Application/common/Collection"
import { FetchProblem, postFetch } from "../../services/fetch"
import TimeLine from "../../components/timeline/TimeLine"
import ApplicationBox from "../../components/common/ApplicationBox"
import DateTimePickerModal from "react-native-modal-datetime-picker";

type ParamList = {
  Approval: {} | undefined
}
interface PropsNaviagtion {
  navigation: NavigationProp<ParamListBase>
  route: RouteProp<ParamList, "Approval">
}
interface Props extends PropsNaviagtion {
  type?: string
}

const ApprovalScreen: React.FC<Props> = ({}) => {
  const {
    authenticationStore: { authToken },
    userStore: { getProp, Position },
  } = useStores()
  const [isLoading, setIsLoading] = React.useState(false)
  const [timer, setTimer] = React.useState<Date>(new Date())
  const [show, setShow] = React.useState<boolean>(false)

  const [data, setData] = React.useState<ApprovalApplicationType[]>(null)
  const [approvalApplication, setApprovalApplication] = React.useState<
    ApprovalApplicationType[] | null
  >(null)

  const [mode, setMode] = React.useState<
    "EditTime" | "DayOff" | "OverTime" | "GoingOut" | "MenstrualTime"
  >("EditTime")
  const [visibleModal, setVisibleModal] = React.useState<boolean>(false)
  const [application, setApplication] = React.useState<ApprovalApplicationType>()

  const getApprovalApplication = async () => {
    setIsLoading(true)
    try {
      const response:
        | { error: string | null; data: ApprovalApplicationType[]; success: boolean }
        | FetchProblem = await postFetch(
        `api/application/getapprovalapplicationlist`,
        {
          month: ("0" + (timer.getMonth() + 1)).slice(-2),
          year: timer.getFullYear(),
          type: 0,
          location: getProp("Location"),
        },
        { "X-Access-Token": authToken },
      )
      if (!response.error && response.success) {
        setApprovalApplication(response.data)
      } else {
        setApprovalApplication([])
        setData([])
      }
    } catch (e) {
    } finally {
      setIsLoading(false)
    }
  }

  React.useEffect(() => {
    if (
      approvalApplication &&
      approvalApplication.length > 0 &&
      timer.getMonth() === new Date(approvalApplication[0].DatEffect).getMonth()
    ) {
    } else {
      getApprovalApplication()
    }
  }, [timer])

  const filterApprovalApplication = (title) => {
    return approvalApplication.filter((e) => {
      return e.Title === title && new Date(timer).getMonth() === new Date(e.DatEffect).getMonth()
    })
  }
  React.useEffect(() => {
    if (approvalApplication && approvalApplication.length > 0) {
      switch (mode) {
        case "EditTime":
          setData(filterApprovalApplication("Edit Time"))
          break
        case "DayOff":
          setData(filterApprovalApplication("Absent"))
          break
        case "OverTime":
          setData(filterApprovalApplication("Over Time"))
          break
        case "GoingOut":
          setData(filterApprovalApplication("Out Time"))
          break
        case "MenstrualTime":
          setData(filterApprovalApplication("Menstrual Time"))
          break
      }
    }
  }, [mode, approvalApplication])

  const changeToEditTime = (code: number) => {}
  const cancelApplication = async (code: number) => {}
  const statusApplication = (code: number) => {
    if (!approvalApplication) return
    let resultFind = approvalApplication.find((e) => e.RequestCode === code)
    if (!resultFind) return
    setApplication(resultFind)
    setVisibleModal(true)
  }

  return (
    <Screen
      preset="auto"
      contentContainerStyle={$screenContentContainer}
      safeAreaEdges={["bottom"]}
    >
      <View testID="header-container" style={$containerHeader}>
        <Button
          text={formatDateString(timer, "dd/mm/yyyy")}
          style={[$textInput, $textPlaceholder]}
          textStyle={{
            color: "#564E4A",
            fontSize: 16,
            fontFamily: typography.fonts.inter.normal,
          }}
          onPress={() => {
            setShow(true)
          }}
        ></Button>
        <DateTimePickerModal
            testID="DatePicker"
            isVisible={show}
            date={timer}
            mode="date"
            onConfirm={(value) => {
              setTimer(value)
              setShow(false)
            }}
            onCancel={() => {
              setShow(false)
            }}
          />
      </View>
      <View style={$card}>
        <View style={$cardHeader}>
          <TouchableOpacity
            style={mode === "EditTime" ? $buttonHeaderActive : $buttonHeaderNegative}
            onPress={() => {
              setMode("EditTime")
            }}
          >
            <Text style={mode === "EditTime" ? $textButtonActive : $textButtonNegative}>
              Edit time
            </Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={mode === "DayOff" ? $buttonHeaderActive : $buttonHeaderNegative}
            onPress={() => {
              setMode("DayOff")
            }}
          >
            <Text style={mode === "DayOff" ? $textButtonActive : $textButtonNegative}>Day off</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={mode === "OverTime" ? $buttonHeaderActive : $buttonHeaderNegative}
            onPress={() => {
              setMode("OverTime")
            }}
          >
            <Text style={mode === "OverTime" ? $textButtonActive : $textButtonNegative}>
              Overtime
            </Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={mode === "GoingOut" ? $buttonHeaderActive : $buttonHeaderNegative}
            onPress={() => {
              setMode("GoingOut")
            }}
          >
            <Text style={mode === "GoingOut" ? $textButtonActive : $textButtonNegative}>
              Going out
            </Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={mode === "MenstrualTime" ? $buttonHeaderActive : $buttonHeaderNegative}
            onPress={() => {
              setMode("MenstrualTime")
            }}
          >
            <Text style={mode === "MenstrualTime" ? $textButtonActive : $textButtonNegative}>
              Menstrual leave
            </Text>
          </TouchableOpacity>
        </View>
        <View style={$cardBody}>
          {data && data.length > 0 && !isLoading && (
            <FlatList
              data={data}
              keyExtractor={(item) => item.RequestCode.toString()}
              renderItem={({ item }) => (
                <ApplicationBox
                  item={item}
                  cancelRequestApp={(code) => cancelApplication(code)}
                  displayStatus={(code) => statusApplication(code)}
                  replaceRequestApp={(code) => changeToEditTime(code)}
                  type={"Approval"}
                />
              )}
            />
          )}
          {(!data || data.length === 0) && !isLoading && (
            <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
              <Text style={$textAlarm}>No data available</Text>
            </View>
          )}
          {isLoading && (
            <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
              <ActivityIndicator size="small" color="#0000ff" />
            </View>
          )}
        </View>
        {/* <View style={$cardFooter}>
          <Text>Footer</Text>
        </View> */}
        <Modal
          animationType="slide"
          transparent={true}
          visible={visibleModal}
          onRequestClose={() => {
            setVisibleModal(false)
          }}
          style={{ flex: 1 }}
        >
          {application && (
            <View style={$centeredView}>
              <TimeLine
                application={application}
                onCancel={() => {
                  setVisibleModal(false)
                }}
              />
            </View>
          )}
        </Modal>
      </View>
    </Screen>
  )
}

export default ApprovalScreen
const $screenContentContainer: ViewStyle = {
  flex: 1,
  flexDirection: "column",
  alignItems: "flex-start",
  justifyContent: "flex-start",
}
const $containerHeader: ViewStyle = {
  flexDirection: "row",
  flex: 1,
  justifyContent: "flex-start",
  maxHeight: 56,
}
const $textInput: ViewStyle = {
  backgroundColor: "#FFFFFF",
  flex: 1,
  margin: 12,
}
const $textPlaceholder: TextStyle = {
  height: 40,
  flex: 1,
  paddingHorizontal: 0,
  paddingVertical: 0,
  minHeight: 41.6,
}
const $card: ViewStyle = {
  flex: 1,
  backgroundColor: "#FFF",
}
const $cardHeader: ViewStyle = {
  flex: 1,
  maxHeight: 56,
  flexDirection: "row",
  alignItems: "center",
  display: "flex",
  width: "100%",
}
const $cardBody: ViewStyle = {
  flex: 1,
  // backgroundColor:"red"
  marginHorizontal: 12,
}
const $cardFooter: ViewStyle = {
  flex: 1,
  maxHeight: 56,
}
const $textButtonActive: TextStyle = {
  color: "#EE4235",
  fontFamily: typography.fonts.inter.normal,
  fontSize: 12,
  fontStyle: "normal",
  fontWeight: "500",
  textAlign: "center",
}
const $textButtonNegative: TextStyle = {
  color: "#8A8D93",
  fontFamily: typography.fonts.inter.normal,
  fontSize: 12,
  fontStyle: "normal",
  fontWeight: "500",
  textAlign: "center",
}
const $buttonHeaderNegative: ViewStyle = {
  flex: 1,
  display: "flex",
  borderBottomWidth: 1,
  borderBottomColor: "#C4C4C4",
  paddingVertical: 12,
}
const $buttonHeaderActive: ViewStyle = {
  flex: 1,
  display: "flex",
  borderBottomWidth: 1,
  borderBottomColor: "#EE4235",
  paddingVertical: 12,
}
const $centeredView: ViewStyle = {
  flex: 1,
  marginTop: 22,
  justifyContent: "center",
  alignItems: "center",
  backgroundColor: "rgba(0, 0, 0, 0.3)",
}
const $textAlarm: TextStyle = {
  color: "#EE4235",
  fontFamily: typography.fonts.inter.normal,
  fontSize: 16,
  fontStyle: "normal",
  fontWeight: "500",
}
