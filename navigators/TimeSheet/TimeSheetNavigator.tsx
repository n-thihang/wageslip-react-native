import { View, Text, Platform } from "react-native"
import React from "react"
import { ParamListBase, RouteProp } from "@react-navigation/native"
import {
  NativeStackNavigationProp,
  createNativeStackNavigator,
} from "@react-navigation/native-stack"
import { TimesheetScreen } from "../../screens/Timesheet/TimesheetScreen"
import TabTimeSheetNavigator from "./common/TabTimeSheetNavigator"
import { ApplicationType } from "../../types"
type StackParamList = {
  TimeSheetScreen: undefined
  TabTimeSheetNavigator:
    | {
        params: { date: string; data: ApplicationType[]; type: string; code: string }
        screen: string
      }
    | undefined
}
const Stack = createNativeStackNavigator<StackParamList>()
interface IStackNavigationProps {
  navigation: NativeStackNavigationProp<ParamListBase>
  route: RouteProp<ParamListBase>
}
export default function TimeSheetNavigator(props: IStackNavigationProps) {
  return (
    <Stack.Navigator>
      <Stack.Group>
        <Stack.Screen
          name="TimeSheetScreen"
          component={TimesheetScreen}
          options={{ headerShown: false }}
        />
      </Stack.Group>
      <Stack.Group screenOptions={{ presentation: "modal" }}>
        <Stack.Screen
          name="TabTimeSheetNavigator"
          component={TabTimeSheetNavigator}
          options={{headerTitle: ""}}
        />
      </Stack.Group>
    </Stack.Navigator>
  )
}
