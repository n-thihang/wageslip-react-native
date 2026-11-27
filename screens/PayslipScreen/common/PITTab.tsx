import { StyleSheet, Text, View } from "react-native"
import React from "react"
import { PITType } from "../../../types/Payslip.types"
import Colors from "../../../constants/Colors"
import { typography } from "../../../theme"

type Props = {
  data: PITType
}

const PITTab = (props: Props) => {
  const { data } = props
  const pit = data || ({} as PITType)
  return (
    <View style={{ flex: 1, backgroundColor: "#f3f4f5", paddingHorizontal: 10 }}>
      <View
        style={{ paddingHorizontal: 10, backgroundColor: "#fff", borderRadius: 5, paddingTop: 10 }}
      >
        <Text style={{ marginBottom: 20 }}>
          {"Please be informed that company has already finalized PIT of your income in " +
            pit.YY +
            " as follows:"}
        </Text>
        <RowComponent title={"Taxable income"} value={pit.Taxableincome ?? "?"} />
        <RowComponent title={"Insurance"} value={pit.Insurance ?? "?"} />
        <RowComponent title={"Deducted PIT"} value={pit.DeductedPIT ?? "?"} />
        <RowComponent title={"Payable PIT"} value={pit.PayPIT ?? "?"} />
        <RowComponent
          title={"PIT refund after finalization " + pit.YY}
          value={pit.Balance ?? "?"}
        />
        <RowComponent title={"Others"} value={pit.OtherAdjust ?? "?"} />
        <RowComponent
          title={"Total amount of PIT Refund"}
          value={pit.Total ?? "?"}
          subtitleStyle={{ color: "#0D6EFD" }}
        />
      </View>
    </View>
  )
}

export default PITTab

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
const HeaderRowComponent = ({
  title,
  value,
  containerStyle = {},
  titleStyle = {},
  subtitleStyle = {},
}) => {
  return (
    <View style={[{ ...styles.line, marginBottom: 15, marginTop: 20 }, containerStyle]}>
      <Text style={[styles.headerTitle, titleStyle]}>{title}</Text>
      <Text style={[{ ...styles.headerTitle, fontWeight: "600" }, subtitleStyle]}>{value}</Text>
    </View>
  )
}

const RowComponent = ({ title, value, titleStyle = {}, subtitleStyle = {} }) => {
  return (
    <View style={{ ...styles.line, marginBottom: 10 }}>
      <Text style={[styles.subTitle, titleStyle]}>{title}</Text>
      <Text style={[{ ...styles.subTitle, fontWeight: "600" }, subtitleStyle]}>{!isNaN(value) ? new Intl.NumberFormat().format(value) : value}</Text>
    </View>
  )
}
