import { View, Text, ViewStyle, TextStyle, ImageStyle, Image, Pressable } from "react-native"
import React, { useCallback, useState } from "react"
import { Entypo } from "@expo/vector-icons"
import { typography } from "../../theme"
type Props = {
  data: { Items: string; ID: number; Name: string; Branch: string; Image }
  last?:boolean
}

const TabBody = (props: Props) => {
  const [show, setShow] = useState<boolean>(false)
  const _renderItem = useCallback(() => {
    const items = props.data.Items.split(",")
    const result = items.map((item) => {
      const parts = item.split(":")
      const device = parts[0].trim()
      const detail = parts[1].trim().split(" ")

      const qty = parseInt(detail[0])
      const unit = detail[1]

      return { device, qty, unit }
    })
    return result.map((e, i) => (
      <View style={$containerText} key={i}>
        <Text style={$textNumber}>{e.qty}</Text>
        <Text style={$textString}>{`${e.device} (${e.unit})`}</Text>
      </View>
    ))
  }, [props.data.Items])
  return (
    <View testID="container">
      <View style={[$container,{borderBottomWidth: props.last ? 0 : 1,borderBottomColor:"#C4C4C4"}]}>
        <Pressable
          style={[$containerHeader]}
          onPress={() => {
            setShow((prev) => !prev)
          }}
        >
          <Text style={[$label]}>{props.data.Name}</Text>
          <Entypo
            name="chevron-right"
            size={20}
            color="#EE4235"
            style={show ? $iconActive : $iconNegative}
          />
        </Pressable>
      </View>
      {show && (
        <View style={[$tabBody]}>
          <View style={$table}>{_renderItem()}</View>
          {/*  */}
            <Image source={{ uri: `${props.data.Image}` }} resizeMode="cover" style={$image} />
        </View>
      )}
    </View>
  )
}

export default React.memo(TabBody)
const $container: ViewStyle = {
  flexDirection: "row",
  display: "flex",
  borderBottomWidth: 1,
  borderBottomColor: "E0E0E0",
}
const $tabBody: ViewStyle = {
  marginVertical: 8,
  display: "flex",
  paddingHorizontal:10
}
const $image: ImageStyle = {
  height: 100,
  width: "100%",
  borderRadius: 5,
  alignItems: "center" 
}

const $containerHeader: ViewStyle = {
  paddingHorizontal: 8,
  height: 40,
  maxHeight: 40,
  flex: 1,
  flexDirection: "row",
  alignItems: "center",
  borderRadius: 5,
}
const $label: TextStyle = {
  color: "#8A8D93",
  fontFamily: typography.fonts.inter.normal,
  fontSize: 14,
  fontStyle: "normal",
  fontWeight: "400",
  // lineHeight: 14,
  justifyContent: "space-between",
  alignItems:'center',
  textAlign: "left",
  flex: 1,
}
const $iconActive: ViewStyle = {
  transform: [{ rotate: "-90deg" }],
}
const $iconNegative: ViewStyle = {
  transform: [{ rotate: "90deg" }],
}
const $textNumber: TextStyle = {
  color: "#EE4235",
  fontFamily: typography.fonts.inter.bold,
  fontSize: 14,
  fontStyle: "normal",
  fontWeight: "500",
  textAlign: "center",
  marginRight:5
}

const $textString: TextStyle = {
  color: "#333333",
  fontFamily: typography.fonts.inter.normal,
  fontSize: 12,
  fontStyle: "normal",
  fontWeight: "400",
  textAlign: "center",
}
const $containerText: ViewStyle = {
  justifyContent: "flex-start",
  borderWidth: 1,
  borderColor: "#E0E0E0",
  borderRadius: 5,
  flexDirection: "row",
  padding: 8,
  alignItems: "center",
  flexGrow: 0,
  flexShrink: 0,
  flexBasis: "45%",
  minHeight: 36,
  marginVertical: 5,
}
const $table: ViewStyle = {
  display: "flex",
  flexDirection: "row",
  flexWrap: "wrap",
  justifyContent: "space-between",
}
