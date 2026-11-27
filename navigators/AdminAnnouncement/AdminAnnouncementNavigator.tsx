import React from "react"
import { createNativeStackNavigator } from "@react-navigation/native-stack"
import AdminAnnouncementScreen from "../../screens/AdminAnnouncement/AdminAnnouncementScreen"

type StackParamList = {
  AdminAnnouncementScreen: undefined
  ModelAnnouncementNavigator: {
    screen: "AddAnnouncement" | "UpdateAnnouncement"
    params?: {
      employeeId?: string
    }
  }
}

const Stack = createNativeStackNavigator<StackParamList>()

export default function AdminAnnouncementNavigator() {
  return (
    <Stack.Navigator initialRouteName="AdminAnnouncementScreen">
      <Stack.Screen
        name="AdminAnnouncementScreen"
        component={AdminAnnouncementScreen}
        options={{ headerShown: false }}
      />
    </Stack.Navigator>
  )
}
