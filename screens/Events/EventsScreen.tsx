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
import { EventsType } from "../../types/Event.types"
import { RouteProp } from "@react-navigation/native"
import { useIsFocused } from "@react-navigation/native"
import { Modal } from "react-native"
import { TextStyle } from "react-native"
import { EventResponse } from "../../types"
import EventItem from "./common/EventItem"
import { SwipeListView } from "react-native-swipe-list-view"
import { NativeStackNavigationProp } from "@react-navigation/native-stack"
import { MaterialCommunityIcons } from "@expo/vector-icons"
import { typography } from "../../theme"
import { HeaderButtons, Item } from "react-navigation-header-buttons"

type StackParamList = {
  EventsScreen: undefined
  EventModal:
    | {
        employeeId?: string
      }
    | undefined
}

type EventsScreenNavigationProp = NativeStackNavigationProp<StackParamList, "EventsScreen">
type EventsScreenRouteProp = RouteProp<StackParamList, "EventsScreen">

interface Props {
  navigation: EventsScreenNavigationProp
  route: EventsScreenRouteProp
}

const EventsScreen: React.FC<Props> = (props) => {
  const { authenticationStore, reloadStore } = useStores()
  const authToken = authenticationStore.authToken
  const [listEvent, setListEvent] = useState<EventsType[] | null>(null)
  const [isLoading, setIsLoading] = useState<boolean>(false)
  const [page, setPage] = useState<number>(0)
  const [addedItemIds, setAddedItemIds] = useState<string[]>([])
  const [isLoadingModalVisible, setIsLoadingModalVisible] = useState<boolean>(false)
  const [isAllDataLoaded, setIsAllDataLoaded] = useState<boolean>(false)

  const { Events, setProp } = reloadStore
  const isFocused = useIsFocused()

  useEffect(() => {
    getEvent()
  }, [page])

  useEffect(() => {
    if (Events && isFocused) {
      getEvent().finally(() => {
        setProp("Events", false)
      })
    }
  }, [page, Events])

  const getEvent = async () => {
    setIsLoading(true)
    const headers = {
      "X-Access-Token": authToken,
    }
    const body = {
      ID: null,
      Group: 1,
      Page: page,
      Fetch: 10,
    }
    try {
      const response:
        | { error: string | null; data: EventsType[]; success: boolean }
        | FetchProblem = await postFetch(`api/admin/getEvent`, body, headers)

      if (response && !response.error && response.success) {
        if (page === 0) {
          setListEvent(response.data)
          setAddedItemIds(response.data.map((item) => item.EventID))
        } else {
          setListEvent((prevListEvent) => {
            const newData = response.data.filter((item) => !addedItemIds.includes(item.EventID))
            setAddedItemIds((prevAddedItemIds) => [
              ...prevAddedItemIds,
              ...newData.map((item) => item.EventID),
            ])
            return prevListEvent ? [...prevListEvent, ...newData] : newData
          })
          setIsLoading(false)
        }
      }
    } catch (error) {
      console.log("Get event error", error)
    } finally {
      setIsLoading(false)
    }
  }

  const handleOpenModalEditEvent = (employeeId: string) => {
    props.navigation.navigate("EventModal", { employeeId: employeeId })
  }

  const handleDeleteEvent = async (eventId: string) => {
    setIsLoadingModalVisible(true)
    try {
      const headers = {
        "X-Access-Token": authToken,
      }
      const body = {
        EventID: eventId,
      }
      const response: EventResponse | FetchProblem = await postFetch(
        `api/admin/CRUDEvent`,
        body,
        headers,
      )

      if (response && !response.error && response.success) {
        setListEvent(
          (prevListEvent) => prevListEvent?.filter((item) => item.EventID !== eventId) || null,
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
      const total = listEvent[0]?.Total
      const isEndReached = addedItemIds.length >= total
      if (!isEndReached) {
        setPage((prevPage) => prevPage + 10)
      } else {
        setIsAllDataLoaded(true)
      }
    }
  }

  const renderNoDataMessage = () => {
    if (isAllDataLoaded && (!listEvent || listEvent.length === 0)) {
      return <Text>No data available</Text>
    }
    return null
  }

  const renderHiddenItem = (rowData: any, rowMap: any) => {
    return (
      <View key={rowData.item.EventID} style={styles.rowBack}>
        <TouchableOpacity
          onPress={() => {
            rowMap[rowData.item.EventID].closeRow()
            handleOpenModalEditEvent(rowData.item.EventID)
          }}
        >
          <View style={[styles.button, styles.editButton]}>
            <Text>
              <MaterialCommunityIcons name="square-edit-outline" size={24} color={Colors.white} />
            </Text>
          </View>
        </TouchableOpacity>
        <TouchableOpacity
          onPress={() => handleDeleteEvent(rowData.item.EventID)}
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

  const handleDetailEvent = (item: any) => {
    props.navigation.navigate("DetailEvent", { item: item })
  }

  return (
    <View style={styles.container} testID="events-screen">
      <View style={{ flex: 1 }}>
        <View style={{ flex: 1 }} onLayout={(event) => {}}>
          <SwipeListView
            data={listEvent}
            keyExtractor={(item) => item.EventID}
            renderItem={({ item, index }) => {
              return (
                <>
                  <TouchableHighlight
                    underlayColor={Colors.background}
                    onPress={() => handleDetailEvent(item)}
                  >
                    <EventItem item={item} key={index} />
                  </TouchableHighlight>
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
            ListEmptyComponent={renderNoDataMessage()}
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
export default EventsScreen

const styles = StyleSheet.create({
  container: {
    paddingVertical: 10,
    flex: 1,
  },
  modalContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "rgba(0, 0, 0, 0.5)",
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
})
