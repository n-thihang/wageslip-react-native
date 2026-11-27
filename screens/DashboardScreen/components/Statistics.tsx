import React, { useEffect } from "react"
import { StyleSheet, View } from "react-native"
import { Text } from "../../../components"
import { typography } from "../../../theme"
import { Dimensions } from "react-native"
import { StatisticItem } from "./StatisticItem"
import { getStatistics } from "../../../services/api"
import { StatisticsType } from "../../../types/Statistics.type"
import { headerStyle } from "./../../../constants/TextStyles"
import { useIsFocused } from "@react-navigation/native"

const screenHeight = Dimensions.get("window").height

export function Statistics(props: any) {
  const [statistics, setStatistic] = React.useState<StatisticsType | null | undefined>()
  const isFocused = useIsFocused()
  useEffect(() => {
    if (!isFocused) return
    getStatistics({ authToken: props.authToken }).then((res) => {
      setStatistic(res)
    })
  }, [isFocused])
  // if (!statistics) return null

  return (
    <View style={{ width: "100%", marginTop: 20 }}>
      <Text text="Statistics" style={{ ...styles.headerText, marginBottom: 5 }}></Text>
      <Text text="Paid holiday" style={styles.subHeaderText}></Text>
      <View
        style={{
          flexDirection: "row",
          justifyContent: "space-between",
          marginBottom: 10,
          marginTop: 10,
        }}
      >
        <StatisticItem
          iconComponent={null}
          iconName={"calendar-month-outline"}
          count={statistics?.LastMonth?.toString() ?? "00"}
          titleText={"Last month"}
          unitText={"day(s)"}
        />
        <StatisticItem
          iconComponent={null}
          iconName={"timer-sand-paused"}
          count={statistics?.Used?.toString() ?? "00"}
          titleText={"Used"}
          unitText={"day(s)"}
        />
      </View>
      <Text text="Application" style={{ ...styles.subHeaderText, marginTop: 4 }}></Text>
      <View
        style={{
          flexDirection: "row",
          justifyContent: "space-between",
          marginBottom: screenHeight * 0.02,
          marginTop: 10,
        }}
      >
        <StatisticItem
          titleText={"Day off"}
          unitText={"day(s)"}
          iconComponent={null}
          iconName={"view-day-outline"}
          count={statistics?.DayOff?.toString() ?? "00"}
        />
        <StatisticItem
          titleText={"Going out"}
          unitText={"hour(s)"}
          iconComponent={null}
          iconName={"border-outside"}
          count={statistics?.GoOut?.toString() ?? "00"}
        />
      </View>

      <View style={{ flexDirection: "row", justifyContent: "space-between" }}>
        <StatisticItem
          titleText={"Over time"}
          unitText={"hours(s)"}
          iconComponent={null}
          iconName={"clock-time-seven-outline"}
          count={statistics?.OverTime?.toString() ?? "00"}
        />
        <StatisticItem
          titleText={"Menstrual"}
          unitText={"hours(s)"}
          iconComponent={null}
          iconName={"water-outline"}
          count={statistics?.Menstrual?.toString() ?? "00"}
        />
      </View>
    </View>
  )
}

const styles = StyleSheet.create({
  headerText: {
    ...headerStyle,
  },
  subHeaderText: {
    fontFamily: typography.fonts.inter.normal,
    fontSize: 14,
    fontWeight: "600",
    color: "#8A8D93",
    lineHeight: 16,
  },
})
