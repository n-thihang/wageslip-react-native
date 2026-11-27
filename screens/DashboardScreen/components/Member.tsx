import React from "react"
import { Image, Platform, StyleSheet, View } from "react-native"
import { Text } from "../../../components"
import { typography } from "../../../theme"
import { Dimensions } from "react-native"
import avatar from "../../../assets/images/avt.jpg"
import Colors from "../../../constants/Colors"

export function Member(props: any) {
  const { name, id, position, picture } = props
  const base64Image = picture ? `data:image/jpeg;base64,${picture}` : avatar

  return (
    <View
      style={{
        ...{
          width: "100%",
          flexDirection: "row",
          justifyContent: "flex-start",
          alignItems: "center",
          backgroundColor: Colors.white,
          borderRadius: 5,
          marginBottom: 10,

          // shadowColor: "#000",
          // shadowOffset: {
          //   width: 0,
          //   height: 10.2,
          // },
          // shadowOpacity: 0.07,
          // shadowRadius: 25.5,
        },
        ...props.containerStyle,
      }}
    >
      <View
        style={{
          flexDirection: "row",
          paddingVertical: 8,
          marginLeft: 10,
          alignItems: "center",
        }}
      >
        <Image source={{ uri: base64Image }} alt="avatar" style={styles.avatar} />

        <View style={{ flexDirection: "column", marginLeft: 14 }}>
          <Text
            text={name}
            style={{
              fontFamily: typography.fonts.inter.normal,
              fontSize: 16,
              fontWeight: "500",
              color: Colors.black,
            }}
          />
          <Text
            text={id}
            style={{
              fontFamily: typography.fonts.inter.normal,
              fontSize: 14,
              fontWeight: "500",
              color: Colors.primary,
            }}
          />
        </View>
      </View>

      <View
        style={{
          borderRadius: 10,
          backgroundColor: "#FDCEDF",
          width: "30.3%",
          height: "52%",
          justifyContent: "center",
          position: "absolute",
          right: 0,
          marginRight: 15,
        }}
      >
        <Text
          text={position}
          style={{
            fontFamily: typography.fonts.inter.normal,
            fontWeight: "400",
            color: Colors.primary,
            alignSelf: "center",
            ...Platform.select({
              ios: {
                fontSize: 14,
              },
              android: {
                fontSize: 14,
              },
            }),
          }}
        />
      </View>
    </View>
  )
}

const styles = StyleSheet.create({
  avatar: {
    borderRadius: 50,
    height: 40,
    width: 40,
    resizeMode: "contain",
  },
})
