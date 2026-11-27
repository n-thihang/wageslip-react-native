import { View, Text, ViewStyle, TextStyle, FlatList, Modal, Platform } from "react-native"
import React from "react"
import { ApplicationType } from "../../types"
import { NavigationProp, ParamListBase, RouteProp } from "@react-navigation/native"
import { FetchProblem, postFetch } from "../../services/fetch"
import { useStores } from "../../models"
import TimeLine from "../../components/timeline/TimeLine"
import ApplicationBox from "../../components/common/ApplicationBox"
import ReasonModal from "../../components/common/ReasonModal"

function convertDateFormat(input: string): string {
  const dateParts = input.split(" ")[0].split("-")
  const timeParts = input.split(" ")[1].split(":")

  const year = dateParts[0]
  const month = parseInt(dateParts[1])
  const day = parseInt(dateParts[2])

  const hour = parseInt(timeParts[0])
  const minute = parseInt(timeParts[1])

  const date = new Date(+year, month - 1, day, hour, minute)

  const formattedDate = `${month}/${day}/${year} ${date.toLocaleTimeString("en-US")}`

  return formattedDate
}
const formatDateToString = (value: Date) => {
  return (
    ("0" + (value.getMonth() + 1)).slice(-2) +
    "/" +
    ("0" + value.getDate()).slice(-2) +
    "/" +
    value.getFullYear()
  )
}
type ParamList = {
  Application: { date: string; data: ApplicationType[]; type: string; role?: string } | undefined
}
export interface PropsNaviagtion {
  navigation: NavigationProp<ParamListBase>
  route: RouteProp<ParamList, "Application">
}
interface Props extends PropsNaviagtion {}
const ApplicationScreen = (props: Props) => {
  const { authenticationStore } = useStores()
  const { authToken } = authenticationStore

  const [data, setData] = React.useState<ApplicationType[]>(
    props.route?.params ? props.route.params.data : [],
  )
  const [visibleModal, setVisibleModal] = React.useState<boolean>(false)
  const [application, setApplication] = React.useState<ApplicationType>()
  const [reason, setReason] = React.useState<string>("")
  const [isReasonModalVisible, setIsReasonModalVisible] = React.useState<boolean>(false)
  const [requestCode, setRequestCode] = React.useState<string>("")

  const changeToEditTime = (code: number) => {
    props.navigation.navigate("EditTime", {
      code,
      date: props.route.params.date,
      type: props.route.params.type,
    })
  }
  const cancelApplication = async (code: number) => {
    setRequestCode(code.toString())
    setIsReasonModalVisible(true)
  }
  const statusApplication = (code: number) => {
    if (!data) return
    let resultFind = data.find((e) => e.RequestCode === code)
    if (!resultFind) return
    setApplication(resultFind)
    setVisibleModal(true)
  }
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
        props.navigation.navigate("TimeSheetScreen")
      } else {
      }
    } catch (error) {}
  }
  if (!data || data.length === 0)
    return (
      <View style={$containerBody} testID="containerNoData">
        <Text style={$textAlarm} testID="textNoData">
          No data available
        </Text>
      </View>
    )
  return (
      <View
        style={[$containerBody,]}
        testID="container"
      >
        <FlatList
          style={{ paddingBottom: 20 }}
          testID="flatList"
          data={data}
          keyExtractor={(item) => item.RequestCode.toString()}
          renderItem={({ item }) => (
            <ApplicationBox
              containerStyle={{  }}
              item={item}
              cancelRequestApp={(code) => cancelApplication(code)}
              displayStatus={(code) => statusApplication(code)}
              replaceRequestApp={(code) => changeToEditTime(code)}
              type={
                props?.route?.params?.role && props?.route?.params?.role === "Check"
                  ? "Admin"
                  : "User"
              }
            />
          )}
        />
        {/*  */}
        <Modal
          testID="modalTimeLine"
          animationType="slide"
          transparent={true}
          visible={visibleModal}
          onRequestClose={() => {
            setVisibleModal(false)
          }}
          style={{ flex: 1 }}
        >
          {application && (
            <View style={$centeredView} testID="containerTimeLine">
              <TimeLine
                application={application}
                onCancel={() => {
                  setVisibleModal(false)
                }}
              />
            </View>
          )}
        </Modal>
        {/*  */}
        {/*  */}
        <ReasonModal
          onCancel={() => {
            setIsReasonModalVisible(false)
          }}
          onChangeText={(text) => {
            setReason(text)
          }}
          onSend={sendCancelAppication}
          visible={isReasonModalVisible}
        />
      </View>
  )
}

export default ApplicationScreen
const $containerBody: ViewStyle = {
  backgroundColor: "#F3F4F5",
  paddingBottom:25,
  // paddingBottom: 16,
  borderRadius: 5,
  flex: 1,
  // height:"100%"
}
const $centeredView: ViewStyle = {
  flex: 1,
  marginTop: 22,
  justifyContent: "center",
  alignItems: "center",
  backgroundColor: "rgba(0, 0, 0, 0.3)",
}
const $textAlarm: TextStyle = { margin: 12, textAlign: "center", color: "#8A8D93" }
