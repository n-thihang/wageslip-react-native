import React from "react"
import { View, StyleSheet } from "react-native"
import { Text } from "./Text"
export const CustomHeaderLine = (props: any) => {
  return (
    <View style={{...styles.headerContainer, ...props.headerContainer}}>
      {/* <View style={{ ...styles.hr, width: "20%", marginRight: 10, ...props.styleLine }} ></View> */}
      <Text text={props.text} style={props.styleText}>HOME</Text>
      {/* <Text style={{ ...styles.hr, marginLeft: 10, ...props.styleLine }} ></Text> */}
    </View>
  )
}

const styles = StyleSheet.create({
  headerContainer: {
    width: "90%",
    marginHorizontal: 10,
    flexDirection: "row",
  },
  hr: {
    alignItems: "center",
    borderBottomColor: "black",
    borderBottomWidth: 1,
    height: "50%",
    justifyContent: "center",
    width: "100%",
  },
})
