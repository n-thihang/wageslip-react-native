import { StyleSheet, Text, TouchableOpacity, View, ViewStyle } from "react-native"
import React from "react"
import Colors from "../../../constants/Colors"
import { typography } from "../../../theme"

const MenuItem = (props: any) => {
  const { title, iconName, IconComponent, label, onPress } = props
  const ContainerComponent: any = onPress ? TouchableOpacity : View
  return (
    <ContainerComponent onPress={onPress}>
      <View
        // key={props.key}
        style={{
          paddingVertical: 12,
        }}
      >
        <View style={{ flexDirection: "column" }}>
          <View style={{ flexDirection: "row", alignItems: "center" }}>
            <IconComponent
              name={iconName}
              size={20}
              color={Colors.primary}
              style={{ marginRight: 10 }}
            />
            <Text
              style={{
                color: Colors.black,
                fontFamily: typography.fonts.inter.normal,
                fontSize: 12,
                fontStyle: "normal",
                fontWeight: "400",
                lineHeight: 16,
              }}
            >
              {label}
            </Text>
          </View>
        </View>
      </View>
    </ContainerComponent>
  )
}

export default MenuItem

const styles = StyleSheet.create({})
