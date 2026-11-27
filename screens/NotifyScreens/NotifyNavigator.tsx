import { StyleSheet, Text, View } from "react-native"
import React from "react"
import { createNativeStackNavigator } from "@react-navigation/native-stack"
import { NotifyScreen } from "./NotifyScreen"
import { NotifyDetailScreen } from "./NotifyDetailScreen"
import { colors } from "../../theme"
import { HeaderButtons, Item } from "react-navigation-header-buttons"
import { MaterialCommunityIcons } from "@expo/vector-icons"
import { navigate } from '../../navigators/navigationUtilities';

const Stack = createNativeStackNavigator()
const NotifyNavigator = (props: any) => {
  const { navigation } = props
  return (
    <Stack.Navigator
      initialRouteName="Notify"
      screenOptions={{
        headerShown: true,
        navigationBarColor: colors.background,
      }}
    >
      <Stack.Group>
        <Stack.Screen
          name="Notify"
          component={NotifyScreen}
          options={{
            headerShown: true,
            headerTitle: "Notification",
            headerTitleAlign: "center",
            headerShadowVisible:false
          }}
        />
        <Stack.Screen
          name="NotifyDetail"
          component={NotifyDetailScreen}
          options={{
            headerShown: true,
            headerTitle: "Notification Detail",
            headerTitleAlign: "center",
            headerShadowVisible:false,
            headerLeft: () => {
              return (
                <HeaderButtons>
                  <Item
                    title="chevron-left"
                    iconSize={26}
                    iconName="chevron-left"
                    IconComponent={MaterialCommunityIcons}
                    color="#EE4235"
                    // style={styles.iconMenu}
                    onPress={() => navigation.navigate("Notify")}
                  />
                </HeaderButtons>
              )
            },
            // contentStyle:{borderTopWidth:1,borderTopColor:"rgba(233, 232, 235, 0.1)"}
          }}
        />
      </Stack.Group>
    </Stack.Navigator>
  )
}

export default NotifyNavigator

const styles = StyleSheet.create({})
