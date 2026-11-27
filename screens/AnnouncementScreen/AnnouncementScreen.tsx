import { View, StyleSheet, Dimensions, ActivityIndicator } from "react-native"
import { Screen } from "../../components"
import React, { useState, useCallback, useEffect, useMemo, use } from "react"
import { typography } from "../../theme"
import { Feather } from "@expo/vector-icons"
import { FlatList, RefreshControl, TextInput } from "react-native-gesture-handler"
import { AnnoucementItem } from "../DashboardScreen/components/AnnouncementItem"
import { useNavigation } from "@react-navigation/native"
import { getAnnouncement } from "../../services/api"
import { useStores } from "../../models"
import { AnnouncementType } from "../../types/Announcement.type"
import { useSafeAreaInsets } from "react-native-safe-area-context"
import Colors from "../../constants/Colors"

const { width, height } = Dimensions.get("window")
const elementHeight = height * 0.06875
// const titleHeight = height * 0.05
const contentHeight = height * 0.01625
const contentWidth = width * 0.689

const itemNumPerPage = 7
export const AnnouncementScreen = () => {
  const {
    authenticationStore: { authToken },
  } = useStores()

  const dataTest = [
    {
      AnnouncementID: "{2C59C9A0-6D17-4518-9144-F286A8D906BC}",
      Code: "336",
      Content:
        '<p><span style="color: rgb(68, 68, 68);">Dear all Managers/ Section Chiefs/ Team Leaders,</span></p><p><br></p><p><span style="color: rgb(68, 68, 68);">Thank you so much for your kind support&nbsp;as always!</span></p><p><br></p><p><span style="color: rgb(68, 68, 68);">Due to the necessary of sending attendance report to customer earlier, please kindly let me remind&nbsp;about these issues&nbsp;as following:</span></p><p><span style="color: rgb(68, 68, 68);">&nbsp;</span></p><ul><li><strong style="color: rgb(68, 68, 68);">Strictly remind/push your members</strong><span style="color: rgb(68, 68, 68);">&nbsp;to check and&nbsp;</span><strong style="color: rgb(68, 68, 68);">submit all EDIT-TIME/LEAVE/ABSENCE/OT applications (if any)</strong><span style="color: rgb(68, 68, 68);">&nbsp;</span><strong style="color: rgb(230, 0, 0);">from May 1 to May 25, 2023</strong><span style="color: rgb(68, 68, 68);">&nbsp;</span><strong style="color: rgb(68, 68, 68);">by 17:00 today (May 25, 2023)</strong></li><li><span style="color: rgb(68, 68, 68);">In case of&nbsp;</span><strong style="color: rgb(68, 68, 68);">having intention to take leave or plan to work OT from May 26 to May 31, 2023</strong><span style="color: rgb(68, 68, 68);">, please&nbsp;</span><strong style="color: rgb(68, 68, 68);">apply LEAVE/OT application</strong><span style="color: rgb(68, 68, 68);">&nbsp;for those days&nbsp;</span><strong style="color: rgb(68, 68, 68);">in advance by 17:00 today (May 25, 2023).</strong></li><li><span style="color: rgb(68, 68, 68);">Managers, Section Chiefs, Team Leaders, please check your own accounts to approve all applications&nbsp;by&nbsp;17:00&nbsp;May 25, 2023 (today).</span></li></ul><p><span style="color: rgb(68, 68, 68);">&nbsp;</span></p><p><span style="color: rgb(68, 68, 68);">Your cooperation should be highly appreciated!</span></p><p><br></p><p><span style="color: rgb(68, 68, 68);">Thank you and best regards,</span></p>',
      Creator: "Nguyen Van 336",
      Email: "",
      EmailSent: "0",
      FileCount: 0,
      Files: "[]",
      Level: 1,
      PublicDate: "1685336400",
      Title:
        "[ITO/BPO]_ About edit-time/Leave/Absence/OT application's registration for E-TimeSheet on website in May. 2023",
      Total: 3,
      Type: "",
      isDraft: false,
    },
    {
      AnnouncementID: "{2C59C9A0-6D17-4518-9144-F286A8D906BC}",
      Code: "336",
      Content:
        '<p><span style="color: rgb(68, 68, 68);">Dear all Managers/ Section Chiefs/ Team Leaders,</span></p><p><br></p><p><span style="color: rgb(68, 68, 68);">Thank you so much for your kind support&nbsp;as always!</span></p><p><br></p><p><span style="color: rgb(68, 68, 68);">Due to the necessary of sending attendance report to customer earlier, please kindly let me remind&nbsp;about these issues&nbsp;as following:</span></p><p><span style="color: rgb(68, 68, 68);">&nbsp;</span></p><ul><li><strong style="color: rgb(68, 68, 68);">Strictly remind/push your members</strong><span style="color: rgb(68, 68, 68);">&nbsp;to check and&nbsp;</span><strong style="color: rgb(68, 68, 68);">submit all EDIT-TIME/LEAVE/ABSENCE/OT applications (if any)</strong><span style="color: rgb(68, 68, 68);">&nbsp;</span><strong style="color: rgb(230, 0, 0);">from May 1 to May 25, 2023</strong><span style="color: rgb(68, 68, 68);">&nbsp;</span><strong style="color: rgb(68, 68, 68);">by 17:00 today (May 25, 2023)</strong></li><li><span style="color: rgb(68, 68, 68);">In case of&nbsp;</span><strong style="color: rgb(68, 68, 68);">having intention to take leave or plan to work OT from May 26 to May 31, 2023</strong><span style="color: rgb(68, 68, 68);">, please&nbsp;</span><strong style="color: rgb(68, 68, 68);">apply LEAVE/OT application</strong><span style="color: rgb(68, 68, 68);">&nbsp;for those days&nbsp;</span><strong style="color: rgb(68, 68, 68);">in advance by 17:00 today (May 25, 2023).</strong></li><li><span style="color: rgb(68, 68, 68);">Managers, Section Chiefs, Team Leaders, please check your own accounts to approve all applications&nbsp;by&nbsp;17:00&nbsp;May 25, 2023 (today).</span></li></ul><p><span style="color: rgb(68, 68, 68);">&nbsp;</span></p><p><span style="color: rgb(68, 68, 68);">Your cooperation should be highly appreciated!</span></p><p><br></p><p><span style="color: rgb(68, 68, 68);">Thank you and best regards,</span></p>',
      Creator: "Nguyen Van 336",
      Email: "",
      EmailSent: "0",
      FileCount: 0,
      Files: "[]",
      Level: 1,
      PublicDate: "1685336400",
      Title:
        "[ITO/BPO]_ About edit-time/Leave/Absence/OT application's registration for E-TimeSheet on website in May. 2023",
      Total: 3,
      Type: "",
      isDraft: false,
    },
    {
      AnnouncementID: "{2C59C9A0-6D17-4518-9144-F286A8D906BC}",
      Code: "336",
      Content:
        '<p><span style="color: rgb(68, 68, 68);">Dear all Managers/ Section Chiefs/ Team Leaders,</span></p><p><br></p><p><span style="color: rgb(68, 68, 68);">Thank you so much for your kind support&nbsp;as always!</span></p><p><br></p><p><span style="color: rgb(68, 68, 68);">Due to the necessary of sending attendance report to customer earlier, please kindly let me remind&nbsp;about these issues&nbsp;as following:</span></p><p><span style="color: rgb(68, 68, 68);">&nbsp;</span></p><ul><li><strong style="color: rgb(68, 68, 68);">Strictly remind/push your members</strong><span style="color: rgb(68, 68, 68);">&nbsp;to check and&nbsp;</span><strong style="color: rgb(68, 68, 68);">submit all EDIT-TIME/LEAVE/ABSENCE/OT applications (if any)</strong><span style="color: rgb(68, 68, 68);">&nbsp;</span><strong style="color: rgb(230, 0, 0);">from May 1 to May 25, 2023</strong><span style="color: rgb(68, 68, 68);">&nbsp;</span><strong style="color: rgb(68, 68, 68);">by 17:00 today (May 25, 2023)</strong></li><li><span style="color: rgb(68, 68, 68);">In case of&nbsp;</span><strong style="color: rgb(68, 68, 68);">having intention to take leave or plan to work OT from May 26 to May 31, 2023</strong><span style="color: rgb(68, 68, 68);">, please&nbsp;</span><strong style="color: rgb(68, 68, 68);">apply LEAVE/OT application</strong><span style="color: rgb(68, 68, 68);">&nbsp;for those days&nbsp;</span><strong style="color: rgb(68, 68, 68);">in advance by 17:00 today (May 25, 2023).</strong></li><li><span style="color: rgb(68, 68, 68);">Managers, Section Chiefs, Team Leaders, please check your own accounts to approve all applications&nbsp;by&nbsp;17:00&nbsp;May 25, 2023 (today).</span></li></ul><p><span style="color: rgb(68, 68, 68);">&nbsp;</span></p><p><span style="color: rgb(68, 68, 68);">Your cooperation should be highly appreciated!</span></p><p><br></p><p><span style="color: rgb(68, 68, 68);">Thank you and best regards,</span></p>',
      Creator: "Nguyen Van 336",
      Email: "",
      EmailSent: "0",
      FileCount: 0,
      Files: "[]",
      Level: 1,
      PublicDate: "1685336400",
      Title:
        "[ITO/BPO]_ About edit-time/Leave/Absence/OT application's registration for E-TimeSheet on website in May. 2023",
      Total: 3,
      Type: "",
      isDraft: false,
    },
    {
      AnnouncementID: "{2C59C9A0-6D17-4518-9144-F286A8D906BC}",
      Code: "336",
      Content:
        '<p><span style="color: rgb(68, 68, 68);">Dear all Managers/ Section Chiefs/ Team Leaders,</span></p><p><br></p><p><span style="color: rgb(68, 68, 68);">Thank you so much for your kind support&nbsp;as always!</span></p><p><br></p><p><span style="color: rgb(68, 68, 68);">Due to the necessary of sending attendance report to customer earlier, please kindly let me remind&nbsp;about these issues&nbsp;as following:</span></p><p><span style="color: rgb(68, 68, 68);">&nbsp;</span></p><ul><li><strong style="color: rgb(68, 68, 68);">Strictly remind/push your members</strong><span style="color: rgb(68, 68, 68);">&nbsp;to check and&nbsp;</span><strong style="color: rgb(68, 68, 68);">submit all EDIT-TIME/LEAVE/ABSENCE/OT applications (if any)</strong><span style="color: rgb(68, 68, 68);">&nbsp;</span><strong style="color: rgb(230, 0, 0);">from May 1 to May 25, 2023</strong><span style="color: rgb(68, 68, 68);">&nbsp;</span><strong style="color: rgb(68, 68, 68);">by 17:00 today (May 25, 2023)</strong></li><li><span style="color: rgb(68, 68, 68);">In case of&nbsp;</span><strong style="color: rgb(68, 68, 68);">having intention to take leave or plan to work OT from May 26 to May 31, 2023</strong><span style="color: rgb(68, 68, 68);">, please&nbsp;</span><strong style="color: rgb(68, 68, 68);">apply LEAVE/OT application</strong><span style="color: rgb(68, 68, 68);">&nbsp;for those days&nbsp;</span><strong style="color: rgb(68, 68, 68);">in advance by 17:00 today (May 25, 2023).</strong></li><li><span style="color: rgb(68, 68, 68);">Managers, Section Chiefs, Team Leaders, please check your own accounts to approve all applications&nbsp;by&nbsp;17:00&nbsp;May 25, 2023 (today).</span></li></ul><p><span style="color: rgb(68, 68, 68);">&nbsp;</span></p><p><span style="color: rgb(68, 68, 68);">Your cooperation should be highly appreciated!</span></p><p><br></p><p><span style="color: rgb(68, 68, 68);">Thank you and best regards,</span></p>',
      Creator: "Nguyen Van 336",
      Email: "",
      EmailSent: "0",
      FileCount: 0,
      Files: "[]",
      Level: 1,
      PublicDate: "1685336400",
      Title:
        "[ITO/BPO]_ About edit-time/Leave/Absence/OT application's registration for E-TimeSheet on website in May. 2023",
      Total: 3,
      Type: "",
      isDraft: false,
    },
    {
      AnnouncementID: "{2C59C9A0-6D17-4518-9144-F286A8D906BC}",
      Code: "336",
      Content:
        '<p><span style="color: rgb(68, 68, 68);">Dear all Managers/ Section Chiefs/ Team Leaders,</span></p><p><br></p><p><span style="color: rgb(68, 68, 68);">Thank you so much for your kind support&nbsp;as always!</span></p><p><br></p><p><span style="color: rgb(68, 68, 68);">Due to the necessary of sending attendance report to customer earlier, please kindly let me remind&nbsp;about these issues&nbsp;as following:</span></p><p><span style="color: rgb(68, 68, 68);">&nbsp;</span></p><ul><li><strong style="color: rgb(68, 68, 68);">Strictly remind/push your members</strong><span style="color: rgb(68, 68, 68);">&nbsp;to check and&nbsp;</span><strong style="color: rgb(68, 68, 68);">submit all EDIT-TIME/LEAVE/ABSENCE/OT applications (if any)</strong><span style="color: rgb(68, 68, 68);">&nbsp;</span><strong style="color: rgb(230, 0, 0);">from May 1 to May 25, 2023</strong><span style="color: rgb(68, 68, 68);">&nbsp;</span><strong style="color: rgb(68, 68, 68);">by 17:00 today (May 25, 2023)</strong></li><li><span style="color: rgb(68, 68, 68);">In case of&nbsp;</span><strong style="color: rgb(68, 68, 68);">having intention to take leave or plan to work OT from May 26 to May 31, 2023</strong><span style="color: rgb(68, 68, 68);">, please&nbsp;</span><strong style="color: rgb(68, 68, 68);">apply LEAVE/OT application</strong><span style="color: rgb(68, 68, 68);">&nbsp;for those days&nbsp;</span><strong style="color: rgb(68, 68, 68);">in advance by 17:00 today (May 25, 2023).</strong></li><li><span style="color: rgb(68, 68, 68);">Managers, Section Chiefs, Team Leaders, please check your own accounts to approve all applications&nbsp;by&nbsp;17:00&nbsp;May 25, 2023 (today).</span></li></ul><p><span style="color: rgb(68, 68, 68);">&nbsp;</span></p><p><span style="color: rgb(68, 68, 68);">Your cooperation should be highly appreciated!</span></p><p><br></p><p><span style="color: rgb(68, 68, 68);">Thank you and best regards,</span></p>',
      Creator: "Nguyen Van 336",
      Email: "",
      EmailSent: "0",
      FileCount: 0,
      Files: "[]",
      Level: 1,
      PublicDate: "1685336400",
      Title:
        "[ITO/BPO]_ About edit-time/Leave/Absence/OT application's registration for E-TimeSheet on website in May. 2023",
      Total: 3,
      Type: "",
      isDraft: false,
    },
    {
      AnnouncementID: "{2C59C9A0-6D17-4518-9144-F286A8D906BC}",
      Code: "336",
      Content:
        '<p><span style="color: rgb(68, 68, 68);">Dear all Managers/ Section Chiefs/ Team Leaders,</span></p><p><br></p><p><span style="color: rgb(68, 68, 68);">Thank you so much for your kind support&nbsp;as always!</span></p><p><br></p><p><span style="color: rgb(68, 68, 68);">Due to the necessary of sending attendance report to customer earlier, please kindly let me remind&nbsp;about these issues&nbsp;as following:</span></p><p><span style="color: rgb(68, 68, 68);">&nbsp;</span></p><ul><li><strong style="color: rgb(68, 68, 68);">Strictly remind/push your members</strong><span style="color: rgb(68, 68, 68);">&nbsp;to check and&nbsp;</span><strong style="color: rgb(68, 68, 68);">submit all EDIT-TIME/LEAVE/ABSENCE/OT applications (if any)</strong><span style="color: rgb(68, 68, 68);">&nbsp;</span><strong style="color: rgb(230, 0, 0);">from May 1 to May 25, 2023</strong><span style="color: rgb(68, 68, 68);">&nbsp;</span><strong style="color: rgb(68, 68, 68);">by 17:00 today (May 25, 2023)</strong></li><li><span style="color: rgb(68, 68, 68);">In case of&nbsp;</span><strong style="color: rgb(68, 68, 68);">having intention to take leave or plan to work OT from May 26 to May 31, 2023</strong><span style="color: rgb(68, 68, 68);">, please&nbsp;</span><strong style="color: rgb(68, 68, 68);">apply LEAVE/OT application</strong><span style="color: rgb(68, 68, 68);">&nbsp;for those days&nbsp;</span><strong style="color: rgb(68, 68, 68);">in advance by 17:00 today (May 25, 2023).</strong></li><li><span style="color: rgb(68, 68, 68);">Managers, Section Chiefs, Team Leaders, please check your own accounts to approve all applications&nbsp;by&nbsp;17:00&nbsp;May 25, 2023 (today).</span></li></ul><p><span style="color: rgb(68, 68, 68);">&nbsp;</span></p><p><span style="color: rgb(68, 68, 68);">Your cooperation should be highly appreciated!</span></p><p><br></p><p><span style="color: rgb(68, 68, 68);">Thank you and best regards,</span></p>',
      Creator: "Nguyen Van 336",
      Email: "",
      EmailSent: "0",
      FileCount: 0,
      Files: "[]",
      Level: 1,
      PublicDate: "1685336400",
      Title:
        "[ITO/BPO]_ About edit-time/Leave/Absence/OT application's registration for E-TimeSheet on website in May. 2023",
      Total: 3,
      Type: "",
      isDraft: false,
    },
    {
      AnnouncementID: "{2C59C9A0-6D17-4518-9144-F286A8D906BC}",
      Code: "336",
      Content:
        '<p><span style="color: rgb(68, 68, 68);">Dear all Managers/ Section Chiefs/ Team Leaders,</span></p><p><br></p><p><span style="color: rgb(68, 68, 68);">Thank you so much for your kind support&nbsp;as always!</span></p><p><br></p><p><span style="color: rgb(68, 68, 68);">Due to the necessary of sending attendance report to customer earlier, please kindly let me remind&nbsp;about these issues&nbsp;as following:</span></p><p><span style="color: rgb(68, 68, 68);">&nbsp;</span></p><ul><li><strong style="color: rgb(68, 68, 68);">Strictly remind/push your members</strong><span style="color: rgb(68, 68, 68);">&nbsp;to check and&nbsp;</span><strong style="color: rgb(68, 68, 68);">submit all EDIT-TIME/LEAVE/ABSENCE/OT applications (if any)</strong><span style="color: rgb(68, 68, 68);">&nbsp;</span><strong style="color: rgb(230, 0, 0);">from May 1 to May 25, 2023</strong><span style="color: rgb(68, 68, 68);">&nbsp;</span><strong style="color: rgb(68, 68, 68);">by 17:00 today (May 25, 2023)</strong></li><li><span style="color: rgb(68, 68, 68);">In case of&nbsp;</span><strong style="color: rgb(68, 68, 68);">having intention to take leave or plan to work OT from May 26 to May 31, 2023</strong><span style="color: rgb(68, 68, 68);">, please&nbsp;</span><strong style="color: rgb(68, 68, 68);">apply LEAVE/OT application</strong><span style="color: rgb(68, 68, 68);">&nbsp;for those days&nbsp;</span><strong style="color: rgb(68, 68, 68);">in advance by 17:00 today (May 25, 2023).</strong></li><li><span style="color: rgb(68, 68, 68);">Managers, Section Chiefs, Team Leaders, please check your own accounts to approve all applications&nbsp;by&nbsp;17:00&nbsp;May 25, 2023 (today).</span></li></ul><p><span style="color: rgb(68, 68, 68);">&nbsp;</span></p><p><span style="color: rgb(68, 68, 68);">Your cooperation should be highly appreciated!</span></p><p><br></p><p><span style="color: rgb(68, 68, 68);">Thank you and best regards,</span></p>',
      Creator: "Nguyen Van 336",
      Email: "",
      EmailSent: "0",
      FileCount: 0,
      Files: "[]",
      Level: 1,
      PublicDate: "1685336400",
      Title:
        "[ITO/BPO]_ About edit-time/Leave/Absence/OT application's registration for E-TimeSheet on website in May. 2023",
      Total: 3,
      Type: "",
      isDraft: false,
    },
  ]
  const navigator = useNavigation()
  const [searchText, setSearchText] = useState("")

  const [listAnnouncement, setListAnnouncement] = React.useState<
    AnnouncementType[] | null | undefined
  >([])
  const [loading, setLoading] = React.useState(false)
  const [isRefreshing, setIsRefreshing] = React.useState(false)

  useEffect(() => {
    getAnnouncement({
      authToken: authToken,
      body: { ID: null, Group: 0, Page: 0, Fetch: 7 },
    }).then((res) => {
      setListAnnouncement(res)
    })
  }, [])

  const loadMoreData = useCallback(() => {
    if (listAnnouncement?.length % itemNumPerPage !== 0 || isRefreshing) return
    setLoading(true)
    getAnnouncement({
      authToken: authToken,
      body: {
        ID: null,
        Group: 0,
        Page: listAnnouncement?.length / itemNumPerPage,
        Fetch: itemNumPerPage,
      },
    }).then((res) => {
      setListAnnouncement([...listAnnouncement, ...res])
      setLoading(false)
    })
  }, [listAnnouncement])

  const filteredData = listAnnouncement?.filter((item) =>
    item?.Title?.toLowerCase().includes(searchText.toLowerCase()),
  )

  const renderItem = useCallback(({ item }) => {
    return (
      <AnnoucementItem
        title={item.Title}
        content={item.Content}
        publicDate={item.PublicDate}
        onPress={() => {
          navigator.navigate("AnnouncementDetail", { item })
        }}
        // titleStyle={{ height: titleHeight }}
      />
    )
  }, [])
  const hrView = useCallback(
    () => <View style={{ borderBottomColor: "#c4c4c4", borderBottomWidth: 1 }}></View>,
    [],
  )
  const LoadingComponent = useMemo(() => {
    return (
      <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
        <ActivityIndicator size="small" color="#EE4235" testID="iconIndicator" />
      </View>
    )
  }, [])
  const keyExtractor = useCallback((item: any, index: number) => index.toString(), [])

  const insets = useSafeAreaInsets()

  return (
    <Screen
      preset="fixed"
      style={{
        paddingTop: 0,
        //paddingHorizontal: 10,
        backgroundColor: Colors.background,
        flex: 1,
        paddingBottom: insets.bottom,
      }}
    >
      <View
        style={{
          width: "100%",
          // alignItems: "center",

          paddingTop: 10,
          paddingBottom: 10,
          paddingHorizontal: 10,
        }}
      >
        <View style={styles.boxSearch}>
          <View
            style={{
              marginHorizontal: 10,
              justifyContent: "space-between",
              flexDirection: "row",
              alignItems: "center",
            }}
          >
            <TextInput
              placeholder="Search"
              placeholderTextColor={"#BCBEC0"}
              style={{
                fontSize: 14,
                color: "#333333",
                fontFamily: typography.fonts.inter.normal,
                fontWeight: "400",
                paddingTop: 0,
                width: "93%",
              }}
              multiline={true}
              onChangeText={(text) => {
                setSearchText(text)
              }}
            />
            <Feather name="search" size={16} color="#EE4235" />
          </View>
        </View>
      </View>

      <View
        style={{
          width: "100%",
          // backgroundColor: "#ffffff",
          alignSelf: "center",
          marginBottom: 10,
          paddingHorizontal: 10,
        }}
      >
        <FlatList
          data={filteredData}
          renderItem={renderItem}
          style={{}}
          // ItemSeparatorComponent={hrView}
          keyExtractor={keyExtractor}
          onEndReached={loadMoreData}
          onEndReachedThreshold={0.1}
          ListFooterComponent={loading ? LoadingComponent : null}
          refreshControl={
            <RefreshControl
              refreshing={isRefreshing}
              onRefresh={() => {
                if (loading) return
                setIsRefreshing(true)
                getAnnouncement({
                  authToken: authToken,
                  body: { ID: null, Group: 0, Page: 0, Fetch: 7 },
                }).then((res) => {
                  setListAnnouncement(res)
                  setIsRefreshing(false)
                })
              }}
              colors={["#EE4235"]}
              tintColor="#EE4235"
            />
          }
        />
      </View>
    </Screen>
  )
}

const styles = StyleSheet.create({
  boxSearch: {
    width: "100%",
    height: 40,
    flexShrink: 0,
    backgroundColor: Colors.white,
    borderRadius: 5,
    justifyContent: "center",
  },
})
