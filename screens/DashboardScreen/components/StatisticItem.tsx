import { MaterialCommunityIcons } from "@expo/vector-icons"
import React from "react"
import { StyleSheet, View } from "react-native"
import { Dimensions } from "react-native"
import { Text } from "../../../components"
import { typography } from "../../../theme"
import Colors from "../../../constants/Colors"

const screenHeight = 800
const screenWidth = Dimensions.get("window").width
const elementHeight = screenHeight * 0.075
const elementWidth = screenWidth * 0.455
const iconHeight = (elementHeight * 2) / 3
const marginLeft = elementWidth * 0.0534

interface StatisticItemProps {
  titleText?: string
  unitText?: string
  iconComponent?: any
  iconName?: string
  count?: string
}

export function StatisticItem(props: StatisticItemProps) {
  const { titleText, unitText, iconComponent, iconName, count } = props

  const IconComponent = iconComponent ?? MaterialCommunityIcons
  return (
    <View
      style={{
        width: elementWidth,
        height: elementHeight,
        backgroundColor: "#FFFFFF",
        alignItems: "center",
        borderRadius: 5,
        flexDirection: "row",
        justifyContent: "space-between",
        // ...Colors.boxShadow,
      }}
    >
      <View style={{ width: "35%" }}>
        <View
          style={{
            width: iconHeight,
            height: iconHeight,
            backgroundColor: "#FDCEDF",
            borderRadius: iconHeight / 2,
            marginLeft: marginLeft,
            ...styles.icon,
          }}
        >
          <IconComponent name={iconName} size={iconHeight / 2} color="#EE4235" />
        </View>
      </View>

      <View
        style={{
          width: "60%",
          justifyContent: "space-around",
          flexDirection: "column",
        }}
      >
        <View style={{ flexDirection: "row", justifyContent: "flex-start" }}>
          <Text
            text={count}
            style={{
              fontFamily: typography.fonts.inter.normal,
              fontWeight: "700",
              fontSize: 22,
              color: "#EE4235",
            }}
          />
          <Text
            text={unitText}
            style={{
              fontFamily: typography.fonts.inter.normal,
              fontWeight: "400",
              fontSize: 12,
              color: "#8A8D93",
              marginLeft: 10,
            }}
          />
        </View>
        <Text
          text={titleText}
          style={{
            fontFamily: typography.fonts.inter.normal,
            fontWeight: "500",
            fontSize: 14,
            color: "#333333",
            lineHeight: 14,
          }}
        />
      </View>
    </View>
  )
}

const styles = StyleSheet.create({
  icon: {
    justifyContent: "center",
    alignItems: "center",
  },
})
