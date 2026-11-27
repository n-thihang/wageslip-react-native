import React, { useCallback, useEffect, useState } from "react"
import { Menu, MenuOption, MenuOptions, MenuTrigger } from "react-native-popup-menu"
import { StyleSheet, Text, View, Dimensions } from "react-native"
import { typography } from "../../../theme"
import { FlatList } from "react-native-gesture-handler"
import NotifyItem from "./NotifyItem"
import { useNavigation } from "@react-navigation/native"
import { getNotification } from "../../../services/api"
import { useStores } from "../../../models"
import { NotificationType } from "../../../types/Notification.type"

const screenWidth = Dimensions.get("window").width
const screenHeight = Dimensions.get("window").height
const elementHeight = screenHeight * 0.0375
export const NotifyMenu: React.FC<any> = ({ menuRef, opened, onBackdropPress, onOptionSelect }) => {
  const data = [
    {
      Branch: "HCM",
      Title: "Approval",
      Date: "2023-01",
      Mess: "1",
      AppType: "Day off",
      isRead: 0,
    },
    {
      Branch: "HCM",
      Title: "Approval",
      Date: "2023-01",
      Mess: "3",
      AppType: "Edit time",
      isRead: 0,
    },
    {
      Branch: "HCM",
      Title: "Approval",
      Date: "2023-06",
      Mess: "1",
      AppType: "Day off",
      isRead: 0,
    },
    {
      Branch: "HCM",
      Title: "Approval",
      Date: "2023-06",
      Mess: "1",
      AppType: "Email",
      isRead: 0,
    },
    {
      Branch: "HCM",
      Title: "Approval",
      Date: "2023-06",
      Mess: "1",
      AppType: "Menstrual leave",
      isRead: 0,
    },
    {
      Branch: "HCM",
      Title: "Approval",
      Date: "2023-06",
      Mess: "3",
      AppType: "Going out",
      isRead: 0,
    },
    {
      Branch: "HCM",
      Title: "Approval",
      Date: "2023-06",
      Mess: "6",
      AppType: "Edit time",
      isRead: 0,
    },
    {
      Branch: "HCM",
      Title: "Approval",
      Date: "2023-07",
      Mess: "1",
      AppType: "Edit time",
      isRead: 0,
    },
    {
      Branch: "HCM",
      Title: "Approval",
      Date: "2023-07",
      Mess: "2",
      AppType: "Day off",
      isRead: 0,
    },
    {
      Branch: "HCM",
      Title: "Approval",
      Date: "2023-07",
      Mess: "2",
      AppType: "Overtime",
      isRead: 0,
    },
    {
      Branch: "HCM",
      Title: "Approval",
      Date: "2023-07",
      Mess: "5",
      AppType: "Going out",
      isRead: 0,
    },
    {
      Branch: "HCM",
      Title: "Approval",
      Date: "2023-08",
      Mess: "1",
      AppType: "Going out",
      isRead: 0,
    },
    {
      Branch: "HCM",
      Title: "Approval",
      Date: "2023-08",
      Mess: "3",
      AppType: "Day off",
      isRead: 0,
    },
    {
      Branch: "HCM",
      Title: "Approval",
      Date: "2023-08",
      Mess: "4",
      AppType: "Edit time",
      isRead: 0,
    },
    {
      Branch: "HCM",
      Title: "Approval",
      Date: "2023-10",
      Mess: "3",
      AppType: "Day off",
      isRead: 0,
    },
    {
      Branch: "HCM",
      Title: "Approval",
      Date: "2023-10",
      Mess: "3",
      AppType: "Edit time",
      isRead: 0,
    },
    {
      Branch: "HCM",
      Title: "Approval",
      Date: "2023-10",
      Mess: "6",
      AppType: "Going out",
      isRead: 0,
    },
    {
      Branch: "HCM",
      Title: "Approval",
      Date: "2023-10",
      Mess: "7",
      AppType: "Overtime",
      isRead: 0,
    },
  ]
  const {
    authenticationStore: { authToken },
    userStore: { Location },
  } = useStores()
  const [listNotification, setListNotification] = useState<NotificationType[]>([])
  useEffect(() => {
    getNotification({ authToken, body: { location: Location } }).then((res) => {
      setListNotification(res)
    })
  }, [])

  const visibleNum = listNotification.length > 4 ? 4 : listNotification.length
  // const [visibleData, setVisibleData] = useState(data.slice(0, visibleNum))
  // const loadMoreData = () => {
  //   const nextVisibleData = listNotification.slice(visibleData.length, visibleData.length + visibleNum)
  //   setVisibleData([...visibleData, ...nextVisibleData])
  // }

  const navigator = useNavigation()
  const renderItem = useCallback(({ item }) => {
    return (
      <>
        <MenuOption
          onSelect={() => {
            onOptionSelect()
            navigator.navigate("Apporoval", {item: item})
          }}
        >
          <NotifyItem item={item} containerStyle={{ height: elementHeight }} />
        </MenuOption>
      </>
    )
  }, [])
  const keyExtractor = useCallback((item: any, index: number) => index.toString(), [])
  const hrView = useCallback(() => <View style={styles.hr} />, [])
  return (
    <Menu
      name={"notifyMenu"}
      ref={menuRef}
      opened={opened}
      onBackdropPress={onBackdropPress}
      onSelect={onOptionSelect}
      style={styles.menuContainer}
    >
      <MenuTrigger text=""></MenuTrigger>
      <MenuOptions
        customStyles={{
          optionsContainer: { width: "88.89%", marginLeft: 20, borderRadius: 5 },
          optionWrapper: { padding: 0 },
        }}
      >
        {/* <MenuOption> */}
        <View style={{ ...styles.item, marginVertical: 14 }}>
          <Text
            style={{
              fontFamily: typography.fonts.inter.normal,
              fontWeight: "400",
              fontSize: 12,
              color: "#333333",
            }}
          >
            You have {""}
            <Text
              style={{
                fontFamily: typography.fonts.inter.normal,
                fontWeight: "700",
                fontSize: 12,
                color: "#333333",
              }}
            >
              {}
            </Text>
            {" applicatopn(s) waiting for approval"}
          </Text>
        </View>
        {hrView()}
        {/* </MenuOption> */}

        <FlatList
          nestedScrollEnabled={true}
          scrollEnabled={true}
          data={listNotification}
          renderItem={renderItem}
          keyExtractor={keyExtractor}
          style={{ height: elementHeight * visibleNum, flexGrow: 0 }}
          initialNumToRender={visibleNum}
          // onEndReached={loadMoreData} // use when data is dynamic
          // onEndReachedThreshold={0.1}
          windowSize={7}
          removeClippedSubviews={true}
          // getItemLayout={(data, index) => ({
          //   length: elementHeight,
          //   offset: elementHeight * index,
          //   index,
          // })}
          ItemSeparatorComponent={hrView}
          updateCellsBatchingPeriod={500}
          maxToRenderPerBatch={visibleNum} // Reduce number in each render batch
        />
      </MenuOptions>
    </Menu>
  )
}

const styles = StyleSheet.create({
  menuContainer: {
    position: "absolute",
    top: "8.5%",
  },
  item: {
    display: "flex",
    flexDirection: "row",
    marginVertical: 8,
    paddingLeft: 9,
  },
  hr: {
    borderBottomColor: "#c4c4c4",
    borderBottomWidth: 1,
    width: "100%",
  },
})
