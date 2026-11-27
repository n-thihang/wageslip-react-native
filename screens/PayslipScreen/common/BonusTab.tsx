import { StyleSheet, Text, View } from "react-native"
import React from "react"
import { BonusType } from "../../../types/Payslip.types"
import Colors from "../../../constants/Colors"
import { typography } from "../../../theme"

type Props = {
  data: BonusType
}

const BonusTab = (props: Props) => {
  const { data } = props
  const bonus: BonusType = data || ({} as BonusType)
  return (
    <View style={{flex:1,paddingHorizontal:10,marginBottom:10}}>
      <View style={{ paddingHorizontal: 10,backgroundColor:"#fff",borderRadius:5,paddingTop: 10 }}>
        <RowComponent title={"Rank"} value={bonus.Rank ?? "?"} />
        <RowComponent
          title={"Number of working months"}
          value={bonus.MonthWrk + " month(s)" ?? "?"}
        />
        <RowComponent title={"GROSS"} value={bonus.Bonus ?? "?"} />
        <RowComponent title={"PIT"} value={"(" + bonus.Tax + ")" ?? "?"} subtitleStyle={{ color: Colors.primary }}/>
        <RowComponent title={"NET"} value={bonus.Net ?? "?"} subtitleStyle={{ color: "#1E88E5" }} />
      </View>
    </View>
  )
}

export default BonusTab

const styles = StyleSheet.create({
  headerTitle: {
    color: Colors.black,
    fontFamily: typography.fonts.inter.normal,
    fontSize: 18,
    fontWeight: "500",
    lineHeight: 18,
  },
  title: {
    color: Colors.grey,
    fontFamily: typography.fonts.inter.normal,
    fontSize: 16,
    fontWeight: "700",
    lineHeight: 16,
  },
  subTitle: {
    color: Colors.grey,
    fontFamily: typography.fonts.inter.normal,
    fontWeight: "400",
    fontSize: 14,
    lineHeight: 14,
  },
  line: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
})

const HeaderRowComponent = ({ title, value, containerStyle = {} }) => {
  return (
    <View style={[{ ...styles.line, marginBottom: 15, marginTop: 20 }, containerStyle]}>
      <Text style={styles.headerTitle}>{title}</Text>
      <Text style={{ ...styles.headerTitle, fontWeight: "600" }}>{value}</Text>
    </View>
  )
}

const RowComponent = ({ title, value, titleStyle = {}, subtitleStyle = {} }) => {
  return (
    <View style={{ ...styles.line, marginBottom: 10 }}>
      <Text style={[styles.subTitle, titleStyle]}>{title}</Text>
      <Text style={[{ ...styles.subTitle, fontWeight: "600" }, subtitleStyle]}>{!isNaN(value) ? new Intl.NumberFormat().format(value) : value} </Text>
    </View>
  )
}
