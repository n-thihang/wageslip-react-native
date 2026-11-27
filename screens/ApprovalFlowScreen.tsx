import { View, StyleSheet, ActivityIndicator } from "react-native"
import React, { useEffect } from "react"
import { NavigationProp, ParamListBase, RouteProp, useIsFocused } from "@react-navigation/native"
import ButtonDate from "../components/button/ButtonDate"
import SentApplicationTab from "../screens/SentApplication/common/SentApplicationTab"
import { NavigationState, SceneRendererProps, TabBar, TabView } from "react-native-tab-view"
import { typography } from "../theme"
import { useStores } from "../models"
import { observer } from "mobx-react-lite"
import { ApprovalFlowApplicationType } from "../types/ApprovalFlow.type"
import { FetchProblem } from "../services/fetch"
import { postFetch } from "../services/fetch"
import Colors from "../constants/Colors"
type ParamList = {
  ApprovalFlowScreen: {} | undefined
}
interface PropsNaviagtion {
  navigation: NavigationProp<ParamListBase>
  route: RouteProp<ParamList, "ApprovalFlowScreen">
}
interface Props extends PropsNaviagtion {}
type State = NavigationState<{
  key: string
  title: string
}>

export const ApproovalFlowScreen: React.FC<Props> = React.memo(
  observer(({ ...props }) => {
    const {
      userStore: { getProp },
      timerStore: { timer, setTime },
      authenticationStore: { authToken },
      approvalFlowStore: { setApprovalFlowList },
    } = useStores()
    const [index, onIndexChange] = React.useState(0)
    const [routes] = React.useState([
      { key: "EditTime", title: "Edit time" },
      { key: "DayOff", title: "Day off" },
      { key: "OverTime", title: "Overtime" },
      { key: "GoingOut", title: "Going Out" },
      { key: "MenstrualTime", title: "Menstrual leave" },
    ])
    const [loadingAPI, setLoadingAPI] = React.useState(false)

    const loading = () => {
      return (
        <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
          <ActivityIndicator size="small" color="#EE4235" testID="iconIndicator" />
        </View>
      )
    }
    const renderScene = ({ route }) => {
      switch (route.key) {
        case "EditTime":
          if (Math.abs(index - routes.indexOf(route)) > 0 || loadingAPI) {
            return loading()
          }
          return <SentApplicationTab mode="EditTime" type="Approval" />
        case "DayOff":
          if (Math.abs(index - routes.indexOf(route)) > 0 || loadingAPI) {
            return loading()
          }
          return <SentApplicationTab mode="DayOff" type="Approval" />
        case "OverTime":
          if (Math.abs(index - routes.indexOf(route)) > 0 || loadingAPI) {
            return loading()
          }
          return <SentApplicationTab mode="OverTime" type="Approval" />
        case "GoingOut":
          if (Math.abs(index - routes.indexOf(route)) > 0 || loadingAPI) {
            return loading()
          }
          return <SentApplicationTab mode="GoingOut" type="Approval" />
        case "MenstrualTime":
          if (Math.abs(index - routes.indexOf(route)) > 0 || loadingAPI) {
            return loading()
          }
          return <SentApplicationTab mode="MenstrualTime" type="Approval" />
        default:
          return <></>
      }
    }
    const renderTabBar = (props: SceneRendererProps & { navigationState: State }) => (
      <TabBar
        {...props}
        scrollEnabled
        activeColor={Colors.primary}
        indicatorStyle={styles.indicator}
        style={styles.tabbar}
        contentContainerStyle={styles.tabbarContentContainer}
        labelStyle={styles.label}
        tabStyle={styles.tabStyle}
        gap={0}
        android_ripple={{ radius: 0 }}
      />
    )
    const getApprovalApplicationList = async () => {
      setLoadingAPI(true)
      try {
        const response:
          | { error: string | null; data: ApprovalFlowApplicationType[]; success: boolean }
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
          setApprovalFlowList(response.data)
        }
      } catch (e) {
        console.log(e)
      }
    }
    const isFocused = useIsFocused()
    useEffect(() => {
      if (isFocused) {
        getApprovalApplicationList().finally(() => {
          setLoadingAPI(false)
        })
      }
    }, [isFocused, timer])
    return (
      <View style={{ flex: 1 }}>
        <View
          style={{
            flex: 1,
            maxHeight: 40,
            backgroundColor: "#fff",
            marginVertical: 10,
            borderRadius: 4,
            marginHorizontal: 10,
          }}
        >
          <ButtonDate />
        </View>
        <View style={{ flex: 1, margin: 0, borderRadius: 5, backgroundColor: "#F3F4F6" }}>
          <TabView
            navigationState={{
              index,
              routes,
            }}
            renderScene={renderScene}
            renderTabBar={renderTabBar}
            onIndexChange={onIndexChange}
            animationEnabled={false}
            style={{ borderRadius: 5 }}
            // lazy={true}
            // renderLazyPlaceholder={() => <View><Text>Lazy loading</Text></View>}
            // lazyPreloadDistance={0}
          />
        </View>
      </View>
    )
  }),
)
const styles = StyleSheet.create({
  tabbar: {
    backgroundColor: "#FFF",
    marginHorizontal: 10,
    shadowColor: "#fff",
    borderBottomWidth: 1,
    borderBottomColor: "rgba(233, 232, 235, 0.9)",
  },
  tabbarContentContainer: {
    //paddingHorizontal: 10,
  },
  indicator: {
    backgroundColor: "red",
    width: 0.99,
  },
  label: {
    fontWeight: "500",
    color: "#8A8D93",
    fontFamily: typography.fonts.inter.normal,
    fontSize: 12,
    fontStyle: "normal",
  },
  tabStyle: {
    width: "auto",
  },
})
