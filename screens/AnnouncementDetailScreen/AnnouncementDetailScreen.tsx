import { View, StyleSheet, Dimensions, Text } from "react-native"
import { Screen } from "../../components"
import React, { useEffect, useState } from "react"
import { MaterialCommunityIcons } from "@expo/vector-icons"
import { typography } from "../../theme"
import RenderHtml from "react-native-render-html"
import { baseStyle, tagsStyles } from "../../theme/htmlStyle"
import DownloadFile from "./components/DownloadFile"
import { FlatList } from "react-native-gesture-handler"
import * as Permissions from "expo-permissions"
import { FileType } from "../../types/Announcement.type"
import { detailHeaderStyle } from "../../constants/TextStyles"
import Colors from "../../constants/Colors"

const { width, height } = Dimensions.get("window")
const elementHeight = height * 0.04

export const AnnouncementDetailScreen = (props: any) => {
  const { item } = props.route.params

  useEffect(() => {
    requestExternalStoragePermission()
  }, [])

  const visibleNum = 3
  const [visibleData, setVisibleData] = useState<FileType[]>(
    item?.Files?.slice(0, visibleNum) ?? [],
  )
  const loadMoreData = () => {
    if (item?.Files?.length === visibleData.length) return
    const nextVisibleData =
      item?.Files?.slice(visibleData.length, visibleData.length + visibleNum) ?? []
    setVisibleData([...visibleData, ...nextVisibleData])
  }

  return (
    <Screen preset="auto" safeAreaEdges={["bottom"]} backgroundColor={Colors.background}>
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
        {/* <View style={{ marginLeft: 10, marginTop: 18 }}> */}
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
              ...detailHeaderStyle,
            }}
          >
            {item.Title}
          </Text>
        </View>
        <View style={{ marginTop: 20 }}>
          {/* {item.Files && item.Files.length > 0 && (
            <FlatList
              nestedScrollEnabled={true}
              scrollEnabled={true}
              data={visibleData}
              renderItem={({ item }) => <DownloadFile fileName={item.Filename} />}
              keyExtractor={(item, index) => index.toString()}
              ItemSeparatorComponent={() => <View style={{ height: 10 }} />}
              onEndReached={loadMoreData}
              onEndReachedThreshold={0.1}
              style={{
                height: elementHeight * visibleNum + 10 * visibleNum,
                flexGrow: 0,
              }}
              initialNumToRender={3}
              windowSize={3}
              removeClippedSubviews={true}
            />
          )} */}
          {item.Files &&
            item.Files.length > 0 &&
            item.Files?.map((item, index) => {
              return (
                <View key={index}>
                  <DownloadFile fileName={item.Filename} style={{ marginBottom: 10 }} />
                </View>
              )
            })}
        </View>
        <View style={{ borderBottomWidth: 1, borderBottomColor: Colors.lightGrey }} />
        
          <RenderHtml
            contentWidth={width}
            source={{ html: item.Content }}
            tagsStyles={tagsStyles}
            baseStyle={baseStyle}
          />
        </View>

        {/* </View> */}
    </Screen>
  )
}

const requestExternalStoragePermission = async () => {
  const { status } = await Permissions.askAsync(Permissions.MEDIA_LIBRARY)
  if (status !== "granted") {
    console.error("Ứng dụng chưa được cấp quyền truy cập vào thư viện phương tiện.")
    return
  }
}

const styles = StyleSheet.create({})
