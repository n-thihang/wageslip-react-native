import React, { useCallback, useEffect, useMemo, useState } from "react"
import { StyleSheet, Text, View, TouchableOpacity } from "react-native"
import NotifyItem from "./components/NotifyItem"
import { useIsFocused, useNavigation } from "@react-navigation/native"
import { useStores } from "../../models"
import { getNotification } from "../../services/api"
import { NotificationType } from "../../types/Notification.type"
import { typography } from "../../theme"
import { Screen } from "../../components"
import { FlatList, RefreshControl } from "react-native-gesture-handler"

export const NotifyScreen: React.FC<any> = () => {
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
  const navigator = useNavigation()
  const {
    authenticationStore: { authToken },
    userStore: { Location },
  } = useStores()
  const isFocused = useIsFocused()
  const visibleNum = 20
  const [listNotification, setListNotification] = useState<NotificationType[]>([])
  const [isRefreshing, setIsRefreshing] = useState(false)

  useEffect(() => {
    if (isFocused)
      getNotification({ authToken, body: { location: Location } }).then((res) => {
        setListNotification(res)
      })
  }, [isFocused])

  const total = useMemo(() => {
    if (!listNotification) return 0
    return listNotification.reduce((acc, item) => {
      return acc + parseInt(item.Mess, 10)
    }, 0)
  }, [listNotification])

  const renderItem = useCallback(({ item }) => {
    return (
      <>
        <TouchableOpacity
          onPress={() => {
            navigator.navigate("NotifyDetail", { item })
          }}
        >
          <NotifyItem item={item} />
        </TouchableOpacity>
      </>
    )
  }, [])
  const hrView = useCallback(() => <View style={styles.hr} />, [])
  return (
    <Screen preset="fixed" backgroundColor="#F3F4F6">
      {/* <MenuOption> */}
      <View style={{ ...styles.item, paddingVertical: 14, backgroundColor: "#F3F4F6" }}>
        <Text
          style={{
            fontFamily: typography.fonts.inter.normal,
            fontWeight: "400",
            fontSize: 14,
            color: "#333333",
            lineHeight: 16,
          }}
        >
          You have {""}
          <Text
            style={{
              fontFamily: typography.fonts.inter.medium,
              fontWeight: "700",
              fontSize: 14,
              color: "#333333",
              lineHeight: 16,
            }}
          >
            {total}
          </Text>
          {" application(s) waiting for approval"}
        </Text>
      </View>

      {/* {listNotification.map((item, index) => (
        <View key={index}>
          {renderItem({ item })}
          {index < listNotification.length - 1 && hrView()}
        </View>
      ))} */}

      <FlatList
        data={listNotification}
        initialNumToRender={visibleNum / 5}
        renderItem={renderItem}
        keyExtractor={(item, index) => index.toString()}
        ItemSeparatorComponent={hrView}
        maxToRenderPerBatch={visibleNum / 5}
        updateCellsBatchingPeriod={500}
        refreshControl={
          <RefreshControl
            refreshing={isRefreshing}
            onRefresh={() => {
              setIsRefreshing(true)
              getNotification({ authToken, body: { location: Location } }).then((res) => {
                setListNotification(res)
                setIsRefreshing(false)
              })
            }}
            colors={["#EE4235"]}
            tintColor="#EE4235"
          />
        }
        scrollEnabled={true}
      />
    </Screen>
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
    paddingLeft: 10,
  },
  hr: {
    // borderBottomColor: "transparent",
    // borderBottomWidth: 1,
    width: "100%",
    height: 1,
  },
})
