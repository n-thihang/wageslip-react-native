import React, { useEffect, useMemo } from "react"
import { StyleSheet, View } from "react-native"
import { Text } from "../../../components"
import { typography } from "../../../theme"
import { Dimensions } from "react-native"
import SliderBox from "./SliderBox"
import { useIsFocused, useNavigation } from "@react-navigation/native"
import { getEvent } from "../../../services/api"
import { EventsType } from "../../../types/Event.types"
import Config from "../../../config"
import logoLogin from "../../../assets/images/logo/logo-login.png"
import { headerStyle } from "./../../../constants/TextStyles"

const screenHeight = Dimensions.get("window").height
const elementHeight = screenHeight * 0.1875
export function Event(props: any) {
  const isFocused = useIsFocused()
  // const [listEvent, setListEvent] = React.useState<EventsType[] | null | undefined>([])
  const [images, setImages] = React.useState<string[]>(
    props?.listEvent?.map((item) => (item.Cover ? `${Config.API_URL}/${item.Cover}` : logoLogin)) ??
      [],
  )
  // useEffect(() => {
  //   if (isFocused)
  //     getEvent({ authToken: props.authToken }).then((res) => {
  //       setListEvent(res)
  //     })
  // }, [isFocused])

  useEffect(() => {
    if (props?.listEvent.length > 0) {
      setImages(
        props?.listEvent?.map((item) =>
          item.Cover ? `${Config.API_URL}/${item.Cover}` : logoLogin,
        ),
      )
    }
  }, [props?.listEvent])
  const navigator = useNavigation()
  const currentImagePressed = (index: any) => {
    navigator.navigate("UserEvents")
  }
  return (
    <View style={{ width: "100%", marginTop: 20 }}>
      <Text
        text="Event"
        style={{
          ...headerStyle,
          marginBottom: 10,
        }}
      ></Text>
      {isFocused && (
        <View style={{ backgroundColor: "#D9D9D9", borderRadius: 5 }}>
          <SliderBox
            images={images}
            resizeMode={"stretch"}
            sliderBoxHeight={elementHeight}
            autoplay={isFocused}
            circleLoop={true}
            autoplayInterval={2000}
            // ImageComponentStyle={{ borderRadius: 5 }}
            // useScrollView={false}
            onCurrentImagePressed={currentImagePressed}
          />
        </View>
      )}
    </View>
  )
}

const styles = StyleSheet.create({})
