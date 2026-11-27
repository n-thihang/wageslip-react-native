import React from "react"
import { SafeAreaView } from "react-native-safe-area-context"
import { StyleSheet, View, ImageBackground } from "react-native"
import { AutoImage, Text } from "../../../components"
import background from "../../../assets/images/admin-user-dashboard-background.png"
import { typography } from "../../../theme"

export function HeaderBackground(props: any) {
  const { name } = props
  return (
    <View style={{ width: "100%" }}>
      <ImageBackground
        style={{ height: 120 }}
        imageStyle={{ borderRadius: 5, flexShrink: 0 }}
        source={background}
      >
        <View style={{backgroundColor: "rgba(51, 51, 51, 0.34)", flex: 1}}>
          <View style={styles.container}>
            <Text
              style={{
                color: "#FFFFFF",
                fontFamily: typography.fonts.inter.normal,
                fontSize: 18,
                fontWeight: "700",
                position: "absolute",
                bottom: 50,
              }}
            >
              Welcome, {name}
            </Text>
            <Text
              text={"May your workday be filled with happiness and meaningful moments"}
              style={{
                color: "#FFFFFF",
                textAlign: "justify",
                fontSize: 10,
                fontWeight: "600",
                lineHeight: 12,
                letterSpacing: -0.5,
                fontFamily: typography.fonts.inter.normal,
                position: "absolute",
                bottom: 27.5,
              }}
            ></Text>
          </View>
        </View>
      </ImageBackground>
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    marginLeft: 10,
    width: "100%",
    height: "50%",
    flexDirection: "column",
    display: "flex",
    position: "absolute",
    bottom: 0,
  },
})
