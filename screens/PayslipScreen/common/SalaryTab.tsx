import { StyleSheet, Text, TextStyle, View, ViewStyle } from "react-native"
import React from "react"
import { SalaryType } from "../../../types/Payslip.types"
import Colors from "../../../constants/Colors"
import { typography } from "../../../theme"
import { Screen } from "../../../components"
import { useSafeAreaInsets } from "react-native-safe-area-context"

type Props = {
  data: SalaryType | null
}

const SlaryTab = (props: Props) => {
  const { data } = props
  const salary: SalaryType = data || ({} as SalaryType)
  const total = data
    ? salary.BasicSalary + salary.Allowance - salary.SubsidyDeductionTotal - salary.InsuranceTotal
    : "?"
  const otherAllowance = data
    ? salary.Allowance -
      salary.Title -
      salary.Japanese -
      salary.English -
      salary.ChiefAccountantCerificate -
      salary.SalesMarketing
    : "?"
  const otherAjustment = data
    ? salary.SubsidyDeductionTotal -
      salary.SubsidyOT -
      salary.DeductionOther -
      salary.AdjustmentTaxableFee -
      salary.AdjustmentNonTaxable
    : "?"
  const PIT = data
    ? salary.InsuranceTotal -
      salary.SocialInsurance -
      salary.HealthInsurance -
      salary.UnEmpInsurance -
      salary.TradeUnionFee
    : "?"
  const insets = useSafeAreaInsets()

  return (
    <Screen
      preset="scroll"
      style={{ paddingBottom: insets.bottom, backgroundColor: "#f3f4f5", paddingHorizontal: 10 }}
    >
      <View
        style={{
          // paddingHorizontal: 10,
          // paddingVertical: 10,
          backgroundColor: Colors.background,
          borderRadius: 5,
          marginBottom: 10,
        }}
      >
        <View style={styles.container}>
          <HeaderRowComponent
            title={"1. Basic salary"}
            value={salary.BasicSalary ?? "?"}
            containerStyle={{ marginTop: 10 }}
          />
          <RowComponent title={"Basic salary"} value={salary.BasicSalary ?? "?"} />
        </View>

        <View style={styles.container}>
          <HeaderRowComponent title={"2. Allowances"} value={salary.Allowance ?? "?"} />
          <RowComponent title={"Title"} value={salary.Title ?? "?"} />
          <RowComponent title={"Japanese"} value={salary.Japanese ?? "?"} />
          <RowComponent title={"English"} value={salary.English ?? "?"} />
          <RowComponent
            title={"Chief Accountant certificate"}
            value={salary.ChiefAccountantCerificate ?? "?"}
          />
          <RowComponent title={"Sales/Marketing"} value={salary.SalesMarketing ?? "?"} />
          <RowComponent title={"Others"} value={salary.Allowance ?? "?"} />
        </View>

        <View style={styles.container}>
          <HeaderRowComponent
            title={"3. Subsidy & Deduction"}
            value={salary.SubsidyDeductionTotal ?? "?"}
          />
          <RowComponent title={"Subsidy"} value={""} titleStyle={{ ...styles.title }} />
          <RowComponent title={" Gas"} value={0 ?? "?"} />
          <RowComponent title={" Lunch"} value={0 ?? "?"} />
          <RowComponent
            title={" OT"}
            value={salary.SubsidyOT ?? "?"}
            titleStyle={{ marginBottom: 10 }}
          />

          <RowComponent title={"Deduction"} value={""} titleStyle={{ ...styles.title }} />
          <RowComponent title={" Gas & Lunch"} value={0 ?? "?"} />
          <RowComponent
            title={" Others"}
            value={salary.DeductionOther ?? "?"}
            titleStyle={{ marginBottom: 10 }}
          />

          <RowComponent title={"Adjustment"} value={""} titleStyle={{ ...styles.title }} />
          <RowComponent title={" Taxable"} value={salary.AdjustmentTaxableFee ?? "?"} />
          <RowComponent title={" Non-Taxable"} value={salary.AdjustmentNonTaxable ?? "?"} />
          <RowComponent title={" Others"} value={otherAjustment ?? "?"} />
        </View>

        <View style={styles.container}>
          <HeaderRowComponent
            title={"4. Insurances, Trade union & Tax"}
            value={salary.InsuranceTotal ?? "?"}
            subtitleStyle={{ color: Colors.primary }}
          />
          <RowComponent title={"Social insurance"} value={salary.SocialInsurance ?? "?"} />
          <RowComponent title={"Health insurance"} value={salary.HealthInsurance ?? "?"} />

          <RowComponent title={"Unemployment Insurance"} value={salary.UnEmpInsurance ?? "?"} />
          <RowComponent title={"Trade union fee"} value={salary.TradeUnionFee ?? "?"} />
          <RowComponent title={"PIT"} value={PIT ?? "?"} />
        </View>

        <View style={styles.container}>
          <HeaderRowComponent
            title={"5. Total"}
            value={total ?? "?"}
            subtitleStyle={{ color: "#0D6EFD" }}
          />
          <RowComponent title={"OT (hours)"} value={""} titleStyle={{ ...styles.title }} />
          <RowComponent title={" Day "} value={salary.OT ?? "?"} />
          <RowComponent
            title={" Night"}
            value={salary.OTN ?? "?"}
            titleStyle={{ marginBottom: 10 }}
          />

          <RowComponent title={"OT (hours)"} value={""} titleStyle={{ ...styles.title }} />
          <RowComponent title={" Day "} value={salary.HOT ?? "?"} />
          <RowComponent
            title={" Night"}
            value={salary.HOTN ?? "?"}
            titleStyle={{ marginBottom: 10 }}
          />

          <RowComponent title={"OT (hours)"} value={""} titleStyle={{ ...styles.title }} />
          <RowComponent title={" Day "} value={salary.NHOT ?? "?"} />
          <RowComponent
            title={" Night"}
            value={salary.NHOTN ?? "?"}
            titleStyle={{ marginBottom: 10 }}
          />

          <RowComponent title={"OT (hours)"} value={""} titleStyle={{ ...styles.title }} />
          <RowComponent title={" Paid"} value={salary.Paid ?? "?"} />
          <RowComponent title={" UnPaid"} value={salary.UnPaid ?? "?"} />
          <RowComponent
            title={" Others"}
            value={salary.HolidayOther ?? "?"}
            titleStyle={{ marginBottom: 10 }}
          />

          <RowComponent
            title={"Late (hours)"}
            value={salary.LateHours ?? "?"}
            titleStyle={{ ...styles.title }}
          />
          <RowComponent
            title={"Going out (hours)"}
            value={salary.GoOutHours ?? "?"}
            titleStyle={{ ...styles.title }}
          />
          <RowComponent
            title={"Early (hours)"}
            value={salary.EarlyHours ?? "?"}
            titleStyle={{ ...styles.title }}
          />
          <RowComponent
            title={"Menstrual (hours)"}
            value={salary.MenstruationLeave ?? "?"}
            titleStyle={{ ...styles.title }}
          />
        </View>
        <View style={styles.container}>
          <HeaderRowComponent title={"Remarks"} value={"" ?? "?"} />
          <RowComponent title={"Operation days"} value={salary.OperationDays ?? "?"} />
          <RowComponent title={"PIT exemption"} value={salary.PITExemptionIncome ?? "?"} />
          <RowComponent
            title={"Paid holiday remainder"}
            value={salary.PaidHolidayRemainder ?? "?"}
          />
        </View>
      </View>
    </Screen>
  )
}

