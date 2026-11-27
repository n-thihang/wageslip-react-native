import React, { useState } from "react"
import { View, StyleSheet, TouchableOpacity, Image, TouchableWithoutFeedback } from "react-native"
import CustomDrawerItem from "./CustomDrawerItem"
import { CommonActions, DrawerActions, useLinkBuilder } from "@react-navigation/native"
import { LinearGradient } from "expo-linear-gradient"
import { EvilIcons, Feather, Ionicons, MaterialCommunityIcons } from "@expo/vector-icons"

export const Dropdown = ({
  drawerActiveTintColor,
  drawerInactiveTintColor,
  drawerActiveBackgroundColor,
  drawerInactiveBackgroundColor,
  descriptors,
  navigation,
  state,
  itemNames,
  buttonOptions,
  nameBtn,
  borderStyle,
}) => {
  const [open, setOpen] = useState(false)
  const buildLink = useLinkBuilder()

  const {
    title,
    drawerLabel,
    drawerIcon,
    drawerLabelStyle,
    drawerItemStyle,
    drawerAllowFontScaling,
  } = buttonOptions

  return (
    <>
      <View style={{ justifyContent: "center" }}>
        <View >
          <CustomDrawerItem
            label={drawerLabel !== undefined ? drawerLabel : title !== undefined ? title : nameBtn}
            icon={drawerIcon}
            focused={false}
            activeTintColor={drawerActiveTintColor}
            inactiveTintColor={drawerInactiveTintColor}
            activeBackgroundColor={drawerActiveBackgroundColor}
            inactiveBackgroundColor={drawerInactiveBackgroundColor}
            allowFontScaling={drawerAllowFontScaling}
            labelStyle={drawerLabelStyle}
            style={{ ...drawerItemStyle, ...styles.button }}
            onPress={() => setOpen(!open)}
          />
        </View>
        {open ? (
          <MaterialCommunityIcons
            name="chevron-up"
            size={20}
            color="#8A8D93"
            style={{ position: "absolute", right: "8.5%" }}
            onPress={() => setOpen(!open)}
          />
        ) : (
          <MaterialCommunityIcons
            name="chevron-down"
            size={20}
            color="#8A8D93"
            style={{ position: "absolute", right: "8.5%" }}
            onPress={() => setOpen(!open)}
          />
        )}
      </View>
      {open &&
        state.routes.map((route: any, index: number) => {
          if (!itemNames.includes(route.name)) {
            return null
          }
          const focused = index === state.index

          const {
            title,
            drawerLabel,
            drawerIcon,
            drawerLabelStyle,
            drawerItemStyle,
            drawerAllowFontScaling,
          } = descriptors[route.key].options

          const onPress = () => {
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
          }

          const focusedStyle = focused ? borderStyle : {}
          return (
            <View key={index} style={styles.container}>
              {focused ? (
                <LinearGradient
                  colors={["#FF5722", "#EE4235"]}
                  start={{ x: 0, y: 0 }}
                  end={{ x: 1, y: 0 }}
                  style={styles.linearContainer}
                >
                  <CustomDrawerItem
                    label={
                      drawerLabel !== undefined
                        ? drawerLabel
                        : title !== undefined
                        ? title
                        : route.name
                    }
                    icon={drawerIcon}
                    focused={focused}
                    activeTintColor={drawerActiveTintColor}
                    inactiveTintColor={drawerInactiveTintColor}
                    activeBackgroundColor={drawerActiveBackgroundColor}
                    inactiveBackgroundColor={drawerInactiveBackgroundColor}
                    allowFontScaling={drawerAllowFontScaling}
                    labelStyle={drawerLabelStyle}
                    style={{
                      ...drawerItemStyle,
                      ...focusedStyle,
                    }}
                    to={buildLink(route.name, route.params)}
                    onPress={onPress}
                  />
                </LinearGradient>
              ) : (
                <CustomDrawerItem
                  label={
                    drawerLabel !== undefined
                      ? drawerLabel
                      : title !== undefined
                      ? title
                      : route.name
                  }
                  icon={drawerIcon}
                  focused={focused}
                  activeTintColor={drawerActiveTintColor}
                  inactiveTintColor={drawerInactiveTintColor}
                  activeBackgroundColor={drawerActiveBackgroundColor}
                  inactiveBackgroundColor={drawerInactiveBackgroundColor}
                  allowFontScaling={drawerAllowFontScaling}
                  labelStyle={drawerLabelStyle}
                  style={{
                    ...drawerItemStyle,
                  }}
                  to={buildLink(route.name, route.params)}
                  onPress={onPress}
                />
              )}
            </View>
          )
        })}
    </>
  )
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
    paddingVertical: 0,
    width: "96%",
  },
  container: {
    // marginBottom: 20,
  },
  button: {
    // marginBottom: 20,
  },
})
