import {
  View,
  ViewStyle,
  FlatList,
  TextStyle,
  ActivityIndicator,
  Platform,
  Pressable,
  Dimensions,
} from "react-native"
import React from "react"
import { Screen } from "../../components/container/Screen"
import { Button } from "../../components/button/Button"
import DateTimePickerModal from "react-native-modal-datetime-picker"
import { formatDateString } from "../../utils/formatDate"
import { ApplicationType, EmployeeType, MemberType, TimeSheetType } from "../../types"
import { NavigationProp, ParamListBase, RouteProp } from "@react-navigation/native"
import { useStores } from "../../models"
import { typography } from "../../theme"
import TimesheetReducer from "../../models/reducers/TimesheetReducer"
import { Text } from "../../components/input/Text"
import TabSheet from "./common/TabSheet"
import { FetchProblem, postFetch } from "../../services/fetch"
import DropDownPicker from "../../components/react-native-dropdown-picker"

type StackParamList = {
  CheckTimeSheet: { location: 0 | 1 | 2 }
}

interface PropsNaviagtion {
  navigation: NavigationProp<ParamListBase>
  route: RouteProp<StackParamList, "CheckTimeSheet">
}

interface Props extends PropsNaviagtion {}

export const CheckTimesheetScreen: React.FC<Props> = (props) => {
  const width = Dimensions.get("window").width
  const { authenticationStore } = useStores()
  const { authToken } = authenticationStore
  const initialState = {
    loading: false,
    data: null as TimeSheetType[] | null,
    list: null as TimeSheetType[] | null,
    applications: null as ApplicationType[] | null,
    members: [] || null,
    index: 0,
    timer: new Date(),
    employee: null,
    snapShotEmployee: "",
    employees: [],
    show: false,
    showMembers: false,
  }
  const [state, dispatch] = React.useReducer(TimesheetReducer, initialState)
  const [employee, setEmployee] = React.useState()
  const flatListRef = React.useRef<FlatList>(null)
  const { location } = props.route.params
  const {
    loading,
    data,
    list,
    applications,
    members,
    index,
    timer,

    employees,
    show,
    showMembers,
    snapShotEmployee,
  } = state

  const fetchTimeSheet = async () => {
    dispatch({ type: "SET_LOADING", payload: true })
    try {
      const response:
        | { error: string | null; data: TimeSheetType[]; success: boolean }
        | FetchProblem = await postFetch(
        `api/admin/getemptimesheet`,
        {
          month: ("0" + (timer.getMonth() + 1)).slice(-2),
          year: timer.getFullYear(),
          emp: employee,
          location: location,
        },
        { "X-Access-Token": authToken },
      )
      if (response.success) {
        // const { data, index } = handleDataChange(response.data, timer)
        return {
          list: response.data,
          index: 0,
        }
      } else {
        return { list: [], index: -1 }
      }
    } catch (e) {
      return { list: [], index: -1 }
    }
  }

  const fetchSentApplication = async () => {
    try {
      const response:
        | { error: string | null; data: ApplicationType[]; success: boolean }
        | FetchProblem = await postFetch(
        `api/application/getsentapplications`,
        {
          month: ("0" + (timer.getMonth() + 1)).slice(-2),
          year: timer.getFullYear(),
          emp: employee,
          location: location,
        },
        { "X-Access-Token": authToken },
      )
      if (response.success) {
        return { applications: response.data }
      } else {
        return { applications: [] }
      }
    } catch (e) {
      return { applications: [] }
    } finally {
    }
  }

  const fetchTimeSheetAndApplication = async () => {
    const fetchTimeSheet_process = fetchTimeSheet()
    const fetchSentApplication_process = fetchSentApplication()

    const { list, index } = await fetchTimeSheet_process
    const { applications } = await fetchSentApplication_process
    dispatch({
      type: "SET_LIST_LOADING_INDEX_APPLICATION",
      payload: {
        applications: applications,
        index: 0,
        list: list,
        loading: false,
        snapShotEmployee: employee,
      },
    })
  }

  const fetchEmp = async () => {
    try {
      const response:
        | { error: string | null; data: EmployeeType[]; success: boolean }
        | FetchProblem = await postFetch(
        `api/admin/getemplist`,
        {
          location: location,
          allEmp: 0,
        },
        { "X-Access-Token": authToken },
      )
      if (!response.error && response.success) {
        if (response.data.length > 0) {
          let memberList = response.data.map((e) => {
            return { label: `${e.Code} | ${e.Name} | ${e.Dept} | ${e.Position}`, value: e.Code }
          })
          let convertMember = response.data.map((e) => {
            return {
              Code: e.Code,
              Name: e.Name,
              Sex: e.Sex,
              Text: `${e.Code} | ${e.Name}`,
              Title: e.Position,
            } as MemberType
          })
          return dispatch({
            type: "SET_MEMBER_AND_EMPLOYEES",
            payload: { members: convertMember, employees: memberList },
          })
        }
        return dispatch({
          type: "SET_MEMBER_AND_EMPLOYEES",
          payload: { members: [], employees: [] },
        })
      } else {
        return dispatch({
          type: "SET_MEMBER_AND_EMPLOYEES",
          payload: { members: [], employees: [] },
        })
      }
    } catch (error) {}
  }

  React.useEffect(() => {
    try {
      if (
        list &&
        list.length > 0 &&
        timer.getMonth() === new Date(list[0].day).getMonth() &&
        timer.getFullYear() === new Date(list[0].day).getFullYear() &&
        employee === snapShotEmployee
      ) {
      } else {
        if (employee) fetchTimeSheetAndApplication()
      }
    } catch (error) {
      console.error(error)
    }
  }, [timer, employee])

  React.useEffect(() => {
    try {
      fetchEmp()
    } catch (error) {
      console.error(error)
    }
  }, [])

  const filterApplicationByTitle = (title: string, appType: string | null, value: string) => {
    if (!state.applications || state.applications.length === 0) {
      return []
    }

    const filteredApplications = state.applications.filter((application) => {
      if (appType && application.AppType !== appType) {
        return false
      }

      const applicationDate = new Date(application.DatEffect)
      const filterDate = new Date(value)

      return (
        application.Title === title &&
        applicationDate.getDate() === filterDate.getDate() &&
        applicationDate.getMonth() === filterDate.getMonth()
      )
    })

    return filteredApplications
  }

  const navigateToScreen = (
    props: PropsNaviagtion,
    value: string,
    type: string,
    filterTitle: string | null,
    filterSubtitle: string | null,
  ) => {
    const filteredApplications = filterApplicationByTitle(filterTitle, filterSubtitle, value)

    const screenParams = {
      date: value,
      data: filteredApplications.length > 0 ? filteredApplications : null,
      type,
      code: filteredApplications.length > 0 ? filteredApplications[0].RequestCode : null,
      role: "Check",
    }
    // const screenName = filteredApplications.length > 0 ? "Application" : "EditTime"
    if (filteredApplications.length > 0)
      props.navigation.navigate("CheckListTimesheet", { ...screenParams })

    // props.navigation.navigate("TabTimeSheetNavigator", {
    //   screen: screenName,
    //   params: screenParams,
    // })
  }

  const changeToEditTime = React.useCallback(
    (value, type: "In time" | "Out time" | "Going out" | "Day Off" | "OT" | "Menstrual Time") => {
      try {
        //if (employee !== getProp("Code")) return
        switch (type) {
          case "In time":
            navigateToScreen(props, value, type, "Edit Time", "Check In")
            break
          case "Out time":
            navigateToScreen(props, value, type, "Edit Time", "Check Out")
            break
          case "Going out":
            navigateToScreen(props, value, type, "Out Time", null)
            break
          case "Day Off":
            navigateToScreen(props, value, type, "Absent", null)
            break
          case "OT":
            navigateToScreen(props, value, type, "Over Time", null)
            break
          case "Menstrual Time":
            navigateToScreen(props, value, type, "Menstrual Time", null)
            break
          default:
            navigateToScreen(props, value, type, null, null)
            break
        }
      } catch (error) {}
    },
    [state.applications],
  )

  const onSelectPicker = React.useCallback((value: string) => {
    dispatch({ type: "SET_EMPLOYEE", payload: value })
  }, [])

  const onHidePicker = React.useCallback(() => {
    dispatch({ type: "SET_SHOW_MEMBERS", payload: false })
  }, [])

  const onPress = React.useCallback(() => {
    dispatch({ type: "SET_SHOW_MEMBERS", payload: true })
  }, [])

  const onScrollToIndexFailed = React.useCallback(() => {
    const wait = new Promise((resolve) => setTimeout(resolve, 500))
    wait.then(() => {
      flatListRef.current?.scrollToIndex({
        animated: false,
        viewPosition: 0.5,
        index: index,
      })
    })
  }, [index])

  const keyExtractor = React.useCallback((item) => item.day, [])

  const _renderItemFlatList = React.useCallback(
    ({ item, index }) => {
      return (
        <TabSheet
          onHandle={changeToEditTime}
          key={index}
          icon="calendar"
          labelIcon="Date"
          data={item}
          sex={members.find((e) => e.Code === employee)?.Sex}
        />
      )
    },
    [state.applications, state.list],
  )

  return (
    <Screen
      preset="scroll"
      contentContainerStyle={$screenContentContainer}
      // safeAreaEdges={["bottom"]}
    >
      <View testID="header-container" style={[$containerHeader, { zIndex: 2000 }]}>
        <Button
          testID="headerButton"
          text={formatDateString(new Date(timer.setDate(index + 1)), "dd/mm/yyyy").trim()}
          style={[$textInput, $textPlaceholder, { justifyContent: "flex-start" }]}
          textStyle={[$buttonSelect, { marginLeft: 10 }]}
          onPress={() => {
            dispatch({ type: "SET_SHOW", payload: true })
          }}
        ></Button>
        <DateTimePickerModal
          testID="DatePicker"
          accentColor="black"
          themeVariant="light"
          isDarkModeEnabled={false}
          textColor="#EE4235"
          buttonTextColorIOS="#EE4235"
          timePickerModeAndroid="default"
          isVisible={show}
          date={timer}
          mode="date"
          onConfirm={(value) => {
            dispatch({
              type: "SET_SHOW_AND_TIMER",
              payload: { show: false, timer: value },
            })
          }}
          onCancel={() => {
            dispatch({ type: "SET_SHOW", payload: false })
          }}
        />
        <View style={{ flex: 6 }}>
          <DropDownPicker
            open={showMembers}
            value={employee}
            items={employees}
            setOpen={onPress}
            setValue={setEmployee}
            mode="SIMPLE"
            closeAfterSelecting={true}
            style={$dropStyle}
            dropDownContainerStyle={{
              borderColor: "rgba(196, 196, 196, 0.32)",
              width: width - 20,
              top: 45,
              left: -((width * 1) / 3) - 0,
              borderWidth: 0,
              borderBottomWidth: 1,
              borderRadius: 0,
            }}
            textStyle={$buttonSelect}
            listItemLabelStyle={[$buttonSelect, { fontSize: 14 }]}
            placeholderStyle={{
              overflow: "hidden",
            }}
            onSelectItem={onHidePicker}
            onClose={onHidePicker}
            labelProps={{ numberOfLines: 1 }}
            labelStyle={{
              justifyContent: "center",
              lineHeight: 20,
            }}
            placeholder="Select"
          />
        </View>
      </View>
      {/*  */}
      <View style={{ flex: 1, zIndex: 1, paddingBottom: 0 }} testID="containeScroll">
        {!loading && (
          <FlatList
            onScrollToIndexFailed={onScrollToIndexFailed}
            onScroll={(e) => {
              let offset = e.nativeEvent.contentOffset.y
              let index = parseInt((offset / 332).toString()) // your cell height
              dispatch({ type: "SET_INDEX", payload: index })
            }}
            scrollEventThrottle={3}
            alwaysBounceHorizontal={false}
            ref={flatListRef}
            horizontal={false}
            snapToAlignment={"start"}
            overScrollMode="never"
            contentInset={{
              top: 0,
              left: 0,
              bottom: 0,
              right: 0,
            }}
            pagingEnabled={Platform.OS === "android"}
            progressViewOffset={0}
            initialNumToRender={5}
            maxToRenderPerBatch={8}
            updateCellsBatchingPeriod={8}
            data={list ? list : []}
            keyExtractor={keyExtractor}
            renderItem={_renderItemFlatList}
            windowSize={5}
            contentContainerStyle={{ gap: 10 }}
            style={{ zIndex: 1 }}
          />
        )}
      </View>
      {/*  */}
      {!list || list.length === 0 || loading ? (
        <View style={[$containerCenter, { flex: 1 }]} testID="containerTextNoData">
          {loading ? (
            <ActivityIndicator testID="iconLoanging" size="small" color="#EE4235" />
          ) : !list || list.length === 0 ? (
            <Text style={$textAlarm} tx="notification.noAvailable" testID="textNoData">
              No data available
            </Text>
          ) : (
            ""
          )}
        </View>
      ) : (
        ""
      )}
    </Screen>
  )
}
const $dropStyle: ViewStyle = {
  minHeight: 40,
  maxHeight: 40,
  borderColor: "#C4C4C4",
  borderRadius: 4,
  paddingVertical: 0,
  borderWidth: 0,
}

