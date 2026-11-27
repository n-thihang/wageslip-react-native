import { StyleSheet, Text, TouchableOpacity, View } from "react-native"
import React, { useState } from "react"
import MenuItem from "./MenuItem"
import { MaterialCommunityIcons } from "@expo/vector-icons"
export default function Dropdown(props: any) {
  const { dropdownItem } = props
  const [open, setOpen] = useState(false)
  return (
    <>
      <TouchableOpacity
        onPress={() => {
          setOpen(!open)
        }}
        style={{
          flexDirection: "row",
          justifyContent: "space-between",
          backgroundColor: "#fff",
          alignItems: "center",
          paddingLeft: 15,
        }}
      >
        <MenuItem {...dropdownItem} />
        {open ? (
          <MaterialCommunityIcons
            name="chevron-up"
            size={20}
            color="#8A8D93"
            style={{ marginRight: 12 }}
            onPress={() => setOpen(!open)}
          />
        ) : (
          <MaterialCommunityIcons
            name="chevron-down"
            size={20}
            color="#8A8D93"
            style={{ marginRight: 12 }}
            onPress={() => setOpen(!open)}
          />
        )}
      </TouchableOpacity>
      {open && <View style={{ ...styles.hr }} />}
      {open &&
        dropdownItem?.items?.map((item: any, index: number) => {
          return (
            <View key={index} style={{ paddingLeft: 15 }}>
              {index !== 0 && <View style={{ ...styles.hr, marginLeft: "7.5%" }} />}
              <MenuItem {...item} />
            </View>
          )
        })}
    </>
  )
}

const styles = StyleSheet.create({
  hr: {
    borderBottomColor: "#E0E0E0",
    borderBottomWidth: 1,
    width: "100%",
  },
})
