import { View, StyleSheet, ActivityIndicator, Platform } from "react-native"
import React, { useEffect, useState } from "react"
import { NavigationProp, ParamListBase, RouteProp, useIsFocused } from "@react-navigation/native"
import ButtonDate from "../../components/button/ButtonDate"
import SentApplicationTab from "./common/SentApplicationTab"
import { NavigationState, SceneRendererProps, TabBar, TabView } from "react-native-tab-view"
import { typography } from "../../theme"
import { useStores } from "../../models"
import { ApplicationType } from "../../types"
import { FetchProblem } from "../../services/fetch"
import { postFetch } from "../../services/fetch"
import Colors from "../../constants/Colors"
type ParamList = {
  SentApplicationScreen: {} | undefined
}
interface PropsNaviagtion {
  navigation: NavigationProp<ParamListBase>
  route: RouteProp<ParamList, "SentApplicationScreen">
}
interface Props extends PropsNaviagtion {}
type State = NavigationState<{
  key: string
  title: string
}>

const SentApplicationScreen: React.FC<Props> = ({ ...props }) => {
  const {
    userStore: { getProp },
    timerStore: { timer, setTime },
    authenticationStore: { authToken },
    applicationStore: { setApplications },
    reloadStore: { SendApplication, setProp },
  } = useStores()
  const [index, onIndexChange] = React.useState(0)
  const [routes] = React.useState(
    getProp("Sex") === "1"
      ? [
          { key: "EditTime", title: "Edit time" },
          { key: "DayOff", title: "Day off" },
          { key: "OverTime", title: "Overtime" },
          { key: "GoingOut", title: "Going Out" },
          { key: "MenstrualTime", title: "Menstrual leave" },
        ]
      : [
          { key: "EditTime", title: "Edit time" },
          { key: "DayOff", title: "Day off" },
          { key: "OverTime", title: "Overtime" },
          { key: "GoingOut", title: "Going Out" },
        ],
  )
  const [isLoadingAPI, setLoadingAPI] = useState(false)

  const isFocused = useIsFocused()

  useEffect(() => {
    if (isFocused && SendApplication) {
      getSentApplication().finally(() => {
        setLoadingAPI(false)
        setProp("SendApplication", false)
      })
    }
  }, [isFocused, timer, SendApplication])

  const navigateHandle = (code: number, title: string, appType: string, timer: Date) => {
    switch (title) {
      case "Edit Time":
        if (appType === "Check In") {
          return props.navigation.navigate("TabTimeSheetNavigator", {
            screen: "EditTime",
            params: { date: timer, data: null, type: "In time", code },
          })
        }
        return props.navigation.navigate("TabTimeSheetNavigator", {
          screen: "EditTime",
          params: { date: timer, data: null, type: "Out time", code },
        })
      case "Out Time":
        return props.navigation.navigate("TabTimeSheetNavigator", {
          screen: "EditTime",
          params: { date: timer, data: null, type: "Going out", code },
        })
      case "Absent":
        return props.navigation.navigate("TabTimeSheetNavigator", {
          screen: "EditTime",
          params: { date: timer, data: null, type: "Day Off", code },
        })
      case "Over Time":
        return props.navigation.navigate("TabTimeSheetNavigator", {
          screen: "EditTime",
          params: { date: timer, data: null, type: "OT", code },
        })
      case "Menstrual Time":
        if (getProp("Sex") === "1")
          return props.navigation.navigate("TabTimeSheetNavigator", {
            screen: "EditTime",
            params: { date: timer, data: null, type: "Menstrual Time", code },
          })
    }
  }
  const loading = () => {
    return (
      <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
        <ActivityIndicator size="large" color="#FF4C51" />
      </View>
    )
  }
  const renderSceneFemale = ({ route }) => {
    switch (route.key) {
      case "EditTime":
        if (Math.abs(index - routes.indexOf(route)) > 0) {
          return loading()
        }
        return <SentApplicationTab mode="EditTime" onNavigate={navigateHandle} />
      case "DayOff":
        if (Math.abs(index - routes.indexOf(route)) > 0) {
          return loading()
        }
        return <SentApplicationTab mode="DayOff" onNavigate={navigateHandle} />
      case "OverTime":
        if (Math.abs(index - routes.indexOf(route)) > 0) {
          return loading()
        }
        return <SentApplicationTab mode="OverTime" onNavigate={navigateHandle} />
      case "GoingOut":
        if (Math.abs(index - routes.indexOf(route)) > 0) {
          return loading()
        }
        return <SentApplicationTab mode="GoingOut" onNavigate={navigateHandle} />
      case "MenstrualTime":
        if (Math.abs(index - routes.indexOf(route)) > 0) {
          return loading()
        }
        return <SentApplicationTab mode="MenstrualTime" onNavigate={navigateHandle} />
      default:
        return <></>
    }
  }
  const renderSceneMale = ({ route }) => {
    switch (route.key) {
      case "EditTime":
        if (Math.abs(index - routes.indexOf(route)) > 0 || isLoadingAPI) {
          return loading()
        }
        return <SentApplicationTab mode="EditTime" onNavigate={navigateHandle} />
      case "DayOff":
        if (Math.abs(index - routes.indexOf(route)) > 0 || isLoadingAPI) {
          return loading()
        }
        return <SentApplicationTab mode="DayOff" onNavigate={navigateHandle} />
      case "OverTime":
        if (Math.abs(index - routes.indexOf(route)) > 0 || isLoadingAPI) {
          return loading()
        }
        return <SentApplicationTab mode="OverTime" onNavigate={navigateHandle} />
      case "GoingOut":
        if (Math.abs(index - routes.indexOf(route)) > 0 || isLoadingAPI) {
          return loading()
        }
        return <SentApplicationTab mode="GoingOut" onNavigate={navigateHandle} />
      case "MenstrualTime":
        if (Math.abs(index - routes.indexOf(route)) > 0 || isLoadingAPI) {
          return loading()
        }
        return <SentApplicationTab mode="MenstrualTime" onNavigate={navigateHandle} />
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

  const getSentApplication = async () => {
    setLoadingAPI(true)
    try {
      const response:
        | { error: string | null; data: ApplicationType[]; success: boolean }
        | FetchProblem = await postFetch(
        `api/application/getsentapplications`,
        {
          month: ("0" + (timer.getMonth() + 1)).slice(-2),
          year: timer.getFullYear(),
          emp: getProp("Code"),
          location: getProp("Location"),
        },
        { "X-Access-Token": authToken },
      )
      if (!response.error && response.success) {
        setApplications(response.data)
      }
    } catch (e) {
      console.log(e)
    }
  }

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
      <View style={{ flex: 1, margin: 0, borderRadius: 5, paddingBottom: 20 }}>
        <TabView
          navigationState={{
            index,
            routes,
          }}
          renderScene={getProp("Sex") === "1" ? renderSceneFemale : renderSceneMale}
          renderTabBar={renderTabBar}
          onIndexChange={onIndexChange}
          animationEnabled={false}
          style={{ borderRadius: 5 }}
        />
      </View>
    </View>
  )
}
export default SentApplicationScreen
const styles = StyleSheet.create({
  tabbar: {
    backgroundColor: "#FFF",
    marginHorizontal: 10,
    shadowColor: "#fff",
    borderBottomWidth: 1,
    borderBottomColor: "rgba(233, 232, 235, 0.9)",
    ...Platform.select({
      android: {
        elevation: 1,
        shadowColor: "#000000",
        shadowOffset: { width: 0, height: 10 },
        shadowOpacity: 0.4,
        shadowRadius: 6,
      },
    }),
  },
  tabbarContentContainer: {
    //paddingHorizontal: 10,
  },
  indicator: {
    backgroundColor: Colors.primary,
    width: 0.9,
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
