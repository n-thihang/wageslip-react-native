import React from "react"
import { View, StyleSheet } from "react-native"
import { Feather } from "@expo/vector-icons"
import { Text } from "../../../components"

export const MenuItem = (props: any) => {
  const Icon = props.iconPack ?? Feather
  return (
    <View style={{ ...styles.menuItemContainer, ...props.styleMenuContainer }}>
      <Icon name={props.iconName} style={{ ...styles.menuIcon, ...props.styleIcon }} size={20} />
      {props.text && <Text style={styles.menuItemText}>{props.text}</Text>}
      {props.children}
    </View>
  )
}

const styles = StyleSheet.create({
  menuItemContainer: {
    flexDirection: "row",
    padding: 10,
    alignItems: "center",
  },
  menuIcon: {
    marginRight: 20,
  },
  menuItemText: {
    flex: 1,
    letterSpacing: 0.3,
  },
})
