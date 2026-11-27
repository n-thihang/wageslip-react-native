import { Text } from "../components"
import React from "react"
import { View } from "react-native"
export const ApporovalScreen = (props: any) => {
  return (
    <View>
      <Text>{props.route?.params?.item ? JSON.stringify(props.route?.params?.item): "Approval"}</Text>
    </View>
  )
}
