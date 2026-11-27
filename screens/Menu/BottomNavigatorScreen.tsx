import React from "react"
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs"
import Colors from "../../constants/Colors"
import { tabBarLabelStyle } from "./../../constants/TextStyles"
import { Entypo, MaterialCommunityIcons } from "@expo/vector-icons"
import { Feather } from "@expo/vector-icons"
import { Image, View, Dimensions } from "react-native"
import { useSafeAreaInsets } from "react-native-safe-area-context"
import * as Screens from "../../screens"
import { useStores } from "../../models"
import { HeaderButtons, Item } from "react-navigation-header-buttons"
// import { navigationRef } from "../../navigators"
import NotifyNavigator from './../NotifyScreens/NotifyNavigator';
import { navigationRef } from "../../navigators/navigationUtilities"

const TabBottom = createBottomTabNavigator()
const missingFuncPostitions = ["Staff", "Senior Staff", "Sub-Leader", "Sub-Leader by project"]

const heightScreen = Dimensions.get("window").height
const widthScreen = Dimensions.get("window").width
const logoHeight = heightScreen * 0.05125
export function BottomNavigatorScreen() {
  const inset = useSafeAreaInsets()
  const {
    userStore: { Position },
  } = useStores()
  return (
    <TabBottom.Navigator
      initialRouteName="Home"
      screenOptions={{
        tabBarActiveTintColor: Colors.primary,
        tabBarInactiveTintColor: Colors.black,
        tabBarStyle: { backgroundColor: Colors.white },
        tabBarLabelStyle: {
          ...tabBarLabelStyle,
        },
        tabBarIconStyle: {
          width: 24,
          height: 24,
          flexShrink: 0,
        },
        tabBarBadgeStyle: {
          //   display: "flex",
          //   paddingTop: 4,
          //   alignItems: "center",
        },
        headerShadowVisible: true,
        tabBarItemStyle: {
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          flexDirection: "column",
          paddingTop: 4,
          ...{
            borderRadius: 8,
            borderTopLeftRadius: 8,
            borderTopRightRadius: 8,
            backgroundColor: "var(--white-100, #FFF)",
            boxShadow: "0px -4px 8px 0px rgba(0, 0, 0, 0.08)",
          },
        },
        headerTitleAlign: "center",
      }}
    >
      <TabBottom.Screen
        name="Home"
        component={Screens.AdminDashboardScreen}
        options={{
          tabBarLabel: "Home",
          tabBarIcon: ({ color, size }) => <Feather name="home" size={24} color={color} />,
          header: () => {
            return (
              <View
                style={{
                  alignItems: "flex-start",
                  justifyContent: "center",
                  //   paddingVertical: 10,
                  paddingLeft: 10,
                  width: "100%",
                  display: "flex",
                  backgroundColor: Colors.white,
                  paddingTop: inset.top,
                  // height: "100%"
                }}
              >
                <Image
                  source={require("../../assets/images/logo/logo-login.png")}
                  style={{ width: "37.3%", height: logoHeight, marginVertical: 10 }}
                  // maxWidth={134}
                  // maxHeight={41}
                />
              </View>
            )
          },
        }}
      />
      <TabBottom.Screen
        name="Timesheet"
        component={Screens.TimesheetScreen}
        options={{
          tabBarLabel: "Timesheet",
          tabBarIcon: ({ color, size }) => (
            <MaterialCommunityIcons name="calendar-clock-outline" color={color} size={24} />
          ),
        }}
      />
      <TabBottom.Screen
        name="Meeting"
        component={Screens.RoomBookingScreen}
        options={{
          title: "Meeting",
          tabBarIcon: ({ color, size }) => (
            <MaterialCommunityIcons name="calendar-blank" color={color} size={24} />
          ),
          headerShadowVisible: false,
          headerTitleAlign: "center",
          headerShown: true,
          // headerRight: () => {
          //   return (
          //     <HeaderButtons >
          //       <Item
          //         title="plus-circle-outline"
          //         iconSize={26}
          //         iconName="plus-circle-outline"
          //         IconComponent={MaterialCommunityIcons}
          //         color="#EE4235"
          //         onPress={() => navigationRef.current?.navigate(`CreateBooking`)}
          //       />
          //     </HeaderButtons>
          //   )
          // },
          headerLeft: () => {
            return (
              <HeaderButtons>
                <Item
                  title="information-outline"
                  iconSize={26}
                  iconName="information-outline"
                  IconComponent={MaterialCommunityIcons}
                  color="#EE4235"
                  style={{marginLeft:15}}
                  onPress={() => navigationRef.current?.navigate(`InfoRoom`)}
                />
              </HeaderButtons>
            )
          },
        }}
      />
      {!missingFuncPostitions.includes(Position) && (
        <TabBottom.Screen
          name="ApprovalFlow"
          component={Screens.ApproovalFlowScreen}
          options={{
            tabBarLabel: "Approval",
            tabBarIcon: ({ color, size }) => (
              <MaterialCommunityIcons name="check-decagram-outline" color={color} size={24} />
            ),
            title: "Approval",
          }}
        />
      )}
      {![...missingFuncPostitions].includes(Position) && (
        <TabBottom.Screen
          name="NotifyNavigator"
          component={NotifyNavigator}
          options={{
            headerShown: false,
            tabBarLabel: "Notification",
            tabBarIcon: ({ color, size }) => (
              <MaterialCommunityIcons name="bell-outline" color={color} size={24} />
            ),
            headerShadowVisible:false
          }}
          
        />
      )}
      <TabBottom.Screen
        name="Menu"
        component={Screens.MenuScreen}
        options={{
          tabBarLabel: "Menu",
          tabBarIcon: ({ color, size }) => (
            <MaterialCommunityIcons name="dots-horizontal-circle-outline" color={color} size={24} />
          ),
          headerShown: false,
        }}
      />
    </TabBottom.Navigator>
  )
}
