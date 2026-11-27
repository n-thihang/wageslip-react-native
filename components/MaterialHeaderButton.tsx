import { HeaderButton } from "react-navigation-header-buttons"
import React from "react"
import { StyleSheet, View } from "react-native"

export const MaterialHeaderButton = (props: any) => (
  <View style={styles.container}>
    <HeaderButton
      // IconComponent={Ionicons}
      // iconSize={25}
      // color="white"
      {...props}
    />
  </View>
)

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    // marginLeft: -10,
  },
})
