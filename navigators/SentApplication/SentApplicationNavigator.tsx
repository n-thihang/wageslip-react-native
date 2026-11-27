import { View, Text, Platform } from "react-native"
import React from "react"
import { ApplicationType } from "../../types"
import { ParamListBase, RouteProp } from "@react-navigation/native"
import {
  NativeStackNavigationProp,
  createNativeStackNavigator,
} from "@react-navigation/native-stack"
import SentApplicationScreen from "../../screens/SentApplication/SentApplicationScreen"
import TabSentApplicationNavigator from "./common/TabSentApplicationNavigator"

type StackParamList = {
  SentApplicationScreen: undefined
  TabSentApplicationNavigator:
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

const SentApplicationNavigator = (props: IStackNavigationProps) => {
  return (
    <Stack.Navigator>
      <Stack.Group>
        <Stack.Screen
          name="SentApplicationScreen"
          component={SentApplicationScreen}
          options={{
            headerShown: false,
            headerShadowVisible: false,
            headerTintColor: "#000",
            headerStyle: {
              backgroundColor: "#3f51b5",
            },
          }}
        />
      </Stack.Group>
      <Stack.Group screenOptions={{ presentation: "modal" }}>
        <Stack.Screen
          name="TabSentApplicationNavigator"
          component={TabSentApplicationNavigator}
          options={{ headerTitle: "" }}
        />
      </Stack.Group>
    </Stack.Navigator>
  )
}

export default SentApplicationNavigator
