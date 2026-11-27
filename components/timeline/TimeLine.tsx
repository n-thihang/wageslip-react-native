import { View, Text, TextStyle, TouchableOpacity, ViewStyle, ActivityIndicator } from "react-native"
import React from "react"
import { AntDesign } from "@expo/vector-icons"
import { typography } from "../../theme"
import LineData from "./common/LineData"
import { ApplicationStatusType, ApplicationType, ApprovalApplicationType } from "../../types"
import { FetchProblem, postFetch } from "../../services/fetch"
import { useStores } from "../../models"
import { statusApplication } from "../../utils/check"

type Props = {
  onCancel: () => void
  application: ApplicationType | ApprovalApplicationType
}

const TimeLine: React.FC<Props> = ({ onCancel, application }) => {
  const { authenticationStore, userStore } = useStores()
  const { authToken } = authenticationStore
  const { getProp } = userStore

  const [applicationStatus, setApplicationStatus] = React.useState<ApplicationStatusType[]>()
  const [isLoading, setIsLoading] = React.useState(false)

  React.useEffect(() => {
    const getStatusApplication = async () => {
      setIsLoading(true)
      try {
        const response:
          | { error: string | null; data: ApplicationStatusType[]; success: boolean }
          | FetchProblem = await postFetch(
          `api/application/getapplicationstatus`,
          {
            code: application.RequestCode,
            location: getProp("Location"),
          },
          { "X-Access-Token": authToken },
        )
        if (!response.error && response.success) {
          setApplicationStatus(response.data)
        }else{
          throw new Error('Failed to fetch application status');
        }
      } catch (error) {
        console.log('Error fetching application status:', error.message);
      }
    }
    getStatusApplication().finally(() => {
      setIsLoading(false)
    })
  }, [])
  return (
    <View style={$container} testID="container">
      <View style={$containerHeader} testID="containerHeader">
        {application && (
          <View style={{ margin: 8 }} testID="headerApplication">
            <Text style={$textTitle} testID="requestCode">
              {`#${application.RequestCode} - ${statusApplication(application.CurrentState.trim(), "object").text}`}
            </Text>
            <Text style={$textTime} testID="dateRequest">{application.DateRequest}</Text>
          </View>
        )}
        <View style={$buttonCancel} testID="containerButtonCancel">
          <TouchableOpacity onPress={onCancel} testID="buttonCancel">
            <AntDesign name="closecircleo" size={24} color="red" testID="iconButton" />
          </TouchableOpacity>
        </View>
      </View>
      <View style={{ padding: 8 }} testID="containerBody">
        {applicationStatus &&
          applicationStatus.length > 0 &&
          !isLoading &&
          applicationStatus.map((element, index) => (
            <LineData key={index} name={element.Name} status={element.Status} />
          ))}
        {isLoading && <ActivityIndicator testID="isLoading" size="small" color="#EE4235" accessibilityHint="loaing"/>}
      </View>
    </View>
  )
}

export default TimeLine
const $container = { backgroundColor: "#fff", width: 320, borderRadius: 5 }
const $containerHeader: ViewStyle = { flexDirection: "row", justifyContent: "space-between" }
const $textTitle: TextStyle = {
  color: "#333333",
  fontFamily: typography.fonts.inter.bold,
  fontSize: 16,
  fontWeight: "600",
  fontStyle: "normal",
}
const $textTime: TextStyle = {
  color: "#333333",
  fontFamily: typography.fonts.inter.normal,
  fontSize: 12,
  fontWeight: "500",
  fontStyle: "normal",
}
const $buttonCancel: ViewStyle = {
  margin: 8,
  backgroundColor: "#FDCEDF",
  width: 24,
  height: 24,
  borderRadius: 12,
}
