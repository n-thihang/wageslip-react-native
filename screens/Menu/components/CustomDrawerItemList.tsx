import {
  CommonActions,
  DrawerActions,
  DrawerNavigationState,
  ParamListBase,
  useLinkBuilder,
} from "@react-navigation/native"
import * as React from "react"

import type {
  DrawerDescriptorMap,
  DrawerNavigationHelpers,
} from "@react-navigation/drawer/lib/typescript/src/types"
import CustomDrawerItem from "./CustomDrawerItem"
import { CustomHeaderLine } from "../../../components/CustomHeaderLine"
import { LinearGradient } from "expo-linear-gradient"
import { View, StyleSheet, TouchableOpacity, TouchableWithoutFeedback } from "react-native"
import { Button } from "../../../components/Button"
import { Dropdown } from "./Dropdown"
import { typography } from "../../../theme/typography"
import { useNavigation } from "expo-router"

type Props = {
  state: DrawerNavigationState<ParamListBase>
  navigation: DrawerNavigationHelpers
  descriptors: DrawerDescriptorMap
  headerTitles: any
  ignoreScreens: any
  dropdowns: any
  withoutMenuScreens: any
}

/**
 * Component that renders the navigation list in the drawer.
 */
export const CustomDrawerItemList = ({
  state,
  navigation,
  descriptors,
  headerTitles,
  ignoreScreens,
  dropdowns,
  withoutMenuScreens,
}: Props) => {
  const buildLink = useLinkBuilder()

  const focusedRoute = state.routes[state.index]
  const focusedDescriptor = descriptors[focusedRoute.key]
  const focusedOptions = focusedDescriptor.options

  const {
    drawerActiveTintColor,
    drawerInactiveTintColor,
    drawerActiveBackgroundColor,
    drawerInactiveBackgroundColor,
  } = focusedOptions

  return state.routes.map((route, i) => {
    const focused = i === state.index
    const headerTitle = headerTitles[route.name]?.value

    if (ignoreScreens.includes(route.name)) {
      return null
    }
    const navigator = useNavigation()

    const onPress = () => {
      if (!withoutMenuScreens[route.name]) {
        const event = navigation.emit({
          type: "drawerItemPress",
          target: route.key,
          canPreventDefault: true,
        })

        if (!event.defaultPrevented) {
          navigation.dispatch({
            ...(focused
              ? DrawerActions.closeDrawer()
              : CommonActions.navigate({
                  name: route.name,
                  merge: true,
                })),
            target: state.key,
          })
        }
      } else {
        navigator.navigate(withoutMenuScreens[route.name].value)
      }
    }

    const {
      title,
      drawerLabel,
      drawerIcon,
      drawerLabelStyle,
      drawerItemStyle,
      drawerAllowFontScaling,
    } = descriptors[route.key].options

    const borderStyle = { borderRadius: 0, borderTopRightRadius: 25, borderBottomRightRadius: 25 }

    const focusedStyle = focused ? borderStyle : {}

    if (dropdowns[route.name]) {
      return (
        <View key={i}>
          {headerTitle && (
            <CustomHeaderLine
              text={headerTitle}
              styleLine={styles.styleLine}
              styleText={styles.styleText}
              headerContainer={styles.headerContainer}
            />
          )}
          <View>
            <Dropdown
              drawerActiveTintColor={drawerActiveTintColor}
              drawerInactiveTintColor={drawerInactiveTintColor}
              drawerActiveBackgroundColor={drawerActiveBackgroundColor}
              drawerInactiveBackgroundColor={drawerInactiveBackgroundColor}
              descriptors={descriptors}
              navigation={navigation}
              state={state}
              itemNames={dropdowns[route.name]}
              buttonOptions={descriptors[route.key].options}
              nameBtn={route.name}
              borderStyle={borderStyle}
            />
          </View>
        </View>
      )
    }
    return (
      <View key={i}>
        {headerTitle && (
          <CustomHeaderLine
            text={headerTitle}
            styleLine={styles.styleLine}
            styleText={styles.styleText}
            headerContainer={styles.headerContainer}
          />
        )}
        <View key={route.name} style={styles.container}>
          {focused ? (
            <LinearGradient
              colors={["#FF5722", "#EE4235"]}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 0 }}
              style={styles.linearContainer}
            >
              <CustomDrawerItem
                label={
                  drawerLabel !== undefined ? drawerLabel : title !== undefined ? title : route.name
                }
                icon={drawerIcon}
                focused={focused}
                activeTintColor={drawerActiveTintColor}
                inactiveTintColor={drawerInactiveTintColor}
                activeBackgroundColor={drawerActiveBackgroundColor}
                inactiveBackgroundColor={drawerInactiveBackgroundColor}
                allowFontScaling={drawerAllowFontScaling}
                labelStyle={drawerLabelStyle}
                style={[drawerItemStyle, focusedStyle]}
                to={buildLink(route.name, route.params)}
                onPress={onPress}
              />
            </LinearGradient>
          ) : (
            <CustomDrawerItem
              label={
                drawerLabel !== undefined ? drawerLabel : title !== undefined ? title : route.name
              }
              icon={drawerIcon}
              focused={focused}
              activeTintColor={drawerActiveTintColor}
              inactiveTintColor={drawerInactiveTintColor}
              activeBackgroundColor={drawerActiveBackgroundColor}
              inactiveBackgroundColor={drawerInactiveBackgroundColor}
              allowFontScaling={drawerAllowFontScaling}
              labelStyle={drawerLabelStyle}
              style={drawerItemStyle}
              to={buildLink(route.name, route.params)}
              onPress={onPress}
            />
          )}
        </View>
      </View>
    )
  }) as React.ReactNode as React.ReactElement
}

const styles = StyleSheet.create({
  linearContainer: {
    borderRadius: 0,
    borderTopRightRadius: 25,
    borderBottomRightRadius: 25,
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 10.199999809265137,
    },
    shadowOpacity: 0.07,
    shadowRadius: 25.5,
    elevation: 5,
    padding: 0,
    width: "96%",
  },
  headerContainer: {
    marginVertical: 10,
  },
  container: {
    // marginBottom: 20,
  },
  styleLine: {
    borderBottomColor: "#8A8D93",
  },
  styleText: {
    color: "#8A8D93",
    fontFamily: typography.fonts.inter.normal,
    fontSize: 12,
    fontWeight: "500",

    fontStyle: "normal",
  },
})
