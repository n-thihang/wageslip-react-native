import {
  View,
  Text,
  ViewStyle,
  TextStyle,
  ActivityIndicator,
  ScrollView,
  Dimensions,
} from "react-native"
import { Screen } from "../../components/container/Screen"
import { useStores } from "../../models"
import { Ionicons } from "@expo/vector-icons"
import { FetchProblem, postFetch } from "../../services/fetch"
import React, { useCallback, useEffect, useState } from "react"
import TabBody from "../../components/tab/Tab"
import { typography } from "../../theme"

type Props = {}
export type RoomListResponse = { Items: string; ID: number; Name: string; Branch: string; Image }

export const InfoRoom = (props: Props) => {
  const { authenticationStore } = useStores()
  const { authToken } = authenticationStore

  const [rooms, setRooms] = useState<RoomListResponse[]>([])
  const [loading, setLoading] = React.useState<boolean>(false)
  const ScrollRef = React.useRef<ScrollView>(null)
  const _renderRoomList = useCallback(() => {
    if (rooms && rooms.length > 0) {
      return rooms.map((e, i) => <TabBody key={i} data={e} last={i === rooms.length - 1} />)
    }
    return <></>
  }, [rooms])
  const getRoomList = async () => {
    setLoading(true)
    try {
      const response:
        | { error: string | null; data: RoomListResponse[]; success: boolean }
        | FetchProblem = await postFetch("api/room/list", {}, { "X-Access-Token": authToken })
      if (response.success) {
        setRooms(response.data)
      }
      setLoading(false)
    } catch (error) {
      console.log(error)
    }
  }
  useEffect(() => {
    getRoomList()
  }, [])

  return (
    <Screen
      preset="scroll"
      contentContainerStyle={$screenContentContainer}
      safeAreaEdges={["bottom"]}
      style={{ backgroundColor: "#fff" }}
    >
      <View style={$card}>
        {/* <Text style={$textHeader}>Room infomation</Text> */}

        <View style={[$cardBody]}>
          <View style={[$titleBody]}>
            <Ionicons
              name="bookmark"
              size={24}
              color="#EE4235"
              style={$iconTitle}
              allowFontScaling={true}
            />
            <Text style={$textTitle}>hcm head office</Text>
          </View>
          <ScrollView ref={ScrollRef} style={{}}>
            {loading && <ActivityIndicator testID="loading" color={"red"} size={25} />}
            {!loading && (
              <View testID="containerRoomList" style={[$contentBody]}>
                {_renderRoomList()}
              </View>
            )}
          </ScrollView>
        </View>
      </View>
    </Screen>
  )
}

export default InfoRoom
const $screenContentContainer: ViewStyle = {
  flex: 1,
  flexDirection: "row",
}
const $card: ViewStyle = {
  flex: 1,
  // paddingHorizontal: 10,
  marginBottom: 10,
}
const $textHeader: TextStyle = {
  marginTop: 20,
  marginBottom: 8,
  color: "#333",
  fontFamily: typography.fonts.inter.medium,
  fontStyle: "normal",
  fontSize: 18,
  fontWeight: "500",
  lineHeight: 20,
  paddingLeft: 10,
}
const $cardBody: ViewStyle = {
  borderRadius: 5,
  //padding: 8,
  // shadowColor: "#000000",
  // shadowOffset: { height: 10, width: 0 },
  // shadowOpacity: 0.1,
  // shadowRadius: 25.5,
  // elevation: 5,
  display: "flex",
  flexDirection: "column",
  backgroundColor: "#fff",
  flex: 1,
}
const $titleBody: ViewStyle = {
  display: "flex",
  flexDirection: "row",
  alignItems: "center",
  marginTop: 10,
  marginBottom: 7,
  marginLeft: 5,
  height: 25,
}
const $iconTitle: TextStyle = {
  marginRight: 3,
  fontWeight: "900",
}
const $contentBody: ViewStyle = {
  display: "flex",
  flexDirection: "column",
  //marginHorizontal: 12,
}
const $textTitle: TextStyle = {
  color: "#8A8D93",
  fontFamily: typography.fonts.inter.medium,
  fontSize: 14,
  fontStyle: "normal",
  fontWeight: "900",
  //lineHeight: 16,
}
