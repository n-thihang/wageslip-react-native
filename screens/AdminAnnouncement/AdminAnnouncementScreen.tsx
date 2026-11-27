import React, { useEffect, useRef, useState } from "react"
import {
  StyleSheet,
  View,
  Text,
  TouchableOpacity,
  ViewStyle,
  FlatList,
  Platform,
  ActivityIndicator,
  TouchableHighlight,
} from "react-native"
import { useStores } from "../../models"
import { FetchProblem, postFetch } from "../../services/fetch"
import Colors from "../../constants/Colors"
import { RouteProp } from "@react-navigation/native"
import { useIsFocused } from "@react-navigation/native"
import { Modal } from "react-native"
import { TextStyle } from "react-native"
import { SwipeListView } from "react-native-swipe-list-view"
import { NativeStackNavigationProp } from "@react-navigation/native-stack"
import { MaterialCommunityIcons } from "@expo/vector-icons"
import { typography } from "../../theme"
import { HeaderButtons, Item } from "react-navigation-header-buttons"
import AnnouncementItem from "./common/AnnouncementItem"
import { AnnouncementType } from "../../types/Announcement.type"
import { AnnoucementResponse } from "../../types"
import { getAnnouncement } from "../../services/api"

type StackParamList = {
  AdminAnnouncementScreen: undefined
  AnnouncementModal:
    | {
        announcementId?: string
      }
    | undefined
}

type AdminAnnouncementScreenNavigationProp = NativeStackNavigationProp<
  StackParamList,
  "AdminAnnouncementScreen"
>
type AdminAnnouncementScreenRouteProp = RouteProp<StackParamList, "AdminAnnouncementScreen">

interface Props {
  navigation: AdminAnnouncementScreenNavigationProp
  route: AdminAnnouncementScreenRouteProp
}

const AdminAnnouncementScreen: React.FC<Props> = (props) => {
  const { authenticationStore, reloadStore } = useStores()
  const authToken = authenticationStore.authToken

  const [listAnnouncement, setListAnnouncement] = useState<AnnouncementType[] | null>(null)
  const [isLoading, setIsLoading] = useState<boolean>(false)
  const [page, setPage] = useState<number>(0)
  const [addedItemIds, setAddedItemIds] = useState<string[]>([])
  const [isLoadingModalVisible, setIsLoadingModalVisible] = useState<boolean>(false)
  const [isAllDataLoaded, setIsAllDataLoaded] = useState<boolean>(false)

  const { AdminAnnouncement, setProp } = reloadStore
  const isFocused = useIsFocused()

  useEffect(() => {
    getListAnnouncement()
  }, [page])

  useEffect(() => {
    if (AdminAnnouncement && isFocused) {
      getListAnnouncement().finally(() => {
        setProp("AdminAnnouncement", false)
      })
    }
  }, [page, AdminAnnouncement])

  const getListAnnouncement = async () => {
    setIsLoading(true)

    getAnnouncement({
      authToken: authToken,
      body: { ID: null, Group: 1, Page: page, Fetch: 10 },
    }).then((response) => {
      if (page === 0) {
        setListAnnouncement(response)
        setAddedItemIds(response.map((item) => item.AnnouncementID))
      } else {
        setListAnnouncement((prevListEvent) => {
          const newData = response.filter((item) => !addedItemIds.includes(item.AnnouncementID))
          setAddedItemIds((prevAddedItemIds) => [
            ...prevAddedItemIds,
            ...newData.map((item) => item.AnnouncementID),
          ])
          return prevListEvent ? [...prevListEvent, ...newData] : newData
        })
        setIsLoading(false)
      }
    })
    setIsLoading(false)
    // setIsLoading(false)

    // const headers = {
    //   "X-Access-Token": authToken,
    // }
    // const body = {
    //   ID: null,
    //   Group: 1,
    //   Page: page,
    //   Fetch: 10,
    // }
    // try {
    //   const response:
    //     | { error: string | null; data: AnnouncementType[]; success: boolean }
    //     | FetchProblem = await postFetch(`api/admin/getannouncement`, body, headers)

    //   if (response && !response.error && response.success) {
    //     if (page === 0) {
    //       setListAnnouncement(response.data)
    //       setAddedItemIds(response.data.map((item) => item.AnnouncementID))
    //     } else {
    //       setListAnnouncement((prevListEvent) => {
    //         const newData = response.data.filter(
    //           (item) => !addedItemIds.includes(item.AnnouncementID),
    //         )
    //         setAddedItemIds((prevAddedItemIds) => [
    //           ...prevAddedItemIds,
    //           ...newData.map((item) => item.AnnouncementID),
    //         ])
    //         return prevListEvent ? [...prevListEvent, ...newData] : newData
    //       })
    //       setIsLoading(false)
    //     }
    //   }
    // } catch (error) {
    //   console.log("Get event error", error)
    // } finally {
    //   setIsLoading(false)
    // }
  }

  const handleOpenModalEditEvent = (announcementId: string) => {
    props.navigation.navigate("AnnouncementModal", { announcementId: announcementId })
  }

  const handleDeleteAnnouncement = async (announcementId: string) => {
    setIsLoadingModalVisible(true)
    try {
      const headers = {
        "X-Access-Token": authToken,
      }
      const body = {
        CUD: 2,
        Title: null,
        Content: null,
        Type: null,
        PublicDate: null,
        AddFiles: [],
        DeleteFiles: [],
        AnnouncementID: announcementId,
      }
      const response: AnnoucementResponse | FetchProblem = await postFetch(
        `api/admin/CRUDAnnouncement`,
        body,
        headers,
      )

      if (response && !response.error && response.success) {
        setListAnnouncement(
          (prevListEvent) =>
            prevListEvent?.filter((item) => item.AnnouncementID !== announcementId) || null,
        )
      }
    } catch (error) {
      console.log("Delete event error:", error)
    } finally {
      setIsLoadingModalVisible(false)
    }
  }

  const handleEndReached = () => {
    if (!isLoading && !isAllDataLoaded) {
      const total = listAnnouncement[0]?.Total
      const isEndReached = addedItemIds.length >= total
      if (!isEndReached) {
        setPage((prevPage) => prevPage + 10)
      } else {
        setIsAllDataLoaded(true)
      }
    }
  }

  const renderNoDataMessage = () => {
    if (isAllDataLoaded && (!listAnnouncement || listAnnouncement.length === 0)) {
      return <Text>No data available</Text>
    }
    return null
  }

  const renderHiddenItem = (rowData: any, rowMap: any) => {
    return (
      <View key={rowData.item.AnnouncementID} style={styles.rowBack}>
        <TouchableOpacity
          onPress={() => {
            rowMap[rowData.item.AnnouncementID].closeRow()
            handleOpenModalEditEvent(rowData.item.AnnouncementID)
          }}
        >
          <View style={[styles.button, styles.editButton]}>
            <Text>
              <MaterialCommunityIcons name="square-edit-outline" size={24} color={Colors.white} />
            </Text>
          </View>
        </TouchableOpacity>
        <TouchableOpacity
          onPress={() => handleDeleteAnnouncement(rowData.item.AnnouncementID)}
          testID="delete-button"
        >
          <View style={[styles.button, styles.deleteButton]}>
            <Text>
              <MaterialCommunityIcons
                name="delete-outline"
                size={24}
                color={Colors.white}
                accessibilityLabel="Delete"
              />
            </Text>
          </View>
        </TouchableOpacity>
      </View>
    )
  }

  const handleDetailAnnouncement = (item: any) => {
    props.navigation.navigate("AnnouncementDetail", { item: item })
  }

  return (
    <View style={styles.container}>
      <View style={{ flex: 1 }}>
        <View style={{ flex: 1 }} onLayout={(event) => {}}>
          <SwipeListView
            data={listAnnouncement}
            keyExtractor={(item) => item.AnnouncementID}
            renderItem={({ item, index }) => {
              return (
                <>
                  <View>
                    <TouchableHighlight
                      underlayColor={Colors.background}
                      onPress={() => handleDetailAnnouncement(item)}
                    >
                      <AnnouncementItem item={item} key={index} />
                    </TouchableHighlight>
                  </View>
                </>
              )
            }}
            renderHiddenItem={(rowData, rowMap) => {
              return renderHiddenItem(rowData, rowMap)
            }}
            rightOpenValue={-150}
            friction={10}
            tension={40}
            closeOnRowOpen={true}
            disableRightSwipe
            directionalDistanceChangeThreshold={0.5}
            progressViewOffset={0.5}
            onEndReached={handleEndReached}
            initialNumToRender={6}
            style={{ flex: 1, marginBottom: Platform.OS === "ios" ? 0 : 40 }}
            ListFooterComponent={
              isLoading ? <ActivityIndicator size="small" color={Colors.primary} /> : null
            }
            // ListEmptyComponent={renderNoDataMessage()}
            refreshing={isLoading && page === 0}
          />
        </View>
      </View>
      <Modal
        visible={isLoadingModalVisible}
        transparent
        animationType="fade"
        testID="loading-modal"
      >
        <View style={styles.modalContainer}>
          <ActivityIndicator size="large" color={Colors.primary} />
        </View>
      </Modal>
    </View>
  )
}
export default AdminAnnouncementScreen