const $containerHeader: ViewStyle = {
  flexDirection: "row",
  justifyContent: "space-evenly",
  marginHorizontal: 10,
  marginTop: 10,
  paddingBottom: 10,
  gap: 10,
}
const $textInput: ViewStyle = {
  backgroundColor: "#FFFFFF",
  flex: 3,
  borderWidth: 0,
}
const $buttonSelect: TextStyle = {
  color: "#564E4A",
  fontSize: 16,
  fontFamily: typography.fonts.inter.normal,
  textAlign: "left",
  // marginLeft: 10,
}
const $textPlaceholder: TextStyle = {
  height: 40,
  flex: 3,
  paddingHorizontal: 0,
  paddingVertical: 0,
  minHeight: 40,
  textAlign: "left",
}
const $textAlarm: TextStyle = {
  color: "#EE4235",
  fontFamily: typography.fonts.inter.normal,
  fontSize: 16,
  fontStyle: "normal",
  fontWeight: "500",
}
const $containerCenter: ViewStyle = {
  position: "absolute",
  flexDirection: "row",
  // backgroundColor: "#fff",
  justifyContent: "center",
  alignItems: "center",
  width: "100%",
  height: "auto",
}

const $screenContentContainer: ViewStyle = {
  flex: 1,
  backgroundColor: "#F3F4F6",
  paddingBottom: 15,
}
