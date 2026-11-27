import React, { useState } from "react"
import { Platform, StyleSheet, View } from "react-native"
import {
  Feather,
  FontAwesome,
  Ionicons,
  MaterialCommunityIcons,
  MaterialIcons,
} from "@expo/vector-icons"
import { DashboardScreen } from "../DashboardScreen/DashboardScreen"
import { UserMenu } from "./components/UserMenu"
import { CustomDrawerContent } from "./components/CustomDrawerContent"
import { AnnouncementScreen } from "../AnnouncementScreen/AnnouncementScreen"
import { ApporovalScreen } from "../ApporovalScreen"
import { HeaderButtons, Item } from "react-navigation-header-buttons"
import { DrawerActions } from "@react-navigation/native"
import { HelpScreen } from "../Help/HelpScreen"
import { CheckTimesheetScreen } from "../CheckTimesheetScreen"
import { CheckApplicationScreen } from "../CheckApplication/CheckApplicationScreen"
import { ApproovalFlowScreen } from "../ApprovalFlowScreen"
import { createDrawerNavigator } from "@react-navigation/drawer"
import { MaterialHeaderButton, Screen } from "../../components"
import { HeaderRight } from "./components/HeaderRight"
import { NotifyMenu } from "./Notify/NotifyMenu"
import TimeSheetNavigator from "../../navigators/TimeSheet/TimeSheetNavigator"
import { useStores } from "../../models"
import { AdminDashboardScreen } from "../DashboardScreen/AdminDashboardScreen"
import { PayslipScreen } from "../PayslipScreen/PayslipScreen"

const Drawer = createDrawerNavigator()

const missingFuncPostitions = ["Staff", "Senior Staff", "Sub-Leader", "Sub-Leader by project"]

