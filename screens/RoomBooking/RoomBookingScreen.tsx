import {
  ViewStyle,
  View,
  Text,
  TextStyle,
  Pressable,
  TouchableHighlight,
  TouchableOpacity,
  Modal,
  ActivityIndicator,
  TouchableWithoutFeedback,
} from "react-native"
import {
  CalendarProvider,
  WeekCalendar,
  Calendar,
  TimelineList,
  TimelineProps,
  TimelineEventProps,
} from "react-native-calendars"
import React, { Reducer } from "react"
import { Screen } from "../../components/container/Screen"
import { FetchProblem, postFetch } from "../../services/fetch"
import { useStores } from "../../models"
import { formatDateString, months } from "../../utils/formatDate"
import { RoomBookingType } from "../../types/RoomBooking.types"
import { BookingItem } from "./common/BookingItem"
import { NavigationProp, useIsFocused } from "@react-navigation/native"
import { ReponseCreateApplication } from "../../types"
import { MaterialCommunityIcons } from "@expo/vector-icons"
import { typography } from "../../theme"
import { SwipeListView } from "react-native-swipe-list-view"
import Colors from "../../constants/Colors"
import { Button } from "../../components/button/Button"
import { HeaderButtons, Item } from "react-navigation-header-buttons"
type Props = {
  navigation: NavigationProp<any>
}
type Items = { title: string; data: RoomBookingType[] }
type ModeType = "Month" | "Week" | "Day" | "Event"
interface State {
  items: { [date: string]: TimelineProps["events"] }
  timer: Date
  loading: boolean
  mode: ModeType
  showMode: boolean
  list: RoomBookingType[]
  showModalMonth: boolean
  showModalItem: boolean
  item: RoomBookingType
}
type ActionType =
  | { type: "SET_ITEMS"; payload: { [date: string]: TimelineProps["events"] } }
  | { type: "SET_TIMER"; payload: Date }
  | { type: "SET_LOADING"; payload: boolean }
  | {
      type: "SET_LOADING_AND_ITEMS"
      payload: { items: { [date: string]: TimelineProps["events"] }; loading: boolean }
    }
  | {
      type: "SET_LOADING_AND_ITEMS_AND_LIST"
      payload: {
        items: { [date: string]: TimelineProps["events"] }
        loading: boolean
        list: RoomBookingType[]
      }
    }
  | { type: "SET_MODE"; payload: ModeType }
  | { type: "SET_SHOWMODE"; payload: boolean }
  | { type: "SET_SHOWMODALMONTH"; payload: boolean }
  | { type: "SET_SHOWMODALITEM"; payload: boolean }
  | { type: "SET_ITEM"; payload: RoomBookingType }
  | { type: "SET_SHOWMODE_AND_MODE"; payload: { mode: ModeType; showMode: boolean } }
  | { type: "SET_SHOWITEM_AND_ITEM"; payload: { item: RoomBookingType; showModalItem: boolean } }
  | { type: "SET_SHOWMONTH_AND_TIMER"; payload: { timer: Date; showModalMonth: boolean } }
  | { type: "SET_LIST"; payload: RoomBookingType[] }