export default SlaryTab

const styles = StyleSheet.create({
  headerTitle: {
    color: Colors.black,
    fontFamily: typography.fonts.inter.normal,
    fontSize: 16,
    fontWeight: "500",
    lineHeight: 16,
  },
  title: {
    color: Colors.grey,
    fontFamily: typography.fonts.inter.normal,
    fontSize: 14,
    fontWeight: "700",
    lineHeight: 14,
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
  container: {
    // paddingBottom: 10,
    borderBottomWidth: 1,
    borderBottomColor: "#E0E0E0",
    marginBottom: 10,
    backgroundColor: Colors.white,
    paddingHorizontal: 10,
    borderRadius: 5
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
    <View
      style={[{ ...styles.line, marginBottom: 15, marginTop: 10, width: "100%" }, containerStyle]}
    >
      <Text style={[styles.headerTitle, titleStyle, { width: "70%" }]} numberOfLines={2}>
        {title}
      </Text>
      <Text style={[{ ...styles.headerTitle, fontWeight: "600" }, subtitleStyle]} numberOfLines={1}>
        {new Intl.NumberFormat().format(value)}
      </Text>
    </View>
  )
}

interface RowComponentProps {
  title:String,
  value : String | number
  titleStyle?: TextStyle
  subtitleStyle?:TextStyle
}
const RowComponent : React.FC<RowComponentProps> = ({ title, value, titleStyle = {}, subtitleStyle = {} }) => {
  return (
    <View style={{ ...styles.line, marginBottom: 10 }}>
      <Text style={[styles.subTitle, titleStyle]}>{title}</Text>
      <Text style={[{ ...styles.subTitle, fontWeight: "600" }, subtitleStyle]}>
        {value !== "" ? new Intl.NumberFormat().format(value as number) : ""}
      </Text>
    </View>
  )
}
