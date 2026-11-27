import { Screen, Text } from "../../components"
import React, { useCallback, useEffect, useState } from "react"
import {
  View,
  StyleSheet,
  TouchableWithoutFeedback,
  ImageSourcePropType,
  ActivityIndicator,
} from "react-native"
import { FlatList, RefreshControl } from "react-native-gesture-handler"
import EventItem from "./component/EventItem"
import { useNavigation } from "@react-navigation/native"
import { EventsType } from "../../types/Event.types"
import { getEvent } from "../../services/api"
import Colors from "../../constants/Colors"
import { useSafeAreaInsets } from "react-native-safe-area-context"
import { useStores } from "../../models"
export const UserEventsScreen = (props: any) => {
  const data = [
    {
      EventID: "{C5ACC49C-43FB-43C1-A621-54C9C910064A}",
      Title: "123123",
      Content: "<p>123123123123</p>",
      Cover: "public/uploads/image/events/1689154320.jpg",
      PublicDate: "1689154311",
      isDraft: false,
      Readed: 0,
      Total: 5,
    },
    {
      EventID: "{E932BF3C-2340-4B82-A026-6816E1603CE7}",
      Title: "Test2",
      Content: "<p>Test test</p>",
      Cover: null,
      PublicDate: "1689556453",
      isDraft: false,
      Readed: 0,
      Total: 5,
    },
    {
      EventID: "{E932BF3C-2340-4B82-A026-6816E1603CE7}",
      Title: "Test2",
      Content: "<p>Test test</p>",
      Cover: null,
      PublicDate: "1689556453",
      isDraft: false,
      Readed: 0,
      Total: 5,
    },
    {
      EventID: "{E932BF3C-2340-4B82-A026-6816E1603CE7}",
      Title: "Test2",
      Content: "<p>Test test</p>",
      Cover: null,
      PublicDate: "1689556453",
      isDraft: false,
      Readed: 0,
      Total: 5,
    },
    {
      EventID: "{E932BF3C-2340-4B82-A026-6816E1603CE7}",
      Title: "Test2",
      Content: "<p>Test test</p>",
      Cover: null,
      PublicDate: "1689556453",
      isDraft: false,
      Readed: 0,
      Total: 5,
    },
    {
      EventID: "{5DEBFEE6-D795-4E34-996B-23F8F2E0BACB}",
      Title: "T-Shirt Design",
      Content:
        '<p><strong style="color: rgb(0, 0, 0);">Lorem Ipsum</strong><span style="color: rgb(0, 0, 0);">&nbsp;is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry\'s standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book. It has survived not only five centuries, but also the leap into electronic typesetting, remaining essentially unchanged. It was popularised in the 1960s with the release of Letraset sheets containing Lorem Ipsum passages, and more recently with desktop publishing software like Aldus PageMaker including versions of Lorem Ipsum.</span></p>',
      Cover: "public/uploads/image/events/1688432478.jpg",
      PublicDate: "1688099368",
      isDraft: false,
      Readed: 0,
      Total: 5,
    },
    {
      EventID: "{2057740A-F4A0-4CDD-8E57-679D844713B2}",
      Title:
        '[All-hcm] [CSR]Hoạt động quyên góp tự thiện "Pink Ribbon Donation"/ピンクリボン募金活動',
      Content:
        '<p><span style="color: rgb(68, 68, 68);">Thân gửi các thành viên PTV-HCM,</span></p><p><span style="color: rgb(68, 68, 68);">&nbsp;</span></p><p><span style="color: rgb(68, 68, 68);">Em là Uyên, bộ phận Tổng vụ.&nbsp;</span></p><p><span style="color: rgb(68, 68, 68);">Em sẽ là người phụ trách phong trào CSR của Pasona Tech Việt Nam trong hoạt động quyên góp từ thiện lần này.</span></p><p><span style="color: rgb(68, 68, 68);">&nbsp;</span></p><p><span style="color: rgb(68, 68, 68);">Nhằm hưởng ứng hoạt động “Pink day” vào ngày 19 hằng tháng của Hiệp hội Ung thư Nhật Bản, Pasona Tech Việt Nam&nbsp;</span></p><p><span style="color: rgb(68, 68, 68);">tiến hành tổ chức hoạt động gây quỹ từ thiện “Pink Ribon Donation” như sau:</span></p><p><span style="color: rgb(68, 68, 68);">&nbsp;</span></p><ol><li><strong style="color: rgb(68, 68, 68);">Hình thức gây quỹ:</strong></li></ol><p><span style="color: rgb(68, 68, 68);">\tThực hiện quyên góp bằng tiền mặt vào thùng từ thiện tại văn phòng E-town và Vincom</span></p><p><span style="color: rgb(68, 68, 68);">\t&nbsp;</span></p><ol><li><strong style="color: rgb(68, 68, 68);">Thời gian &amp; Địa điểm:</strong></li></ol><p><span style="color: rgb(68, 68, 68);">\tTừ ngày 14/06/2023 đến hết ngày 22/06/2023</span></p><p><span style="color: rgb(68, 68, 68);">\tThực hiện gây quỹ tại văn phòng E-town và Vincom</span></p><p><span style="color: rgb(68, 68, 68);">\t&nbsp;</span></p><ol><li><strong style="color: rgb(68, 68, 68);">Mục đích gây quỹ:</strong></li></ol><p><span style="color: rgb(68, 68, 68);">\tSố tiền quyên góp được tại 2 văn phòng sẽ đươc quyên tặng cho Bệnh viện Ung Bướu&nbsp;</span></p><p><span style="color: rgb(68, 68, 68);">&nbsp;</span></p><p><span style="color: rgb(68, 68, 68);">Vui lòng xem file đính kèm để biết thông tin cụ thể về hoạt động và hình ảnh về góc từ thiện.</span></p><p><span style="color: rgb(68, 68, 68);">Mọi thắc mắc vui lòng liên hệ :&nbsp;</span><a href="mailto:dn-anhuyen@pasonatech.vn" rel="noopener noreferrer" target="_blank" style="color: rgb(68, 68, 68);">dn-anhuyen@pasonatech.vn</a><span style="color: rgb(68, 68, 68);">&nbsp;(Ms. Uyên)</span></p><p><span style="color: rgb(68, 68, 68);">&nbsp;</span></p><p><span style="color: rgb(68, 68, 68);">Rất mong nhận được sự đóng góp nhiệt tình từ phía tập thể anh chị em nhân viên.</span></p><p><span style="color: rgb(68, 68, 68);">--------------------------------------------------------------------------------------</span></p><p><span style="color: rgb(68, 68, 68);">各位</span></p><p><span style="color: rgb(68, 68, 68);">&nbsp;</span></p><p><span style="color: rgb(68, 68, 68);">お疲れ様です。</span></p><p><span style="color: rgb(68, 68, 68);">人事総務部のUyenです。</span></p><p><span style="color: rgb(68, 68, 68);">今回はパソナテック・ベトナムのCSR活動の寄付活動を担当します。</span></p><p><span style="color: rgb(68, 68, 68);">⽇本対がん協会の毎⽉19⽇の『ピンクの⽇』の活動に呼応するため、パソナテックベトナムは、</span></p><p><span style="color: rgb(68, 68, 68);">「ピンクリボン募⾦」のチャリティー募⾦運動を実施いたします。</span></p><p><span style="color: rgb(68, 68, 68);">活動の内容は以下となります。</span></p><p><span style="color: rgb(68, 68, 68);">&nbsp;</span></p><p><span style="color: rgb(68, 68, 68);">&nbsp;</span></p><ol><li><strong style="color: rgb(68, 68, 68);">実施形式</strong></li></ol><p><span style="color: rgb(68, 68, 68);">E-town&nbsp;及びVincom&nbsp;オフィスに置く慈善箱に現⾦で直接寄付</span></p><ol><li><strong style="color: rgb(68, 68, 68);">時期と場所</strong></li></ol><p><span style="color: rgb(68, 68, 68);">2023年6⽉14⽇から2023年6⽉22⽇まで</span></p><p><span style="color: rgb(68, 68, 68);">E-town及びVincomオフィス</span></p><ol><li><strong style="color: rgb(68, 68, 68);">目的</strong></li></ol><p><span style="color: rgb(68, 68, 68);">E-town&nbsp;及びVincomオフィスでの寄付⾦は、腫瘍病院への寄付に使⽤されます。</span></p><p><span style="color: rgb(68, 68, 68);">&nbsp;</span></p><p><span style="color: rgb(68, 68, 68);">ご質問等ございましたら、Uyenまでご連絡お願い致します。</span></p><p><span style="color: rgb(68, 68, 68);">Ms. Uyen:&nbsp;</span><a href="mailto:dn-anhuyen@pasonatech.vn" rel="noopener noreferrer" target="_blank" style="color: rgb(68, 68, 68);">dn-anhuyen@pasonatech.vn</a></p><p><span style="color: rgb(68, 68, 68);">&nbsp;</span></p><p><span style="color: rgb(68, 68, 68);">皆様の積極的なご参加をお待ちしております！</span></p>',
      Cover: "public/uploads/image/events/1688105043.jpg",
      PublicDate: "1688099139",
      isDraft: false,
      Readed: 0,
      Total: 5,
    },
    {
      EventID: "{2057740A-F4A0-4CDD-8E57-679D844713B2}",
      Title:
        '[All-hcm] [CSR]Hoạt động quyên góp tự thiện "Pink Ribbon Donation"/ピンクリボン募金活動',
      Content:
        '<p><span style="color: rgb(68, 68, 68);">Thân gửi các thành viên PTV-HCM,</span></p><p><span style="color: rgb(68, 68, 68);">&nbsp;</span></p><p><span style="color: rgb(68, 68, 68);">Em là Uyên, bộ phận Tổng vụ.&nbsp;</span></p><p><span style="color: rgb(68, 68, 68);">Em sẽ là người phụ trách phong trào CSR của Pasona Tech Việt Nam trong hoạt động quyên góp từ thiện lần này.</span></p><p><span style="color: rgb(68, 68, 68);">&nbsp;</span></p><p><span style="color: rgb(68, 68, 68);">Nhằm hưởng ứng hoạt động “Pink day” vào ngày 19 hằng tháng của Hiệp hội Ung thư Nhật Bản, Pasona Tech Việt Nam&nbsp;</span></p><p><span style="color: rgb(68, 68, 68);">tiến hành tổ chức hoạt động gây quỹ từ thiện “Pink Ribon Donation” như sau:</span></p><p><span style="color: rgb(68, 68, 68);">&nbsp;</span></p><ol><li><strong style="color: rgb(68, 68, 68);">Hình thức gây quỹ:</strong></li></ol><p><span style="color: rgb(68, 68, 68);">\tThực hiện quyên góp bằng tiền mặt vào thùng từ thiện tại văn phòng E-town và Vincom</span></p><p><span style="color: rgb(68, 68, 68);">\t&nbsp;</span></p><ol><li><strong style="color: rgb(68, 68, 68);">Thời gian &amp; Địa điểm:</strong></li></ol><p><span style="color: rgb(68, 68, 68);">\tTừ ngày 14/06/2023 đến hết ngày 22/06/2023</span></p><p><span style="color: rgb(68, 68, 68);">\tThực hiện gây quỹ tại văn phòng E-town và Vincom</span></p><p><span style="color: rgb(68, 68, 68);">\t&nbsp;</span></p><ol><li><strong style="color: rgb(68, 68, 68);">Mục đích gây quỹ:</strong></li></ol><p><span style="color: rgb(68, 68, 68);">\tSố tiền quyên góp được tại 2 văn phòng sẽ đươc quyên tặng cho Bệnh viện Ung Bướu&nbsp;</span></p><p><span style="color: rgb(68, 68, 68);">&nbsp;</span></p><p><span style="color: rgb(68, 68, 68);">Vui lòng xem file đính kèm để biết thông tin cụ thể về hoạt động và hình ảnh về góc từ thiện.</span></p><p><span style="color: rgb(68, 68, 68);">Mọi thắc mắc vui lòng liên hệ :&nbsp;</span><a href="mailto:dn-anhuyen@pasonatech.vn" rel="noopener noreferrer" target="_blank" style="color: rgb(68, 68, 68);">dn-anhuyen@pasonatech.vn</a><span style="color: rgb(68, 68, 68);">&nbsp;(Ms. Uyên)</span></p><p><span style="color: rgb(68, 68, 68);">&nbsp;</span></p><p><span style="color: rgb(68, 68, 68);">Rất mong nhận được sự đóng góp nhiệt tình từ phía tập thể anh chị em nhân viên.</span></p><p><span style="color: rgb(68, 68, 68);">--------------------------------------------------------------------------------------</span></p><p><span style="color: rgb(68, 68, 68);">各位</span></p><p><span style="color: rgb(68, 68, 68);">&nbsp;</span></p><p><span style="color: rgb(68, 68, 68);">お疲れ様です。</span></p><p><span style="color: rgb(68, 68, 68);">人事総務部のUyenです。</span></p><p><span style="color: rgb(68, 68, 68);">今回はパソナテック・ベトナムのCSR活動の寄付活動を担当します。</span></p><p><span style="color: rgb(68, 68, 68);">⽇本対がん協会の毎⽉19⽇の『ピンクの⽇』の活動に呼応するため、パソナテックベトナムは、</span></p><p><span style="color: rgb(68, 68, 68);">「ピンクリボン募⾦」のチャリティー募⾦運動を実施いたします。</span></p><p><span style="color: rgb(68, 68, 68);">活動の内容は以下となります。</span></p><p><span style="color: rgb(68, 68, 68);">&nbsp;</span></p><p><span style="color: rgb(68, 68, 68);">&nbsp;</span></p><ol><li><strong style="color: rgb(68, 68, 68);">実施形式</strong></li></ol><p><span style="color: rgb(68, 68, 68);">E-town&nbsp;及びVincom&nbsp;オフィスに置く慈善箱に現⾦で直接寄付</span></p><ol><li><strong style="color: rgb(68, 68, 68);">時期と場所</strong></li></ol><p><span style="color: rgb(68, 68, 68);">2023年6⽉14⽇から2023年6⽉22⽇まで</span></p><p><span style="color: rgb(68, 68, 68);">E-town及びVincomオフィス</span></p><ol><li><strong style="color: rgb(68, 68, 68);">目的</strong></li></ol><p><span style="color: rgb(68, 68, 68);">E-town&nbsp;及びVincomオフィスでの寄付⾦は、腫瘍病院への寄付に使⽤されます。</span></p><p><span style="color: rgb(68, 68, 68);">&nbsp;</span></p><p><span style="color: rgb(68, 68, 68);">ご質問等ございましたら、Uyenまでご連絡お願い致します。</span></p><p><span style="color: rgb(68, 68, 68);">Ms. Uyen:&nbsp;</span><a href="mailto:dn-anhuyen@pasonatech.vn" rel="noopener noreferrer" target="_blank" style="color: rgb(68, 68, 68);">dn-anhuyen@pasonatech.vn</a></p><p><span style="color: rgb(68, 68, 68);">&nbsp;</span></p><p><span style="color: rgb(68, 68, 68);">皆様の積極的なご参加をお待ちしております！</span></p>',
      Cover: "public/uploads/image/events/1688105043.jpg",
      PublicDate: "1688099139",
      isDraft: false,
      Readed: 0,
      Total: 5,
    },
  ]

  const {
    authenticationStore: { authToken },
  } = useStores()
  const visibleNum = 5

  const navigator = useNavigation()

  const [listEvent, setListEvent] = React.useState<EventsType[] | null | undefined>([])
  const [loading, setLoading] = React.useState<boolean>(false)
  const [isRefreshing, setIsRefreshing] = React.useState<boolean>(false)
  useEffect(() => {
    getEvent({ authToken: authToken }).then((res) => {
      setListEvent(res)
    })
  }, [])

  const loadMoreData = useCallback(() => {
    if (isRefreshing || listEvent.length % 5 !== 0) return
    setLoading(true)
    getEvent({ authToken: authToken, skip: listEvent.length + visibleNum }).then((res) => {
      setListEvent([...listEvent, ...res])
      setLoading(false)
    })
  }, [listEvent])

  const renderItem = useCallback(({ item }) => {
    const source: ImageSourcePropType = item.Cover ? { uri: item.Cover } : { uri: null }
    item.Cover = source.uri

    return (
      <TouchableWithoutFeedback
        onPress={() => {
          navigator.navigate("DetailEvent", { item: item })
        }}
      >
        <View>
          <EventItem item={item} />
        </View>
      </TouchableWithoutFeedback>
    )
  }, [])

  const LoadingComponent = () => {
    return (
      <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
        <ActivityIndicator size="small" color="#EE4235" testID="iconIndicator" />
      </View>
    )
  }

  const keyExtractor = useCallback((item: any, index: any) => index.toString(), [])
  const hrView = useCallback(() => <View style={{ ...styles.hr, marginVertical: 10 }} />, [])
  const inset = useSafeAreaInsets()

  return (
    <View
      style={{
        paddingBottom: 20,
        paddingTop: 10,
      }}
    >
      <View
        style={{
          width: "100%",
          alignSelf: "center",
          // backgroundColor: Colors.primary,
          paddingBottom: inset.bottom,
        }}
      >
        {listEvent?.length > 0 ? (
          <>
            {/* {loading && LoadingComponent()} */}
            <FlatList
              data={listEvent}
              initialNumToRender={visibleNum}
              renderItem={renderItem}
              // ItemSeparatorComponent={hrView}
              keyExtractor={keyExtractor}
              onEndReached={loadMoreData}
              onEndReachedThreshold={0.1}
              scrollEnabled={true}
              // style={{ paddingHorizontal: 20 }}
              refreshControl={
                <RefreshControl
                  refreshing={isRefreshing}
                  onRefresh={() => {
                    if (loading) return
                    setIsRefreshing(true)
                    getEvent({ authToken: authToken }).then((res) => {
                      setListEvent(res)
                      setIsRefreshing(false)
                    })
                  }}
                  colors={["#EE4235"]}
                  tintColor="#EE4235"
                />
              }
              ListFooterComponent={loading ? LoadingComponent : <></>}
            />
          </>
        ) : (
          <View
            style={{ width: "100%", height: 200, justifyContent: "center", alignItems: "center" }}
          >
            <Text>No data</Text>
          </View>
        )}
      </View>
    </View>
  )
}

const styles = StyleSheet.create({
  hr: {
    borderBottomColor: "#c4c4c4",
    borderBottomWidth: 1,
    width: "100%",
  },
})