const styles = StyleSheet.create({
  container: {
    paddingVertical: 10,
    flex: 1,
  },
  eventContainer: {
    display: "flex",
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingTop: 10,
    paddingBottom: 10,
    paddingLeft: 12,
    paddingRight: 12,
    borderRadius: 5,
    backgroundColor: "#fff",
    marginBottom: 10,
  },
  modalContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "rgba(0, 0, 0, 0.5)",
  },
  modalContent: {
    backgroundColor: "#FFF",
    padding: 20,
    borderRadius: 5,
    width: "90%",
  },
  modalMessage: {
    fontSize: 18,
    marginVertical: 20,
    color: Colors.black,
    textAlign: "center",
  },
  outerContainer: {
    marginBottom: 20,
  },
  buttonContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
  },

  wrapItemEvent: {
    // marginBottom: 10,
  },
  button: {
    justifyContent: "center",
    alignItems: "center",
    width: 75,
  },

  buttonText: {
    color: "white",
    fontWeight: "bold",
  },

  rowBack: {
    flex: 1,
    flexDirection: "row",
    justifyContent: "flex-end",
    alignItems: "center",
    marginBottom: 10,
    height: "100%",
  },

  editButton: {
    backgroundColor: Colors.blue,
    padding: 10,
    height: "98%",
    border: "none",
  },

  deleteButton: {
    backgroundColor: Colors.primary,
    padding: 10,
    height: "98%",
    border: "none",
  },

  eventContent: {
    display: "flex",
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 5,
  },
  eventContentTxt: {
    justifyContent: "space-between",
  },
  txtContent: {
    color: "#333",
    fontSize: 14,
    fontFamily: typography.fonts.inter.medium,
  },
  txtContentDes: {
    fontSize: 14,
    color: Colors.grey,
  },
})
