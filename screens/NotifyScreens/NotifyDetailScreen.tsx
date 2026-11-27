import { ActivityIndicator, StyleSheet, Text, View } from "react-native"
import React, { useEffect, useMemo } from "react"
import SentApplicationTab from "../SentApplication/common/SentApplicationTab"
import { ApprovalFlowApplicationType } from "../../types/ApprovalFlow.type"
import { FetchProblem, postFetch } from "../../services/fetch"
import { useStores } from "../../models"

export const NotifyDetailScreen = (props: any) => {
  const item = props.route.params?.item
  const date = new Date(item?.Date)

  const {
    userStore: { getProp },
    authenticationStore: { authToken },
    approvalFlowStore: { setApprovalFlowList },
  } = useStores()

  const [loadingAPI, setLoadingAPI] = React.useState(false)
  const getApprovalApplicationList = async () => {
    setLoadingAPI(true)
    try {
      const response:
        | { error: string | null; data: ApprovalFlowApplicationType[]; success: boolean }
        | FetchProblem = await postFetch(
        `api/application/getapprovalapplicationlist`,
        {
          month: ("0" + (date.getMonth() + 1)).slice(-2),
          year: date.getFullYear(),
          type: 0,
          location: getProp("Location"),
        },
        { "X-Access-Token": authToken },
      )
      if (!response.error && response.success) {
        setApprovalFlowList(response.data)
      }
    } catch (e) {
      console.log(e)
    }
  }
  useEffect(() => {
    getApprovalApplicationList().finally(() => {
      setLoadingAPI(false)
    })
  }, [])

  const LoadingComponent = useMemo(() => {
    return (
      <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
        <ActivityIndicator size="small" color="#EE4235" testID="iconIndicator" />
      </View>
    )
  }, [])
  return (
    <>
      {loadingAPI ? (
        LoadingComponent
      ) : (
          <View style={{marginTop:10,flex:1}}>
            <SentApplicationTab
            mode={selectModeByAppType(item?.AppType)}
            type="Approval"
            date={date}
          />
          </View>
      )}
    </>
  )
}

const styles = StyleSheet.create({})

const selectModeByAppType: any = (appType: string) => {
  switch (appType) {
    case "Edit time":
      return "EditTime"
    case "Day off":
      return "DayOff"
    case "Overtime":
      return "OverTime"
    case "Going out":
      return "GoingOut"
    case "Menstrual leave":
      return "MenstrualTime"
    default:
      return ""
  }
}
