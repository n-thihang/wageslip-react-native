/**
 * The app navigator (formerly "AppNavigator" and "MainNavigator") is used for the primary
 * navigation flows of your app.
 * Generally speaking, it will contain an auth flow (registration, login, forgot password)
 * and a "main" flow which the user will use once logged in.
 */
import {
  DarkTheme,
  DefaultTheme,
  NavigationContainer,
  NavigatorScreenParams,
  useNavigation, // @demo remove-current-line
} from "@react-navigation/native"
import { createNativeStackNavigator, NativeStackScreenProps } from "@react-navigation/native-stack"
import { observer } from "mobx-react-lite"
import React from "react"
import { useColorScheme } from "react-native"
import * as Screens from "../screens"
import Config from "../config"
import { useStores } from "../models" // @demo remove-current-line
import { DemoNavigator, DemoTabParamList } from "./DemoNavigator" // @demo remove-current-line
import { navigationRef, useBackButtonHandler } from "./navigationUtilities"
import { colors } from "../theme"
import { HeaderButtons, Item } from "react-navigation-header-buttons"
import { MaterialCommunityIcons } from "@expo/vector-icons"
import SentApplicationScreen from "./../screens/SentApplication/SentApplicationScreen"
import { ApplicationType } from "../types"
import TabTimeSheetNavigator from "./TimeSheet/common/TabTimeSheetNavigator"
import { SafeAreaProvider } from "react-native-safe-area-context"
import { NativeStackNavigationProp } from "@react-navigation/native-stack"
import { NavigationContainerProps } from "@react-navigation/native"
import EventsNavigator from "./Events/EventsNavigator"
import AdminAnnouncementNavigator from "./AdminAnnouncement/AdminAnnouncementNavigator"
import { EventModal } from "../screens/Events/common/EventModal"
import { AnnouncementModal } from "../screens/AdminAnnouncement/common/AnnouncementModal"
import { BottomNavigatorScreen } from "../screens/Menu/BottomNavigatorScreen"
import ApplicationScreen from "../screens/Application/ApplicationScreen"
import Colors from "../constants/Colors"
import { MaterialIcons } from "@expo/vector-icons"

export type AppStackParamList = {
  Welcome: undefined
  Login: undefined // @demo remove-current-line
  Register: undefined
  ForgotStep1: undefined
  ForgotStep2: { token: string }
  Demo: NavigatorScreenParams<DemoTabParamList> // @demo remove-current-line
  MenuNavigator: undefined // @demo remove-current-line
  BottomNavigator: undefined
  Help: undefined
  UserEvents: undefined
  DetailEvent: undefined
  Announcement: undefined
  AnnouncementDetail: undefined
  Profile: undefined
  ChangePassword: undefined
  SentApplication: undefined
  CheckTimesheet: undefined
  CheckApplication: undefined
  ApprovalFlow: undefined
  Payslip: undefined
  Events: undefined
  EventModal: undefined
  TabTimeSheetNavigator: {
    params: { date: string; data: ApplicationType[]; type: string; code: string }
    screen: string
  }
  CreateBooking: undefined
  InfoRoom: undefined
  AdminAnnouncement: undefined
  AnnouncementModal: undefined
  MenuApprovalFlow: undefined
  CheckListTimesheet:
    | { date: string; data: ApplicationType[]; type: string; code: string; role?: string }
    | undefined
  // 🔥 Your screens go here
  // IGNITE_GENERATOR_ANCHOR_APP_STACK_PARAM_LIST
}

// type Props = NativeStackScreenProps<AppStackParamList, 'Help'>;

/**
 * This is a list of all the route names that will exit the app if the back button
 * is pressed while in that screen. Only affects Android.
 */

const exitRoutes = Config.exitRoutes

export type AppStackScreenProps<T extends keyof AppStackParamList> = NativeStackScreenProps<
  AppStackParamList,
  T
>

// Documentation: https://reactnavigation.org/docs/stack-navigator/
const Stack = createNativeStackNavigator<AppStackParamList>()

type AppStackProps = {
  navigation: NativeStackNavigationProp<AppStackParamList>
}

