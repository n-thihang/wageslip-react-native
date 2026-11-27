import React, { useCallback, useEffect } from "react"
import { StyleSheet, View, Dimensions, Platform } from "react-native"
import { Text } from "../../../components"
import { typography } from "../../../theme"
import { TouchableOpacity } from "react-native"
import { MaterialCommunityIcons } from "@expo/vector-icons"
import { AnnoucementItem } from "./AnnouncementItem"
import { useIsFocused, useNavigation } from "@react-navigation/native"
import { ScrollView } from "react-native-gesture-handler"
import { getAnnouncement } from "../../../services/api"
import { AnnouncementType } from "../../../types/Announcement.type"
import { headerStyle } from "../../../constants/TextStyles"

const { width, height } = Dimensions.get("window")
const elementHeight = height * 0.06875
// const titleHeight = height * 0.05
const contentHeight = height * 0.01625
const contentWidth = width * 0.689
export function Announcement(props: any) {
  const data = [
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
  const [listAnnouncement, setListAnnouncement] = React.useState<
    AnnouncementType[] | null | undefined
  >([])
  const isFocused = useIsFocused()
  useEffect(() => {
    if (!isFocused) return
    getAnnouncement({
      authToken: props.authToken,
      body: { ID: null, Group: 0, Page: 0, Fetch: 3 },
    }).then((res) => {
      setListAnnouncement(res)
    })
  }, [isFocused])
  const renderItem = useCallback(({ item }) => {
    return (
      <AnnoucementItem
        title={item.Title ? item.Title : ""}
        content={item.Content ? item.Content : ""}
        publicDate={item.PublicDate ? item.PublicDate : ""}
        onPress={() => {
          navigator.navigate("AnnouncementDetail", { item: item ? item : {} })
        }}
        containerStyle={{ height: elementHeight }}
        // titleStyle={{ height: titleHeight }}
        contentStyle={{ height: contentHeight, width: contentWidth }}
      />
    )
  }, [])
  const keyExtractor = useCallback((item: any, index: number) => index.toString(), [])
  const hrView = useCallback(() => {
    return <View style={{ borderBottomColor: "#c4c4c4", borderBottomWidth: 1 }}></View>
  }, [])
  return (
    <View style={{ width: "100%", marginTop: 20 }}>
      <View style={{ flexDirection: "row", justifyContent: "space-between", marginBottom: 10 }}>
        <Text text="Announcement" style={{ ...headerStyle, alignSelf: "center" }}></Text>
        <TouchableOpacity
          onPress={() => {
            navigator.navigate("Announcement")
          }}
          style={{ flexDirection: "row", alignItems: "center" }}
        >
          <Text
            text="View all"
            style={{
              fontFamily: typography.fonts.inter.normal,
              fontSize: 14,
              fontWeight: "400",
              color: "#EE4235",
              textAlign: "center",
            }}
          ></Text>
          <MaterialCommunityIcons name="chevron-right" size={20} color="#EE4235" />
        </TouchableOpacity>
      </View>

      <ScrollView>
        {listAnnouncement?.map((item, index) => {
          return (
            <View key={index}>
              {renderItem({ item })}
              {/* {index < listAnnouncement.length - 1 && hrView()} */}
            </View>
          )
        })}
      </ScrollView>
    </View>
  )
}

const styles = StyleSheet.create({})