export const MenuNavigatorScreen = (props: any) => {
  const {
    userStore: { Position },
  } = useStores()
  const [opened, setOpened] = useState(false)
  const [notifyOpened, setNotifyOpened] = useState(false)

  const onUserMenuBackdropPress = () => {
    setOpened(false)
  }

  const onUserMenuOptionSelect = (value: any) => {
    setOpened(false)
  }

  const onNotifyMenuBackdropPress = () => {
    setNotifyOpened(false)
  }

  const onNotifyMenuOptionSelect = (value: any) => {
    setNotifyOpened(false)
  }

  const [isOpenMenu, setIsOpenMenu] = useState(false)
  return (
    <>
      <Drawer.Navigator
        useLegacyImplementation={true}
        initialRouteName="Dashboard"
        drawerContent={(props) => <CustomDrawerContent {...props} />}
        screenOptions={{
          headerStyle: {
            ...Platform.select({
              android: {
                height: 70,
              },
            }),
            shadowColor: "#434343",
            // ...Colors.boxShadow,
            // shadowOpacity: 5,
            // elevation: 4
          },
          headerShadowVisible: true,

          headerRight: () => {
            return (
              <HeaderRight
                onUserPress={() => {
                  setOpened(!opened)
                }}
                onNotifyPress={() => {
                  setNotifyOpened(!notifyOpened)
                }}
              />
            )
          },
          headerLeft: () => {
            return (
              <>
                {!isOpenMenu ? (
                  <HeaderButtons HeaderButtonComponent={MaterialHeaderButton}>
                    <Item
                      title="menu"
                      iconSize={30}
                      iconName="menu"
                      color="#EE4235"
                      IconComponent={Feather}
                      onPress={() => {
                        props.navigation.dispatch(DrawerActions.toggleDrawer())
                      }}
                      style={[styles.iconMenu]}
                    />
                  </HeaderButtons>
                ) : (
                  <></>
                )}
              </>
            )
          },
          // headerTintColor: "#EE4235",
          headerTitle: "",
          drawerActiveBackgroundColor: "transparent",
          drawerActiveTintColor: "#FFFFFF",
          drawerInactiveTintColor: "#333333",
          drawerStyle: { width: 250 },
          drawerItemStyle: {
            padding: 0,
            margin: 0,
            justifyContent: "center",
          },
          drawerLabelStyle: {
            fontSize: 14,
            fontWeight: "500",
          },
          // headerBackgroundContainerStyle: {
          //   marginTop: 0,
          //   paddingTop: 0,
          // },
        }}
      >
        <Drawer.Group>
          <Drawer.Screen
            name="Dashboard"
            component={AdminDashboardScreen}
            options={{
              drawerIcon: ({ color, size }) => (
                <Feather name="home" color={color} size={20} style={styles.icon} />
              ),
            }}
          />

          <Drawer.Screen
            name="Payslip"
            component={PayslipScreen}
            options={{
              drawerIcon: ({ color, size }) => (
                <MaterialCommunityIcons
                  name="currency-usd"
                  color={color}
                  size={20}
                  style={styles.icon}
                />
              ),
            }}
          />

          <Drawer.Screen
            name="TimeSheet"
            component={TimeSheetNavigator}
            options={{
              drawerIcon: ({ color, size }) => (
                <MaterialCommunityIcons
                  name="calendar-clock-outline"
                  color={color}
                  size={20}
                  style={styles.icon}
                />
              ),
            }}
          />
          {!missingFuncPostitions.includes(Position) && (
            <Drawer.Screen
              name="Apporoval"
              component={ApporovalScreen}
              options={{
                drawerIcon: ({ color, size }) => (
                  <MaterialIcons name="approval" color={color} size={22} style={styles.icon} />
                ),
              }}
            />
          )}
          <Drawer.Screen
            name="Sent Application"
            // component={() => <></>}
            options={{
              drawerIcon: ({ color, size }) => (
                <MaterialCommunityIcons
                  name="application-outline"
                  color={color}
                  size={22}
                  style={styles.icon}
                />
              ),
            }}
          >
            {() => <></>}
          </Drawer.Screen>
          {!missingFuncPostitions.includes(Position) && (
            <Drawer.Group>
              {/* dropdown */}
              {/* picker */}
              <Drawer.Screen
                name="Ho Chi Minh"
                options={{
                  drawerIcon: ({ color, size }) => (
                    <MaterialCommunityIcons
                      name="office-building-outline"
                      color={color}
                      size={20}
                      style={styles.icon}
                    />
                  ),
                }}
              >
                {() => <></>}
              </Drawer.Screen>
              {/* screen items */}
              <Drawer.Screen
                name="HCM_CheckTimesheet"
                component={CheckTimesheetScreen}
                options={{
                  drawerIcon: ({ color, size }) => (
                    <MaterialCommunityIcons
                      name="calendar-check-outline"
                      color={color}
                      size={20}
                      style={styles.dropdownIcon}
                    />
                  ),
                  drawerLabel: "Check Timesheet",
                }}
              />
              <Drawer.Screen
                name="HCM_CheckApplication"
                component={CheckApplicationScreen}
                options={{
                  drawerIcon: ({ color, size }) => (
                    <MaterialCommunityIcons
                      name="file-check-outline"
                      color={color}
                      size={20}
                      style={styles.dropdownIcon}
                    />
                  ),
                  drawerLabel: "Check Application",
                }}
              />
              <Drawer.Screen
                name="HCM_ApprovalFlow"
                component={ApproovalFlowScreen}
                options={{
                  drawerIcon: ({ color, size }) => (
                    <MaterialCommunityIcons
                      name="file-check-outline"
                      color={color}
                      size={20}
                      style={styles.dropdownIcon}
                    />
                  ),
                  drawerLabel: "Approval Flow",
                }}
              />
              {/*  */}

              {/* dropdown */}
              {/* picker */}
              <Drawer.Screen
                name="Da Nang"
                options={{
                  drawerIcon: ({ color, size }) => (
                    <MaterialCommunityIcons
                      name="office-building-outline"
                      color={color}
                      size={20}
                      style={styles.icon}
                    />
                  ),
                }}
              >
                {() => <></>}
              </Drawer.Screen>
              {/* screen items */}
              <Drawer.Screen
                name="DN_CheckTimesheet"
                component={CheckTimesheetScreen}
                options={{
                  drawerIcon: ({ color, size }) => (
                    <MaterialCommunityIcons
                      name="calendar-check-outline"
                      color={color}
                      size={20}
                      style={styles.dropdownIcon}
                    />
                  ),
                  drawerLabel: "Check Timesheet",
                }}
              />
              <Drawer.Screen
                name="DN_CheckApplication"
                component={CheckApplicationScreen}
                options={{
                  drawerIcon: ({ color, size }) => (
                    <MaterialCommunityIcons
                      name="file-check-outline"
                      color={color}
                      size={20}
                      style={styles.dropdownIcon}
                    />
                  ),
                  drawerLabel: "Check Application",
                }}
              />
              <Drawer.Screen
                name="DN_ApprovalFlow"
                component={ApproovalFlowScreen}
                options={{
                  drawerIcon: ({ color, size }) => (
                    <MaterialCommunityIcons
                      name="elevator-down"
                      color={color}
                      size={20}
                      style={styles.dropdownIcon}
                    />
                  ),
                  drawerLabel: "Approval Flow",
                }}
              />
              {/*  */}

              {/* dropdown */}
              {/* picker */}
              <Drawer.Screen
                name="Ha Noi"
                options={{
                  drawerIcon: ({ color, size }) => (
                    <MaterialCommunityIcons
                      name="office-building-outline"
                      color={color}
                      size={20}
                      style={styles.icon}
                    />
                  ),
                }}
              >
                {() => <></>}
              </Drawer.Screen>

              {/* screen items */}
              <Drawer.Screen
                name="HN_CheckTimesheet"
                component={CheckTimesheetScreen}
                options={{
                  drawerIcon: ({ color, size }) => (
                    <MaterialCommunityIcons
                      name="calendar-check-outline"
                      color={color}
                      size={20}
                      style={styles.dropdownIcon}
                    />
                  ),
                  drawerLabel: "Check Timesheet",
                }}
              />
              <Drawer.Screen
                name="HN_CheckApplication"
                component={CheckApplicationScreen}
                options={{
                  drawerIcon: ({ color, size }) => (
                    <MaterialCommunityIcons
                      name="file-check-outline"
                      color={color}
                      size={20}
                      style={styles.dropdownIcon}
                    />
                  ),
                  drawerLabel: "Check Application",
                }}
              />
              <Drawer.Screen
                name="HN_ApprovalFlow"
                component={ApproovalFlowScreen}
                options={{
                  drawerIcon: ({ color, size }) => (
                    <MaterialCommunityIcons
                      name="elevator-down"
                      color={color}
                      size={20}
                      style={styles.dropdownIcon}
                    />
                  ),
                  drawerLabel: "Approval Flow",
                }}
              />
              {/*  */}

              <Drawer.Screen
                name="AnnouncementMenu"
                // component={(props: any) => <></>}
                options={{
                  drawerIcon: ({ color, size }) => (
                    <Feather name="speaker" color={color} size={20} style={styles.icon} />
                  ),
                  drawerLabel: "Announcement",
                }}
              >
                {() => <></>}
              </Drawer.Screen>

              <Drawer.Screen
                name="EventsMenu"
                // component={EventsScreen}
                options={{
                  drawerIcon: ({ color, size }) => (
                    <Ionicons name="star-outline" color={color} size={20} style={styles.icon} />
                  ),
                  title: "Events",
                }}
              >
                {() => <></>}
              </Drawer.Screen>
            </Drawer.Group>
          )}
        </Drawer.Group>
        <Drawer.Screen
          name="Help"
          component={HelpScreen}
          options={{
            drawerIcon: ({ color, size }) => (
              <MaterialCommunityIcons
                name="account-outline"
                color={color}
                size={20}
                style={styles.icon}
              />
            ),
          }}
        />
        {/* <Drawer.Screen
            name="Help"
            component={HelpScreen}
            options={{
              drawerIcon: ({ color, size }) => (
                <MaterialCommunityIcons name="account-outline" color={color} size={20} style={styles.icon} />
              ),
            }}
          />
          <Drawer.Screen
            name="RoomBooking"
            component={RoomBookingScreen}
            options={{
              drawerIcon: ({ color, size }) => (
                <MaterialCommunityIcons name="account-outline" color={color} size={20} style={styles.icon} />
              ),
            }}
          />
          {/* <Drawer.Screen
            name="Profile"
            component={ProfileScreen}
            options={{
              drawerIcon: ({ color, size }) => (
                <MaterialCommunityIcons name="account-outline" color={color} size={20} style={styles.icon} />
              ),
            }}
          />
          <Drawer.Screen
            name="ChangePassword"
            component={ChangePasswordScreen}
            options={{
              drawerIcon: ({ color, size }) => (
                <MaterialCommunityIcons name="account-outline" color={color} size={20} style={styles.icon} />
              ),
            }}
          /> */}
      </Drawer.Navigator>
      <UserMenu
        opened={opened}
        onBackdropPress={onUserMenuBackdropPress}
        onOptionSelect={onUserMenuOptionSelect}
      />
      <NotifyMenu
        opened={notifyOpened}
        onBackdropPress={onNotifyMenuBackdropPress}
        onOptionSelect={onNotifyMenuOptionSelect}
      />
    </>
  )
}

const styles = StyleSheet.create({
  icon: {
    marginRight: -15,
    padding: 0,
    marginLeft: 10,
  },
  dropdownIcon: {
    marginRight: -15,
    padding: 0,
    marginLeft: 20,
  },
  container: {
    alignItems: "center",
    justifyContent: "center",
  },

  iconMenu: {
    marginLeft: 20,
  },
})