const AppStack = observer(function AppStack() {
  // @demo remove-block-start
  const {
    authenticationStore: { isAuthenticated },
  } = useStores()

  const navigation = useNavigation<NativeStackNavigationProp<AppStackParamList>>()

  const handleOpenModalAddEvent = async () => {
    try {
      // navigation.navigate("AddEvent")
      navigation.navigate("EventModal")
    } catch (error) {
      console.log(error)
    }
  }
  const handleOpenModalAddAnnouncement = async () => {
    try {
      navigation.navigate("AnnouncementModal")
    } catch (error) {
      console.log(error)
    }
  }

  // @demo remove-block-end
  return (
    <SafeAreaProvider>
      <Stack.Navigator
        screenOptions={{
          headerShown: false,
          navigationBarColor: colors.background,
        }}
        initialRouteName={isAuthenticated ? "BottomNavigator" : "Login"} // @demo remove-current-line
      >
        {/* @demo remove-block-start */}
        {isAuthenticated ? (
          <>
            {/* @demo remove-block-end */}
            {/* <Stack.Screen name="Welcome" component={Screens.WelcomeScreen} /> */}
            {/* @demo remove-block-start */}
            {/* <Stack.Screen name="Demo" component={DemoNavigator} /> */}

            {/* <Stack.Screen
            name="MenuNavigator"
            component={Screens.MenuNavigatorScreen}
            options={{ headerShown: false, title: "" }}
          /> */}
            <Stack.Screen
              name="BottomNavigator"
              component={BottomNavigatorScreen}
              options={{ headerShown: false, title: "" }}
            />
            <Stack.Screen
              name="Events"
              component={EventsNavigator}
              options={{
                headerShown: true,
                title: "Event",
                headerShadowVisible: false,
                headerTitleAlign: "center",
                headerLeft: () => {
                  return (
                    <HeaderButtons>
                      <Item
                        title="chevron-left"
                        iconSize={26}
                        iconName="chevron-left"
                        IconComponent={MaterialCommunityIcons}
                        color={Colors.primary}
                        // style={styles.iconMenu}
                        onPress={() => navigationRef.current?.goBack()}
                      />
                    </HeaderButtons>
                  )
                },
                headerRight: () => {
                  return (
                    <HeaderButtons>
                      <Item
                        title="Create"
                        iconSize={26}
                        color={Colors.primary}
                        iconName="add-circle-outline"
                        IconComponent={MaterialIcons}
                        style={{ alignItems: "center" }}
                        onPress={handleOpenModalAddEvent}
                      />
                    </HeaderButtons>
                  )
                },
              }}
            />
            <Stack.Screen
              name="SentApplication"
              component={SentApplicationScreen}
              options={{
                headerShown: true,
                title: "Sent Application",
                headerShadowVisible: false,
                headerTitleAlign: "center",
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
                        onPress={() => navigationRef.current?.goBack()}
                      />
                    </HeaderButtons>
                  )
                },
              }}
            />
            <Stack.Screen
              name="CheckTimesheet"
              component={Screens.CheckTimesheetScreen}
              options={{
                headerShown: true,
                title: "Check Timesheet",
                headerShadowVisible: false,
                headerTitleAlign: "center",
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
                        onPress={() => navigationRef.current?.goBack()}
                      />
                    </HeaderButtons>
                  )
                },
              }}
            />
            <Stack.Screen
              name="CheckApplication"
              component={Screens.CheckApplicationScreen}
              options={{
                headerShown: true,
                title: "Check Application",
                headerShadowVisible: false,
                headerTitleAlign: "center",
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
                        onPress={() => navigationRef.current?.goBack()}
                      />
                    </HeaderButtons>
                  )
                },
              }}
            />
            <Stack.Screen
              name="ApprovalFlow"
              component={Screens.ApproovalFlowScreen}
              options={{
                headerShown: true,
                title: "Approval Flow",
                headerShadowVisible: false,
                headerTitleAlign: "center",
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
                        onPress={() => navigationRef.current?.goBack()}
                      />
                    </HeaderButtons>
                  )
                },
              }}
            />
            <Stack.Screen
              name="Payslip"
              component={Screens.PayslipScreen}
              options={{
                headerShown: true,
                title: "Payslip",
                headerShadowVisible: false,
                headerTitleAlign: "center",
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
                        onPress={() => navigationRef.current?.goBack()}
                      />
                    </HeaderButtons>
                  )
                },
                contentStyle: { borderTopWidth: 1, borderTopColor: "rgba(233, 232, 235, 0.1)" },
              }}
            />
            <Stack.Screen
              name="UserEvents"
              component={Screens.UserEventsScreen}
              options={{
                headerShown: true,
                title: "Event",
                headerShadowVisible: false,
                headerTitleAlign: "center",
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
                        onPress={() => navigationRef.current?.goBack()}
                      />
                    </HeaderButtons>
                  )
                },
                contentStyle: { borderTopWidth: 1, borderTopColor: "rgba(233, 232, 235, 0.1)" },
              }}
            />
            <Stack.Screen
              name="DetailEvent"
              component={Screens.DetailEventScreen}
              options={{
                headerShown: true,
                title: "Event Detail",
                headerShadowVisible: false,
                headerTitleAlign: "center",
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
                        onPress={() => navigationRef.current?.goBack()}
                      />
                    </HeaderButtons>
                  )
                },
                contentStyle: { borderTopWidth: 1, borderTopColor: "rgba(233, 232, 235, 0.1)" },
              }}
            />
            <Stack.Screen
              name="Announcement"
              component={Screens.AnnouncementScreen}
              options={{
                headerShown: true,
                title: "Announcement",
                headerShadowVisible: false,
                headerTitleAlign: "center",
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
                        onPress={() => navigationRef.current?.goBack()}
                      />
                    </HeaderButtons>
                  )
                },
                contentStyle: { borderTopWidth: 1, borderTopColor: "rgba(233, 232, 235, 0.1)" },
              }}
            />
            <Stack.Screen
              name="AdminAnnouncement"
              component={AdminAnnouncementNavigator}
              options={{
                headerShown: true,
                title: "Announcement",
                headerShadowVisible: false,
                headerTitleAlign: "center",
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
                        onPress={() => navigationRef.current?.goBack()}
                      />
                    </HeaderButtons>
                  )
                },
                headerRight: () => {
                  return (
                    <HeaderButtons>
                      <Item
                        title="Create"
                        iconSize={26}
                        color={Colors.primary}
                        iconName="add-circle-outline"
                        IconComponent={MaterialIcons}
                        style={{ alignItems: "center" }}
                        onPress={handleOpenModalAddAnnouncement}
                      />
                    </HeaderButtons>
                  )
                },
              }}
            />
            <Stack.Screen
              name="AnnouncementDetail"
              component={Screens.AnnouncementDetailScreen}
              options={{
                headerShown: true,
                title: "Announcement Detail",
                headerShadowVisible: false,
                headerTitleAlign: "center",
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
                        onPress={() => navigationRef.current?.goBack()}
                      />
                    </HeaderButtons>
                  )
                },
                contentStyle: { borderTopWidth: 1, borderTopColor: "rgba(233, 232, 235, 0.1)" },
              }}
            />
            <Stack.Screen
              name="Profile"
              component={Screens.ProfileScreen}
              options={{
                headerShown: true,
                title: "Profile",
                headerShadowVisible: false,
                headerTitleAlign: "center",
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
                        onPress={() => navigationRef.current?.goBack()}
                      />
                    </HeaderButtons>
                  )
                },
              }}
            />
            <Stack.Screen
              name="ChangePassword"
              component={Screens.ChangePasswordScreen}
              options={{
                headerShown: true,
                title: "Change Password",
                headerShadowVisible: false,
                headerTitleAlign: "center",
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
                        onPress={() => navigationRef.current?.goBack()}
                      />
                    </HeaderButtons>
                  )
                },
              }}
            />
            <Stack.Screen
              name="Help"
              component={Screens.HelpScreen}
              options={{
                headerShown: true,
                title: "Help",
                headerShadowVisible: false,
                headerTitleAlign: "center",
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
                        onPress={() => navigationRef.current?.goBack()}
                      />
                    </HeaderButtons>
                  )
                },
              }}
            />

            <Stack.Group screenOptions={{ presentation: "modal" }}>
              <Stack.Screen
                name="TabTimeSheetNavigator"
                component={TabTimeSheetNavigator}
                options={{
                  headerTitle: "Timesheet",
                  headerTitleAlign: "center",
                  headerShown: true,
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
                          onPress={() => navigationRef.current?.goBack()}
                        />
                      </HeaderButtons>
                    )
                  },
                  headerShadowVisible: false,
                  contentStyle: { borderTopWidth: 1, borderTopColor: "rgba(233, 232, 235, 0.1)" },
                }}
              />
              <Stack.Screen
                name="CreateBooking"
                component={Screens.BookingScreen}
                options={{
                  headerTitle: "Room Booking",
                  headerShown: true,
                  headerTitleAlign: "center",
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
                          onPress={() => navigationRef.current?.goBack()}
                        />
                      </HeaderButtons>
                    )
                  },
                  headerShadowVisible: false,
                  contentStyle: { borderTopWidth: 1, borderTopColor: "rgba(233, 232, 235, 0.1)" },
                }}
              />
              <Stack.Screen
                name="InfoRoom"
                component={Screens.InfoRoom}
                options={{
                  headerTitle: "Room Information",
                  headerShown: true,
                  headerTitleAlign: "center",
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
                          onPress={() => navigationRef.current?.goBack()}
                        />
                      </HeaderButtons>
                    )
                  },
                  headerShadowVisible: false,
                  contentStyle: { borderTopWidth: 1, borderTopColor: "rgba(233, 232, 235, 0.1)" },
                }}
              />
              <Stack.Screen
                name="CheckListTimesheet"
                component={ApplicationScreen}
                options={{
                  headerTitle: "Application List",
                  headerShown: true,
                  headerTitleAlign: "center",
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
                          onPress={() => navigationRef.current?.goBack()}
                        />
                      </HeaderButtons>
                    )
                  },
                }}
              />
            </Stack.Group>

            <Stack.Screen
              name="MenuApprovalFlow"
              component={Screens.MenuApprovalFlowScreen}
              options={{
                headerShown: true,
                title: "Approval Flow",
                headerShadowVisible: false,
                headerTitleAlign: "center",
                headerLeft: () => {
                  return (
                    <HeaderButtons>
                      <Item
                        title="chevron-left"
                        iconSize={24}
                        iconName="chevron-left"
                        IconComponent={MaterialCommunityIcons}
                        color="#EE4235"
                        // style={styles.iconMenu}
                        onPress={() => navigationRef.current?.goBack()}
                      />
                    </HeaderButtons>
                  )
                },
              }}
            />
            <Stack.Group screenOptions={{ presentation: "modal" }}>
              <Stack.Screen
                name="AnnouncementModal"
                component={AnnouncementModal}
                options={{
                  headerTitleStyle: {
                    fontSize: 18,
                  },
                  headerTitleAlign: "center",
                  headerShadowVisible: false,
                  headerShown: true,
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
                          onPress={() => navigationRef.current?.goBack()}
                        />
                      </HeaderButtons>
                    )
                  },
                }}
              />
            </Stack.Group>
            <Stack.Group screenOptions={{ presentation: "modal" }}>
              <Stack.Screen
                name="EventModal"
                component={EventModal}
                options={{
                  // headerTitle: "Add Event",
                  headerTitleStyle: {
                    fontSize: 18,
                  },
                  headerTitleAlign: "center",
                  headerShadowVisible: false,
                  headerShown: true,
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
                          onPress={() => navigationRef.current?.goBack()}
                        />
                      </HeaderButtons>
                    )
                  },
                }}
              />
            </Stack.Group>

            {/* <Stack.Screen name="Help" component={Screens.HelpSceen} /> */}
          </>
        ) : (
          <>
            <Stack.Screen name="Login" component={Screens.LoginScreen} />
            <Stack.Screen name="Register" component={Screens.RegisterScreen} />
            <Stack.Screen name="ForgotStep1" component={Screens.ForgotStep1Screen} />
            <Stack.Screen name="ForgotStep2" component={Screens.ForgotStep2Screen} />
          </>
        )}
        {/* @demo remove-block-end */}
        {/** 🔥 Your screens go here */}
        {/* IGNITE_GENERATOR_ANCHOR_APP_STACK_SCREENS */}
      </Stack.Navigator>
    </SafeAreaProvider>
  )
})

// export interface NavigationProps
//   extends Partial<React.ComponentProps<typeof NavigationContainer>> {}

export type NavigationProps = Partial<NavigationContainerProps> & AppStackProps

export const AppNavigator = observer(function AppNavigator(props: NavigationProps) {
  const colorScheme = useColorScheme()

  useBackButtonHandler((routeName) => exitRoutes.includes(routeName))

  return (
    <NavigationContainer
      independent={true}
      ref={navigationRef}
      // theme={colorScheme === "light" ? DefaultTheme : DarkTheme}
      {...props}
    >
      <AppStack />
    </NavigationContainer>
  )
})
