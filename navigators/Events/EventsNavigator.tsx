import React from "react"
import {
  NativeStackNavigationProp,
  createNativeStackNavigator,
} from "@react-navigation/native-stack"
import { NavigationContainer } from "@react-navigation/native"
import { NavigationProp, ParamListBase, RouteProp } from "@react-navigation/native"
import EventsScreen from "../../screens/Events/EventsScreen"

type StackParamList = {
  EventsScreen: undefined
  ModelEventNavigator: {
    screen: "AddEvent" | "UpdateEvent"
    params?: {
      employeeId?: string
    }
  }
}

const Stack = createNativeStackNavigator<StackParamList>()

export default function EventsNavigator() {
  return (
    <Stack.Navigator initialRouteName="EventsScreen">
      <Stack.Screen name="EventsScreen" component={EventsScreen} options={{ headerShown: false }} />

      {/* <Stack.Screen
        name="ModelEventNavigator"
        component={ModelEventNavigator}
        options={{ headerShown: false }}
      /> */}
    </Stack.Navigator>
  )
}
