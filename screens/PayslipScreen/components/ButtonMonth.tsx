import { Modal, StyleSheet, Text, TextStyle, TouchableOpacity, View, ViewStyle } from "react-native"
import React from "react"
import { typography } from "../../../theme"
import { formatDate, months } from "../../../utils/formatDate"
import { Button } from "../../../components"
import Colors from "../../../constants/Colors"
import { Feather } from "@expo/vector-icons"

type Props = {
  timer: Date
  onSelect?: (month: number, year: number) => void
}

const ButtonMonth = (props: Props) => {
  const { timer, onSelect } = props
  const [show, setShow] = React.useState(false)
  const [timerLocal, setTimerLocal] = React.useState(timer)

  const onPrevYear = () => {
    let newTimer = new Date(timerLocal)
    newTimer.setFullYear(newTimer.getFullYear() - 1)
    setTimerLocal(newTimer)
  }

  const onNextYear = () => {
    let newTimer = new Date(timerLocal)
    newTimer.setFullYear(newTimer.getFullYear() + 1)
    setTimerLocal(newTimer)
  }

  return (
    <>
      <Button
        text={formatDate(timerLocal.toISOString(), "yyyy-MM")}
        style={[$textInput, $textPlaceholder]}
        textStyle={{
          color: "#564E4A",
          fontSize: 16,
          fontFamily: typography.fonts.inter.normal,
          backgroundColor: "#fff",
        }}
        onPress={() => {
          setShow(true)
        }}
        testID="button"
      ></Button>
      <Modal animationType="slide" transparent={true} visible={show}>
        <View style={{ flex: 1, backgroundColor: "rgba(0, 0, 0, 0.3)" }}>
          <TouchableOpacity
            style={$container}
            activeOpacity={1}
            onPressOut={() => {
              onSelect(timerLocal.getMonth(), timerLocal.getFullYear())
              setShow(!show)
            }}
          ></TouchableOpacity>
          <View style={[$containerModal, { paddingHorizontal: 0 }]}>
            {/* create year back button */}

            <View
              style={{
                display: "flex",
                flexDirection: "row",
                justifyContent: "space-between",
                width: "100%",
                alignItems: "center",
                marginBottom: 10,
                borderBottomWidth: 1,
                paddingBottom: 10,
                borderBottomColor: Colors.borderColor,
              }}
            >
              <TouchableOpacity
                style={{
                  paddingHorizontal: 10,
                }}
                onPress={() => {
                  onPrevYear()
                }}
              >
                <Feather name="chevron-left" size={26} color={Colors.primary} />
              </TouchableOpacity>
              <Text style={[$textTitleHeader, { textAlign: "center", alignSelf: "center" }]}>
                {timerLocal.getFullYear()}
              </Text>
              <TouchableOpacity
                style={{
                  paddingHorizontal: 10,
                }}
                onPress={() => {
                  onNextYear()
                }}
              >
                <Feather name="chevron-right" size={26} color={Colors.primary} />
              </TouchableOpacity>
            </View>
            <View
              style={{
                display: "flex",
                flexWrap: "wrap",
                flexDirection: "row",
                width: "100%",
                rowGap: 10,
                columnGap: 10,
                justifyContent: "center",
                alignItems: "center",
              }}
            >
              {months.map((month, index) => {
                return (
                  <TouchableOpacity
                    key={index}
                    style={[
                      $buttonMonth,
                      { backgroundColor: timer.getMonth() === index ? "#FDCEDF" : "#fff" },
                    ]}
                    onPress={() => {
                      onSelect(index, timerLocal.getFullYear())
                      setShow(!show)
                    }}
                  >
                    <Text style={[$textMonth]}>{month.slice(0, 3)}</Text>
                  </TouchableOpacity>
                )
              })}
            </View>
          </View>
        </View>
      </Modal>
    </>
  )
}

const $container: ViewStyle = {
  flex: 1,
  flexDirection: "column-reverse",
  // backgroundColor: "rgba(0, 0, 0, 0.3)",
}
const $containerModal: ViewStyle = {
  backgroundColor: "#fff",
  borderTopLeftRadius: 15,
  borderTopRightRadius: 15,
  shadowColor: "#000",
  shadowOffset: { height: 10, width: 0 },
  shadowOpacity: 0.07,
  shadowRadius: 25.5,
  elevation: 5,
  display: "flex",
  flexDirection: "column",
  alignItems: "flex-start",
  paddingHorizontal: 10,
  paddingVertical: 20,
  gap: 10,
}

const $textTitleHeader: TextStyle = {
  color: Colors.primary,
  fontFamily: typography.fonts.inter.bold,
  fontSize: 18,
  fontStyle: "normal",
  fontWeight: "600",
  lineHeight: 18,
  textAlign: "center",
}

const $buttonMonth: ViewStyle = { flexBasis: "30%", padding: 10, borderRadius: 5 }
const $textMonth: TextStyle = {
  textAlign: "center",
  fontFamily: typography.fonts.inter.medium,
  fontSize: 14,
  fontStyle: "normal",
  fontWeight: "500",
}
const $textInput: ViewStyle = {
  backgroundColor: "#FFFFFF",
  flex: 1,
  borderWidth: 0,
  // marginVertical: 8,
  // marginHorizontal:10
}
const $textPlaceholder: TextStyle = {
  backgroundColor: "#FFFFFF",
  height: 40,
  flex: 1,
  paddingHorizontal: 0,
  paddingVertical: 0,
  minHeight: 40,
  maxHeight: 40,
}
export default ButtonMonth

const styles = StyleSheet.create({})
