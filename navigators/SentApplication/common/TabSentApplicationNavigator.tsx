import { createMaterialTopTabNavigator } from "@react-navigation/material-top-tabs"
import React from "react"
import { NativeStackNavigationProp } from "@react-navigation/native-stack"
import { NavigationProp, ParamListBase, RouteProp, useNavigation } from "@react-navigation/native"
import ApplicationScreen from "../../../screens/Application/ApplicationScreen"
import EditTimeScreen from "../../../screens/EditTime/EditTimeScreen"
import { ApplicationType } from "../../../types"
import { Platform, TextStyle, ViewStyle } from "react-native"
import { typography } from "../../../theme"
export interface INavigationProps {
  navigation: NavigationProp<ParamListBase>
  route: RouteProp<ParamListBase, string>
}
export interface ITabNavigationProps extends INavigationProps {
  navigation: NativeStackNavigationProp<TabStackParamList, "EditTimeNavigator">
  route: RouteProp<TabStackParamList, "EditTimeNavigator">
}

type TabStackParamList = {
  EditTimeNavigator:
    | {
        params: { date: string; data: ApplicationType[]; type: string; code: string }
        screen: string
      }
    | undefined
  ApplicationSA: { date: string; data: ApplicationType[]; type: string; code: string } | undefined
  EditTimeSA: { date: string; data: ApplicationType[]; type: string; code: string } | undefined
}
interface Props extends ITabNavigationProps {}
const Tab = createMaterialTopTabNavigator()

const TabSentApplicationNavigator = (props: Props) => {
  let titleEdit = ""
  const handleTitle = (value: string | undefined) => {
    let title = "Edit time (New)"
    switch (value) {
      case "Going out":
        title = `Going out (New)`
        break
      case "Day Off":
        title = `Day Off (New)`
        break
      case "OT":
        title = `Overtime (New)`
        break
      default:
        title = `Edit time (New)`
        break
    }
    return title
  }
  titleEdit = handleTitle(props.route.params.params.type)
  return (
    <Tab.Navigator initialRouteName="Application">
      <Tab.Group>
        <Tab.Screen
          name="ApplicationSA"
          component={ApplicationScreen}
          navigationKey="123456789"
          options={{
            title: "Application (Sent)",
            tabBarStyle: $tabBar,
            tabBarIndicatorStyle: { backgroundColor: "red" },
            tabBarLabelStyle: $tabBarLabel,
            tabBarActiveTintColor: "red",
            tabBarInactiveTintColor: "#8A8D93",
          }}
        />
      </Tab.Group>
      <Tab.Group>
        <Tab.Screen
          name="EditTimeSA"
          component={EditTimeScreen}
          navigationKey="987654321"
          options={{
            title: titleEdit,
            tabBarStyle: $tabBar,
            tabBarIndicatorStyle: { backgroundColor: "red" },
            tabBarLabelStyle: $tabBarLabel,
            tabBarActiveTintColor: "red",
            tabBarInactiveTintColor: "#8A8D93",
          }}
        ></Tab.Screen>
      </Tab.Group>
    </Tab.Navigator>
  )
}
const $tabBar: ViewStyle = {
  borderTopStartRadius: 5,
  borderTopEndRadius: 5,
  ...Platform.select({
    android: {
      elevation: 1,
      shadowColor: "#000000",
      shadowOffset: { width: 0, height: 10 },
      shadowOpacity: 0.4,
      shadowRadius: 6,
    },
  }),
}
const $tabBarLabel: TextStyle = {
  fontFamily: typography.fonts.inter.bold,
  fontSize: 12,
  fontStyle: "normal",
  fontWeight: "500",
}
export default TabSentApplicationNavigator
