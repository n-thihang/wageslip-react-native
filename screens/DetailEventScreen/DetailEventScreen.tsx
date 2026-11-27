import { StyleSheet, Text, View, Dimensions } from "react-native"
import { AutoImage, Screen } from "../../components"
import { MaterialCommunityIcons } from "@expo/vector-icons"
import RenderHtml, { CustomTextualRenderer, MixedStyleDeclaration } from "react-native-render-html"
import { typography } from "../../theme"
import { baseStyle, tagsStyles } from "../../theme/htmlStyle"
import { detailHeaderStyle } from "../../constants/TextStyles"
import logoLogin from "../../assets/images/logo/logo-login.png"
import Config from "../../config"
import Colors from "../../constants/Colors"

const screenHeight = Dimensions.get("window").height
const screenWidth = Dimensions.get("window").width
const elementHeight = screenWidth / 3
export const DetailEventScreen = (props: any) => {
  const { item } = props.route.params
  // Cách 1: dùng renderers
  // const SpanRenderer: CustomTextualRenderer = function SpanRenderer({
  //   TDefaultRenderer,
  //   ...props
  // }) {
  //   return (
  //     <TDefaultRenderer
  //       {...props}
  //       style={{
  //         color: "#8A8D93",
  //         fontFamily: typography.fonts.inter.normal,
  //         fontSize: 12,
  //         fontWeight: "400",
  //         lineHeight: 14.52, // tính theo px
  //       }}
  //     />
  //   )
  // }

  // const tagStyles = {
  //   span: {
  //     color: '#8A8D93',
  //     fontFamily: typography.fonts.inter.normal,
  //     fontSize: 12,
  //     fontWeight: '400',
  //     lineHeight: 14.52,
  //   },
  // };

  // const renderers = {
  //   span: SpanRenderer,
  // }

  return (
    <Screen preset="auto" safeAreaEdges={["bottom"]} backgroundColor={Colors.background}>
      {item.Cover != null && item.Cover != "" && item.Cover != undefined && (
        <AutoImage
          source={item.Cover ? { uri: Config.API_URL + "/" + item.Cover } : logoLogin}
          style={{
            width: screenWidth,
            height: elementHeight,
            resizeMode: "stretch",
            backgroundColor: Colors.white,
          }}
          alt="Image"
        />
      )}

      <View
        style={{
          width: "100%",
          alignSelf: "center",
          paddingHorizontal: 10,
          paddingBottom: 5,
          // backgroundColor: "#FFFFFF",
          marginVertical: 20,
          // borderRadius: 5,
          // shadowColor: "#000",
          // shadowOffset: {
          //   width: 0,
          //   height: 10.2,
          // },
          // shadowOpacity: 0.07,
          // shadowRadius: 25.5,
          // elevation: 4,
        }}
      >
        <View style={{ flexDirection: "row" }}>
          <MaterialCommunityIcons
            name="bookmark-outline"
            size={20}
            color="#EE4235"
            style={{ marginRight: 7 }}
          />
          <Text
            style={{
              flexShrink: 1,
              overflow: "hidden",
              ...{
                ...detailHeaderStyle,
              },
            }}
          >
            {item.Title}
          </Text>
        </View>
        
          <RenderHtml
            contentWidth={screenWidth}
            source={{ html: item.Content }}
            // renderers={renderers} // Cách 1: dùng renderers
            // tagsStyles={tagsStyles} // Cách 2: dùng tagsStyles
            baseStyle={baseStyle}
            tagsStyles={{
              img: { maxWidth: screenWidth - 30, height: "auto" },
            }}
          />
        </View>
    </Screen>
  )
}

const styles = StyleSheet.create({})
