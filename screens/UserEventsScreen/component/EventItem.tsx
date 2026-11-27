import { Text, View, StyleSheet } from "react-native"
import React from "react"
import { AutoImage } from "../../../components"
import { Dimensions } from "react-native"
import { typography } from "../../../theme"
import { timestampToDate } from "../../../utils/formatDate"
import logoLogin from "../../../assets/images/logo/logo-login.png"
import { truncateString } from "../../../utils/utils"
import Config from "../../../config"
import Colors from "../../../constants/Colors"

const screenWidth = Dimensions.get("window").width
const screenHeight = Dimensions.get("window").height
const imageWidth = screenWidth * 0.4723
const imageHeight = screenHeight * 0.135
const EventItem = (props: any) => {
  const { item } = props
  return (
    <View style={{ marginBottom: 10, backgroundColor: Colors.white, padding: 10 }}>
      <View style={{ flexDirection: "row", justifyContent: "flex-start", width: "100%" }}>
        <AutoImage
          source={item.Cover ? { uri: Config.API_URL + "/" + item.Cover } : logoLogin}
          maxHeight={imageHeight}
          maxWidth={imageWidth}
          style={{
            height: imageHeight,
            width: imageWidth,
            resizeMode: "stretch",
            borderRadius: 5,
            backgroundColor: Colors.background,
          }}
          alt="Image"
        />
        <View
          style={{
            flexDirection: "column",
            marginLeft: 20,
            height: imageHeight,
            flexShrink: 1,
          }}
        >
          <Text
            style={[
              styles.title,
              {
                marginBottom: 7,
                flexShrink: 1,
                overflow: "hidden",
              },
            ]}
          >
            {truncateString(item.Title, 50)}
          </Text>
          <Text style={styles.txtContentDes}>
            {timestampToDate(item.PublicDate, "MMM dd, yyyy")}
          </Text>
        </View>
      </View>
    </View>
  )
}

export default EventItem

const styles = StyleSheet.create({
  title: {
    color: Colors.black,
    fontSize: 16,
    fontFamily: typography.fonts.inter.medium,
  },
  txtContentDes: {
    fontSize: 14,
    color: Colors.grey,
  },
})