const reducer: Reducer<State, ActionType> = (state, action) => {
  switch (action.type) {
    case "SET_ITEMS":
      return { ...state, items: action.payload }
    case "SET_TIMER":
      return { ...state, timer: action.payload }
    case "SET_LOADING":
      return { ...state, loading: action.payload }
    case "SET_MODE":
      return { ...state, mode: action.payload }
    case "SET_SHOWMODE":
      return { ...state, showMode: action.payload }
    case "SET_SHOWMODALMONTH":
      return { ...state, showModalMonth: action.payload }
    case "SET_SHOWMODALITEM":
      return { ...state, showModalItem: action.payload }
    case "SET_ITEM":
      return { ...state, item: action.payload }
    case "SET_SHOWMODE_AND_MODE":
      return { ...state, showMode: action.payload.showMode, mode: action.payload.mode }
    case "SET_SHOWMONTH_AND_TIMER":
      state = {
        ...state,
        showModalMonth: action.payload.showModalMonth,
        timer: action.payload.timer,
      }
      return state
    case "SET_LIST":
      return { ...state, list: action.payload }
    case "SET_SHOWITEM_AND_ITEM":
      return { ...state, item: action.payload.item, showModalItem: action.payload.showModalItem }
    case "SET_LOADING_AND_ITEMS_AND_LIST":
      return {
        ...state,
        list: action.payload.list,
        loading: action.payload.loading,
        items: action.payload.items,
      }
  }
}
const initialState: State = {
  items: {},
  timer: new Date(),
  loading: false,
  mode: "Month",
  showMode: false,
  list: [],
  showModalMonth: false,
  showModalItem: false,
  item: undefined,
}
const multiDot = [
  { key: 1, color: "#1E88E5" },
  { key: 2, color: "#8A8D93" },
  { key: 3, color: "#EE4235" },
  { key: 4, color: "#9E3737" },
]
export const RoomBookingScreen = (props: Props) => {
  const { authenticationStore, reloadStore } = useStores()
  const { setProp, RoomBooking } = reloadStore
  const { authToken } = authenticationStore
  const isFocused = useIsFocused()
  const [state, dispatch] = React.useReducer(reducer, initialState)
  const [isSwipeListViewOpen, setIsSwipeListViewOpen] = React.useState<boolean>(false)
  const { items, timer, loading, mode, showMode, list, item, showModalItem, showModalMonth } = state
  const refSwipeListView = React.useRef()

  React.useEffect(() => {
    props.navigation.setOptions({
      headerRight: () => {
        return (
          <HeaderButtons>
            <Item
              title="calendar-month"
              iconSize={26}
              iconName="calendar-month"
              IconComponent={MaterialCommunityIcons}
              color="#EE4235"
              onPress={() => {
                dispatch({ type: "SET_SHOWMODE", payload: !showMode })
              }}
            />
            <Item
              title="plus-circle-outline"
              iconSize={26}
              iconName="plus-circle-outline"
              IconComponent={MaterialCommunityIcons}
              color="#EE4235"
              onPress={() => props.navigation?.navigate(`CreateBooking`)}
            />
          </HeaderButtons>
        )
      },
    })
  }, [])

  React.useEffect(() => {
    if (RoomBooking && isFocused) {
      const { firstDay, lastDay } = getFirstAndLastDayOfMonth(timer)
      getMeetingRoom(
        formatDateString(firstDay, "yyyy-mm-dd"),
        formatDateString(lastDay, "yyyy-mm-dd"),
      ).finally(() => {
        setProp("RoomBooking", false)
      })
    }
  }, [RoomBooking])

  React.useEffect(() => {
    if (
      list &&
      list.length > 0 &&
      timer.getMonth() === new Date(list[0].Date).getMonth() &&
      timer.getFullYear() === new Date(list[0].Date).getFullYear()
    ) {
    } else {
      const { firstDay, lastDay } = getFirstAndLastDayOfMonth(timer)
      getMeetingRoom(
        formatDateString(firstDay, "yyyy-mm-dd"),
        formatDateString(lastDay, "yyyy-mm-dd"),
      )
    }
  }, [timer])

  const getMeetingRoom = async (StartDate: string, EndDate: string) => {
    try {
      dispatch({ type: "SET_LOADING", payload: true })
      const response:
        | { error: string | null; data: RoomBookingType[]; success: boolean }
        | FetchProblem = await postFetch(
        `api/room/bookinglist`,
        {
          StartDate: StartDate,
          EndDate: EndDate,
        },
        { "X-Access-Token": authToken },
      )
      if (!response.error && response.success) {
        dispatch({
          type: "SET_LOADING_AND_ITEMS_AND_LIST",
          payload: {
            items: handleEventByDate(response.data),
            list: response.data,
            loading: false,
          },
        })
      } else {
        dispatch({
          type: "SET_LOADING_AND_ITEMS_AND_LIST",
          payload: {
            items: handleEventByDate([]),
            list: [],
            loading: false,
          },
        })
      }
      return []
    } catch (error) {}
  }
  const getFirstAndLastDayOfMonth = (date) => {
    const firstDay = new Date(date.getFullYear(), date.getMonth(), 1)
    const lastDay = new Date(date.getFullYear(), date.getMonth() + 1, 0)

    return {
      firstDay: firstDay,
      lastDay: lastDay,
    }
  }
  const handleDeletePress = async (BookingId: number) => {
    try {
      const response: ReponseCreateApplication | FetchProblem = await postFetch(
        `api/room/update`,
        {
          BookingID: BookingId,
          CUD: 2,
          Date: null,
          Desc: null,
          EndTime: null,
          StartTime: null,
          RoomID: null,
          Title: null,
        },
        {
          "X-Access-Token": authToken,
        },
      )
      if (response.success) {
        const newList = list.filter((e) => e.ID !== BookingId)
        dispatch({ type: "SET_LIST", payload: newList })
      }
    } catch (error) {
      console.log(error)
    }
  }
  const handleEditPress = React.useCallback((data: RoomBookingType) => {
    props.navigation.navigate("CreateBooking", { item: data })
  }, [])
  const handleSelectItem = (data: RoomBookingType) => {
    dispatch({ type: "SET_SHOWITEM_AND_ITEM", payload: { item: data, showModalItem: true } })
  }
  const selectMode = (mode: ModeType) => {
    dispatch({ type: "SET_SHOWMODE_AND_MODE", payload: { mode: mode, showMode: false } })
  }
  const markedCalendar = React.useMemo(() => {
    let itemList = {}
    if (!list || list.length === 0) return {}
    list.forEach((element) => {
      const dateStr = formatDateString(new Date(element.Date), "yyyy-mm-dd")
      if (itemList[dateStr]) {
        const index = itemList[dateStr].dots.findIndex((e) => e.key === element.RoomID)
        if (index === -1)
          itemList[dateStr].dots.push(multiDot.find((e) => e.key === element.RoomID))
      } else {
        itemList[dateStr] = {
          marked: true,
          dots: [multiDot.find((e) => e.key === element.RoomID)],
          selected: dateStr === formatDateString(timer, "yyyy-mm-dd"),
        }
      }
    })
    return itemList
  }, [list, timer])
  const _renderHiddenItem = (rowData, rowMap) => {
    return (
      <View style={[$rowBack, { right: isSwipeListViewOpen ? -150 : 0 }]}>
        <TouchableOpacity
          onPress={() => {
            rowMap[rowData.item.ID].closeRow()
            handleEditPress(rowData.item)
          }}
        >
          <View style={[$button, $editButton]}>
            <MaterialCommunityIcons name="square-edit-outline" size={24} color={Colors.white} />
          </View>
        </TouchableOpacity>
        <TouchableOpacity
          onPress={() => {
            handleDeletePress(rowData.item.ID)
          }}
        >
          <View style={[$button, $deleteButton]}>
            <MaterialCommunityIcons name="delete-outline" size={24} color={Colors.white} />
          </View>
        </TouchableOpacity>
      </View>
    )
  }
  const _renderItem = ({ index, item, separators }) => {
    return (
      <Pressable
        key={index}
        onPress={() => {
          handleSelectItem(item)
        }}
      >
        <BookingItem item={item} />
      </Pressable>
    )
  }
  const handleEventByDate = (list: RoomBookingType[]) => {
    let eventsByDate = {}
    if (!list || list.length === 0) return {}
    list.forEach((element) => {
      const dateStr = formatDateString(new Date(element.Date), "yyyy-mm-dd")
      if (eventsByDate[dateStr]) {
        eventsByDate[dateStr].push({
          start: formatDateString(new Date(parseInt(element.StartTime)), "yyyy-mm-dd hh:mm:ss"),
          end: formatDateString(new Date(parseInt(element.EndTime)), "yyyy-mm-dd hh:mm:ss"),
          title: element.Title,
          summary: element.Description,
          color: multiDot.find((e) => e.key === element.RoomID).color,
          data: element,
        })
      } else {
        eventsByDate[dateStr] = [
          {
            start: formatDateString(new Date(parseInt(element.StartTime)), "yyyy-mm-dd hh:mm:ss"),
            end: formatDateString(new Date(parseInt(element.EndTime)), "yyyy-mm-dd hh:mm:ss"),
            title: element.Title,
            summary: element.Description,
            color: multiDot.find((e) => e.key === element.RoomID).color,
            data: element,
          },
        ]
      }
    })
    return eventsByDate as { [date: string]: TimelineProps["events"] }
  }
  const _renderEvent = (e) => {
    const item = e.data as RoomBookingType
    const startTime = new Date(parseInt(item.StartTime))
    const endTime = new Date(parseInt(item.EndTime))
    const startTimeStr = formatDateString(startTime, "hh:mm")
    const endTimeStr = formatDateString(endTime, "hh:mm")
    return (
      <View style={{ flex: 1, paddingLeft: 10 }}>
        <Text numberOfLines={1} style={{ fontSize: 12, fontFamily: typography.fonts.inter.bold }}>
          {item.Title}
        </Text>
        <Text
          numberOfLines={1}
          style={{ fontSize: 10, fontFamily: typography.fonts.inter.normal, color: "#333" }}
        >
          {item.Description}
        </Text>
        <Text
          numberOfLines={1}
          style={{ fontSize: 10, fontFamily: typography.fonts.inter.normal, color: "#333" }}
        >
          {startTimeStr} - {endTimeStr}
        </Text>
      </View>
    )
  }

  const onSelectMonth = (month: number) => {
    let newTimer = new Date(timer)
    newTimer.setMonth(month)
    dispatch({
      type: "SET_SHOWMONTH_AND_TIMER",
      payload: { showModalMonth: false, timer: newTimer },
    })
  }
  return (
    <Screen
      preset="fixed"
      contentContainerStyle={$screenContentContainer}
      // safeAreaEdges={["bottom"]}
      style={{ backgroundColor: "#F3F4F6" }}
    >
      <TouchableWithoutFeedback
        style={{ flex: 1, width: "100%", height: "100%", backgroundColor: "black" }}
        onLongPress={() => {
          dispatch({ type: "SET_SHOWMODALMONTH", payload: true })
        }}
      >
        <View style={{ flex: 1 }}>
          {/* Mode */}
          {mode === "Week" || mode === "Event" ? (
            <View style={$headerContainer}>
              <Text style={$textHeader}>{formatDateString(timer, "MM-yyyy")}</Text>
            </View>
          ) : (
            ""
          )}

          {showMode && (
            <View style={[$headerContainer, { maxHeight: 55, minHeight: 55, paddingBottom: 0 }]}>
              <Pressable
                style={$buttonContainer}
                onPress={() => {
                  selectMode("Month")
                }}
              >
                <MaterialCommunityIcons
                  name="calendar-month"
                  size={20}
                  color={mode === "Month" ? "#EE4235" : "#333"}
                />
                <Text style={[$textButton, { color: mode === "Month" ? "#EE4235" : "#333" }]}>
                  Month
                </Text>
              </Pressable>
              <Pressable
                style={$buttonContainer}
                onPress={() => {
                  selectMode("Week")
                }}
              >
                <MaterialCommunityIcons
                  name="calendar-range-outline"
                  size={20}
                  color={mode === "Week" ? "#EE4235" : "#333"}
                />
                <Text style={[$textButton, { color: mode === "Week" ? "#EE4235" : "#333" }]}>
                  Week
                </Text>
              </Pressable>
              <Pressable
                style={$buttonContainer}
                onPress={() => {
                  selectMode("Event")
                  dispatch({ type: "SET_SHOWMODALMONTH", payload: true })
                }}
              >
                <MaterialCommunityIcons
                  name="calendar-text-outline"
                  size={20}
                  color={mode === "Event" ? "#EE4235" : "#333"}
                />
                <Text style={[$textButton, { color: mode === "Event" ? "#EE4235" : "#333" }]}>
                  Event
                </Text>
              </Pressable>
            </View>
          )}
          {/* Content Mode = Month */}
          {mode === "Month" && (
            <>
              <Calendar
                // initialDate={formatDateString(new Date(), "yyyy-mm-dd")}
                enableSwipeMonths={true}
                theme={{
                  selectedDayBackgroundColor: "#FDCEDF",
                  todayTextColor: "red",
                  selectedDayTextColor: "#FFFFFF",
                }}
                disableAllTouchEventsForDisabledDays={true}
                disableArrowLeft={true}
                disableArrowRight={true}
                hideArrows={true}
                onDayPress={(e) => {
                  dispatch({ type: "SET_TIMER", payload: new Date(e.timestamp) })
                }}
                onMonthChange={(date) =>
                  dispatch({ type: "SET_TIMER", payload: new Date(date.timestamp) })
                }
                markedDates={markedCalendar}
                markingType="multi-dot"
                style={{ marginTop: 10 }}
              />
              {/*  */}
              {list.filter(
                (e) =>
                  formatDateString(new Date(e.Date), "yyyy-mm-dd") ===
                  formatDateString(timer, "yyyy-mm-dd"),
              ).length === 0 && (
                <View style={{ justifyContent: "center", alignItems: "center", flex: 1 }}>
                  <Text>No data available</Text>
                </View>
              )}
              <SwipeListView
                ref={refSwipeListView}
                keyExtractor={(item) => item.ID}
                style={{ marginTop: 10 }}
                data={list.filter(
                  (e) =>
                    formatDateString(new Date(e.Date), "yyyy-mm-dd") ===
                    formatDateString(timer, "yyyy-mm-dd"),
                )}
                renderItem={_renderItem}
                renderHiddenItem={(rowData, rowMap) => _renderHiddenItem(rowData, rowMap)}
                rightOpenValue={-150}
                friction={10}
                tension={40}
                closeOnRowOpen={true}
                disableRightSwipe
              />
            </>
          )}
          {/* Content Mode = Week */}
          {mode === "Week" && (
            <CalendarProvider
              date={formatDateString(new Date(timer), "yyyy-mm-dd")}
              style={{ flex: 0, backgroundColor: "#ffffff" }}
              onMonthChange={(date) =>
                dispatch({ type: "SET_TIMER", payload: new Date(date.timestamp) })
              }
            >
              <WeekCalendar
                firstDay={1}
                theme={{
                  selectedDayBackgroundColor: "#FDCEDF",
                  todayTextColor: "#0D6EFD",
                  selectedDayTextColor: "#FFFFFF",
                }}
                allowShadow={false}
                markingType="multi-dot"
                markedDates={markedCalendar}
                style={{}}
              />
              <TimelineList
                events={items}
                timelineProps={{
                  format24h: true,
                  onEventPress: (e: TimelineEventProps & { data: RoomBookingType }) => {
                    e?.data ? handleSelectItem(e?.data) : ""
                  },
                  start: 0,
                  end: 24,
                  overlapEventsSpacing: 8,
                  rightEdgeSpacing: 24,
                  renderEvent: _renderEvent,
                }}
                showNowIndicator
                initialTime={{ hour: 8, minutes: 0 }}
              />
            </CalendarProvider>
          )}
          {/* Content Mode = Week */}
          {mode === "Event" && (
            <>
              {list.length === 0 && (
                <View style={{ justifyContent: "center", alignItems: "center", flex: 1 }}>
                  <Text>No data available</Text>
                </View>
              )}
              <SwipeListView
                keyExtractor={(item) => item.ID}
                style={{ marginTop: 10 }}
                data={list}
                renderItem={_renderItem}
                renderHiddenItem={(rowData, rowMap) => _renderHiddenItem(rowData, rowMap)}
                rightOpenValue={-150}
                friction={10}
                tension={40}
                closeOnRowOpen={true}
                disableRightSwipe
              />
            </>
          )}
          {loading && (
            <ActivityIndicator
              color={"red"}
              size={25}
              style={{ justifyContent: "center", alignItems: "center" }}
            />
          )}
          {/* Select Month For Event */}
          <Modal animationType="slide" transparent={true} visible={showModalMonth}>
            <View style={{ flex: 1, backgroundColor: "rgba(0, 0, 0, 0.3)" }}>
              <TouchableOpacity
                style={$container}
                activeOpacity={1}
                onPressOut={() => {
                  dispatch({ type: "SET_SHOWMODALMONTH", payload: false })
                }}
              ></TouchableOpacity>
              <View style={[$containerModal, { paddingHorizontal: 0 }]}>
                <View
                  style={{
                    display: "flex",
                    flexDirection: "row",
                    justifyContent: "center",
                    width: "100%",
                    alignItems: "center",
                    marginBottom: 10,
                    borderBottomWidth: 1,
                    paddingBottom: 10,
                    borderBottomColor: "rgba(204, 204, 204, 0.47)",
                  }}
                >
                  <Text style={[$textTitleHeader, { textAlign: "center" }]}>Select month</Text>
                </View>
                <View
                  style={{
                    display: "flex",
                    flexWrap: "wrap",
                    flexDirection: "row",
                    width: "100%",
                    rowGap: 10,
                    columnGap: 10,
                    justifyContent: "center",
                    alignItems: "center",
                  }}
                >
                  {months.map((month, index) => {
                    return (
                      <TouchableOpacity
                        key={index}
                        style={[
                          $buttonMonth,
                          { backgroundColor: timer.getMonth() === index ? "#FDCEDF" : "#fff" },
                        ]}
                        onPress={() => {
                          onSelectMonth(index)
                        }}
                      >
                        <Text style={[$textMonth]}>{month.slice(0, 3)}</Text>
                      </TouchableOpacity>
                    )
                  })}
                </View>
              </View>
            </View>
          </Modal>
          {/* Content Item*/}
          <Modal animationType="slide" transparent={true} visible={showModalItem}>
            <View style={{ flex: 1, backgroundColor: "rgba(0, 0, 0, 0.3)" }}>
              <TouchableOpacity
                style={$container}
                activeOpacity={1}
                onPressOut={() => {
                  dispatch({ type: "SET_SHOWMODALITEM", payload: false })
                }}
              ></TouchableOpacity>
              <View style={$containerModal}>
                <View
                  style={{
                    display: "flex",
                    flexDirection: "row",
                    justifyContent: "space-between",
                    width: "100%",
                    alignItems: "center",
                    marginBottom: 10,
                  }}
                >
                  <Text style={$textTitleHeader}>{item?.RoomName}</Text>
                  {/* <TouchableOpacity testID="buttonCancel">
                    <AntDesign name="closecircleo" size={25} color="red" testID="iconButton" style={{backgroundColor:"#FDCEDF",borderRadius:25}}/>
                  </TouchableOpacity> */}
                </View>
                <Text style={$textTitle}>{item?.Title}</Text>
                <Text style={$textTitleContent}>
                  Date :{" "}
                  <Text style={$textContent}>
                    {formatDateString(new Date(item?.Date), "dd/mm/yyyy")}
                  </Text>
                </Text>
                <Text style={$textTitleContent}>
                  Description : <Text style={$textContent}>{item?.Description}</Text>
                </Text>
                <Text style={$textTitleContent}>
                  Creator : <Text style={$textContent}>{item?.EmpName}</Text>
                </Text>
                <Text style={$textTitleContent}>
                  Department : <Text style={$textContent}>{item?.Dept}</Text>
                </Text>
                <View
                  style={{
                    flexDirection: "row",
                    justifyContent: "space-between",
                    alignItems: "center",
                    width: "100%",
                    columnGap: 10,
                  }}
                >
                  <Button
                    style={[$buttonModal, { backgroundColor: "#1E88E5" }]}
                    pressedStyle={{ backgroundColor: "rgba(0, 0, 255, 0.28)" }}
                    textStyle={[$textButtonModal]}
                    text=""
                    tx="label.update"
                    onPress={() => {
                      handleEditPress(item), dispatch({ type: "SET_SHOWMODALITEM", payload: false })
                    }}
                  ></Button>
                  <Button
                    style={[$buttonModal, { backgroundColor: "#EE4235" }]}
                    pressedStyle={{ backgroundColor: "#FDCEDF" }}
                    textStyle={[$textButtonModal]}
                    text=""
                    tx="label.delete"
                    onPress={() => {
                      handleDeletePress(item.ID),
                        dispatch({ type: "SET_SHOWMODALITEM", payload: false })
                    }}
                  ></Button>
                </View>
              </View>
            </View>
          </Modal>
        </View>
      </TouchableWithoutFeedback>
    </Screen>
  )
}
const $screenContentContainer: ViewStyle = {
  flex: 1,
  flexDirection: "column",
  justifyContent: "flex-start",
  paddingBottom: 20,
}
const $headerContainer: ViewStyle = {
  flex: 1,
  maxHeight: 45,
  minHeight: 45,
  justifyContent: "space-between",
  alignItems: "center",
  flexDirection: "row",
  marginTop: 10,
  paddingVertical: 5,
  paddingHorizontal: 10,
  backgroundColor: "#FFFFFF",
}
const $textHeader: TextStyle = {
  color: "#333",
  fontFamily: typography.fonts.inter.bold,
  fontSize: 18,
  fontStyle: "normal",
  fontWeight: "500",
  //lineHeight: 18,
  textAlign: "center",
  //marginTop: 10,
}
const $buttonContainer: ViewStyle = {
  //flex: 1,
  flexDirection: "column",
  justifyContent: "center",
  alignItems: "center",
}
const $textButton: TextStyle = {
  color: "#333",
  fontFamily: typography.fonts.inter.normal,
  fontSize: 12,
  fontStyle: "normal",
  fontWeight: "400",
  lineHeight: 12,
  padding: 4,
}
const $rowBack: ViewStyle = {
  flex: 1,
  flexDirection: "row",
  justifyContent: "flex-end",
  alignItems: "center",
  marginBottom: 10,
  height: "100%",
  borderWidth: 1,
  borderColor: Colors.background,
}
const $button: ViewStyle = {
  justifyContent: "center",
  alignItems: "center",
  width: 75,
}
const $editButton: ViewStyle = {
  backgroundColor: Colors.blue,
  //padding: 10,
  flex: 1,
  height: "100%",
}
const $deleteButton: ViewStyle = {
  backgroundColor: Colors.primary,
  //padding: 10,
  flex: 1,
  height: "100%",
}
const $container: ViewStyle = {
  flex: 1,
  flexDirection: "column-reverse",
  // backgroundColor: "rgba(0, 0, 0, 0.3)",
}
const $containerModal: ViewStyle = {
  backgroundColor: "#fff",
  borderTopLeftRadius: 15,
  borderTopRightRadius: 15,
  shadowColor: "#000",
  shadowOffset: { height: 10, width: 0 },
  shadowOpacity: 0.07,
  shadowRadius: 25.5,
  elevation: 5,
  display: "flex",
  flexDirection: "column",
  alignItems: "flex-start",
  paddingHorizontal: 10,
  paddingVertical: 20,
  gap: 10,
}
const $textContent: TextStyle = {
  color: "#333",
  fontFamily: typography.fonts.inter.normal,
  fontSize: 12,
  fontStyle: "normal",
  fontWeight: "400",
  lineHeight: 12,
}
const $textTitleHeader: TextStyle = {
  color: "#333",
  fontFamily: typography.fonts.inter.bold,
  fontSize: 16,
  fontStyle: "normal",
  fontWeight: "600",
  lineHeight: 16,
  textAlign: "center",
}
const $textTitleContent: TextStyle = {
  color: "#333",
  fontFamily: typography.fonts.inter.normal,
  fontSize: 12,
  fontStyle: "normal",
  fontWeight: "500",
  lineHeight: 12,
}
const $textTitle: TextStyle = {
  color: "#333",
  fontFamily: typography.fonts.inter.medium,
  fontSize: 14,
  fontStyle: "normal",
  fontWeight: "500",
  lineHeight: 14,
}
const $buttonModal: ViewStyle = {
  minHeight: 40,
  flex: 1,
  borderWidth: 0,
}
const $textButtonModal: TextStyle = {
  color: "#fff",
  textAlign: "center",
  fontFamily: typography.fonts.inter.bold,
  fontSize: 16,
  fontStyle: "normal",
  fontWeight: "700",
}
const $buttonMonth: ViewStyle = { flexBasis: "30%", padding: 10, borderRadius: 5 }
const $textMonth: TextStyle = {
  textAlign: "center",
  fontFamily: typography.fonts.inter.medium,
  fontSize: 14,
  fontStyle: "normal",
  fontWeight: "500",
}
export default RoomBookingScreen
