import { Button, Screen, Text } from "../../components"
import React, { useEffect, useMemo } from "react"
import { ActivityIndicator, Dimensions, StyleSheet, TextStyle, View, ViewStyle } from "react-native"
import { selectLocationByBranch } from "../../utils/utils"
import { EmployeeType } from "../../types/Employee.type"
import { useStores } from "../../models"
import { useIsFocused } from "@react-navigation/native"
import { getEmployeeList, getSentApplication } from "../../services/api"
import { formatDateString } from "../../utils/formatDate"
import { typography } from "../../theme"
import DateTimePickerModal from "react-native-modal-datetime-picker"
import CustomPicker from "../../components/picker/CustomPicker"
import SentApplicationTab from "../SentApplication/common/SentApplicationTab"
import { NavigationState, SceneRendererProps, TabBar, TabView } from "react-native-tab-view"
import DropDownPicker from "../../components/react-native-dropdown-picker"
import Colors from "../../constants/Colors"

type Props = {
  route: any
  navigation: any
}

type ValueType = { label: string; value: string }

type NavigationStateType = NavigationState<{
  key: string
  title: string
}>

type RouteType = {
  key: string
  title: string
}

type Action =
  | { type: "SET_EMPLOYEE_LIST"; payload: EmployeeType[] }
  | { type: "SET_SELECTED_EMPLOYEE"; payload: EmployeeType }
  | { type: "SET_SHOW"; payload: boolean }
  | { type: "SET_SHOW_EMPLOYEE_LIST"; payload: boolean }
  // | { type: "SET_SHOW_AND_TIMER"; payload: { show: boolean; timer: Date } }
  | { type: "SET_EMPLOYEE_CODE"; payload: string }
  | { type: "SET_EMPLOYEE_PAIR_LIST"; payload: ValueType[] }
  | {
      type: "SET_EMPLOYEES_AND_EMPLOYEEPAIRS"
      payload: { employeePairList: ValueType[]; employeeList: EmployeeType[] }
    }
  | {
      type: "SET_SELECTED_EMPLOYEE_AND_ROUTES"
      payload: {
        selectedEmployee: EmployeeType | null
        routes: RouteType[]
      }
    }
  | { type: "SET_LOADING_API"; payload: boolean }
interface State {
  employeeList: EmployeeType[]
  selectedEmployee: EmployeeType | null
  employeeCode: string
  employeePairList: ValueType[]
  show: boolean
  showEmployeeList: boolean
  // timer: Date
  routes: RouteType[]
  isLoadingAPI: boolean
}

const reducer = (state: State, action: Action): State => {
  switch (action.type) {
    case "SET_EMPLOYEE_LIST":
      return { ...state, employeeList: action.payload }
    case "SET_SELECTED_EMPLOYEE":
      return { ...state, selectedEmployee: action.payload }
    case "SET_SHOW":
      return { ...state, show: action.payload }
    case "SET_SHOW_EMPLOYEE_LIST":
      return { ...state, showEmployeeList: action.payload }
    case "SET_EMPLOYEE_CODE":
      return { ...state, employeeCode: action.payload }
    case "SET_EMPLOYEE_PAIR_LIST":
      return { ...state, employeePairList: action.payload }
    case "SET_EMPLOYEES_AND_EMPLOYEEPAIRS":
      return {
        ...state,
        employeePairList: action.payload.employeePairList,
        employeeList: action.payload.employeeList,
      }
    case "SET_SELECTED_EMPLOYEE_AND_ROUTES":
      return {
        ...state,
        selectedEmployee: action.payload.selectedEmployee,
        routes: action.payload.routes,
      }
    case "SET_LOADING_API":
      return { ...state, isLoadingAPI: action.payload }
    default:
      return state
  }
}

const width = Dimensions.get("window").width
export const CheckApplicationScreen = (props: Props) => {
  const { Branch } = props.route.params
  const location = useMemo(() => selectLocationByBranch(Branch), [Branch])
  const {
    authenticationStore: { authToken },
    applicationStore: { setApplications },
    timerStore: { timer, setTime },
  } = useStores()

  const initialState: State = {
    employeeList: [],
    selectedEmployee: null as EmployeeType | null,
    show: false,
    showEmployeeList: false,
    employeeCode: "",
    employeePairList: [],
    routes: [
      { key: "EditTime", title: "Edit time" },
      { key: "DayOff", title: "Day off" },
      { key: "OverTime", title: "Overtime" },
      { key: "GoingOut", title: "Going Out" },
    ],
    isLoadingAPI: false,
  }
  const [index, onIndexChange] = React.useState(0)

  const [state, dispatch] = React.useReducer(reducer, initialState)

  const {
    employeeList,
    selectedEmployee,
    show,
    showEmployeeList,
    employeeCode,
    employeePairList,
    routes,
    isLoadingAPI,
  } = state

  const isFocused = useIsFocused()
  useEffect(() => {
    if (!isFocused) return
    getEmployeeList({ authToken: authToken, body: { location, allEmp: 0 } }).then((res) => {
      const employeeList = res
      const employeePairList = employeeList.map((employee) => {
        return {
          label:
            employee.Code +
            " | " +
            employee.Name +
            " | " +
            employee.Dept +
            " | " +
            employee.Position,
          value: employee.Code,
        }
      })

      dispatch({
        type: "SET_EMPLOYEES_AND_EMPLOYEEPAIRS",
        payload: { employeePairList: employeePairList, employeeList: employeeList },
      })
    })
  }, [isFocused, location, authToken])

  useEffect(() => {
    if (!isFocused || !selectedEmployee) {
      setApplications(JSON.parse(JSON.stringify([])))
      return
    }
    dispatch({ type: "SET_LOADING_API", payload: true })
    getSentApplication({
      authToken: authToken,
      body: {
        emp: selectedEmployee.Code,
        location,
        month: ("0" + (timer.getMonth() + 1)).slice(-2),
        year: timer.getFullYear(),
      },
    }).then((res) => {
      setApplications(res)
      dispatch({ type: "SET_LOADING_API", payload: false })
    })
  }, [isFocused, authToken, selectedEmployee, timer, location])

  const onSelectPicker = React.useCallback(
    (value: string) => {
      let selectedEmployee = employeeList.find((employee) => employee.Code === value)
      const routesBySex =
        selectedEmployee?.Sex === "1"
          ? [
              { key: "EditTime", title: "Edit time" },
              { key: "DayOff", title: "Day off" },
              { key: "OverTime", title: "Overtime" },
              { key: "GoingOut", title: "Going Out" },
              { key: "MenstrualTime", title: "Menstrual leave" },
            ]
          : [
              { key: "EditTime", title: "Edit time" },
              { key: "DayOff", title: "Day off" },
              { key: "OverTime", title: "Overtime" },
              { key: "GoingOut", title: "Going Out" },
            ]
      dispatch({
        type: "SET_SELECTED_EMPLOYEE_AND_ROUTES",
        payload: { selectedEmployee, routes: routesBySex },
      })
    },
    [employeeList, employeePairList],
  )

  const onHidePicker = React.useCallback(() => {
    dispatch({ type: "SET_SHOW_EMPLOYEE_LIST", payload: false })
  }, [])

  const onPress = React.useCallback(() => {
    dispatch({ type: "SET_SHOW_EMPLOYEE_LIST", payload: true })
  }, [])

  const loading = () => {
    return (
      <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
        <ActivityIndicator size="large" color="#FF4C51" />
      </View>
    )
  }
  const renderSceneFemale = ({ route }) => {
    switch (route.key) {
      case "EditTime":
        if (Math.abs(index - routes.indexOf(route)) > 0 || isLoadingAPI) {
          return loading()
        }
        return <SentApplicationTab mode="EditTime" type="Application" />
      case "DayOff":
        if (Math.abs(index - routes.indexOf(route)) > 0 || isLoadingAPI) {
          return loading()
        }
        return <SentApplicationTab mode="DayOff" type="Application" />
      case "OverTime":
        if (Math.abs(index - routes.indexOf(route)) > 0 || isLoadingAPI) {
          return loading()
        }
        return <SentApplicationTab mode="OverTime" type="Application" />
      case "GoingOut":
        if (Math.abs(index - routes.indexOf(route)) > 0 || isLoadingAPI) {
          return loading()
        }
        return <SentApplicationTab mode="GoingOut" type="Application" />
      case "MenstrualTime":
        if (Math.abs(index - routes.indexOf(route)) > 0 || isLoadingAPI) {
          return loading()
        }
        return <SentApplicationTab mode="MenstrualTime" type="Application" />
      default:
        return <></>
    }
  }
  const renderSceneMale = ({ route }) => {
    switch (route.key) {
      case "EditTime":
        if (Math.abs(index - routes.indexOf(route)) > 0 || isLoadingAPI) {
          return loading()
        }
        return <SentApplicationTab mode="EditTime" type="Application" />
      case "DayOff":
        if (Math.abs(index - routes.indexOf(route)) > 0 || isLoadingAPI) {
          return loading()
        }
        return <SentApplicationTab mode="DayOff" type="Application" />
      case "OverTime":
        if (Math.abs(index - routes.indexOf(route)) > 0 || isLoadingAPI) {
          return loading()
        }
        return <SentApplicationTab mode="OverTime" type="Application" />
      case "GoingOut":
        if (Math.abs(index - routes.indexOf(route)) > 0 || isLoadingAPI) {
          return loading()
        }
        return <SentApplicationTab mode="GoingOut" type="Application" />
      case "MenstrualTime":
        if (Math.abs(index - routes.indexOf(route)) > 0 || isLoadingAPI) {
          return loading()
        }
        return <SentApplicationTab mode="MenstrualTime" type="Application" />
      default:
        return <></>
    }
  }
  const renderTabBar = (props: SceneRendererProps & { navigationState: NavigationStateType }) => (
    <TabBar
      {...props}
      scrollEnabled
      activeColor={Colors.primary}
      indicatorStyle={styles.indicator}
      style={styles.tabbar}
      contentContainerStyle={styles.tabbarContentContainer}
      labelStyle={styles.label}
      tabStyle={styles.tabStyle}
      gap={0}
      android_ripple={{ radius: 0 }}
    />
  )

  return (
    <Screen
      preset="fixed"
      contentContainerStyle={$screenContentContainer}
      safeAreaEdges={["bottom"]}
    >
      <View style={[$containerHeader, { zIndex: 2000 }]}>
        <Button
          testID="headerButton"
          text={formatDateString(timer, "dd/mm/yyyy").trim()}
          style={[$textInput, $textPlaceholder, { justifyContent: "flex-start", minHeight: 40 }]}
          textStyle={$buttonSelect}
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
          onConfirm={(value: Date) => {
            // dispatch({
            //   type: "SET_SHOW_AND_TIMER",
            //   payload: { show: false, timer: value },
            // })
            setTime(value)
            dispatch({ type: "SET_SHOW", payload: false })
          }}
          onCancel={() => {
            dispatch({ type: "SET_SHOW", payload: false })
          }}
        />
        {employeePairList &&
          employeePairList.length > 0 &&
          employeeList &&
          employeeList.length > 0 && (
            <View style={{ flex: 6 }}>
              <DropDownPicker
                open={showEmployeeList}
                value={selectedEmployee?.Code ?? ""}
                items={employeePairList}
                setOpen={onPress}
                setValue={() => {}}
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
                onSelectItem={(item: ValueType) => {
                  onSelectPicker(item.value)
                  onHidePicker()
                }}
                onClose={onHidePicker}
                labelProps={{ numberOfLines: 1 }}
                labelStyle={{
                  justifyContent: "center",
                  lineHeight: 20,
                }}
                placeholder="Select"
              />
            </View>
          )}
      </View>
      <View style={{ flex: 1, margin: 0, zIndex: 1, borderRadius: 5 }}>
        <TabView
          navigationState={{
            index,
            routes,
          }}
          renderScene={selectedEmployee?.Sex === "1" ? renderSceneFemale : renderSceneMale}
          renderTabBar={renderTabBar}
          onIndexChange={onIndexChange}
          animationEnabled={false}
        />
      </View>
    </Screen>
  )
}

const styles = StyleSheet.create({
  tabbar: {
    backgroundColor: "#FFF",
    borderTopEndRadius: 5,
    borderTopStartRadius: 5,
    marginHorizontal: 10,
    shadowColor: "#fff",
    borderBottomWidth: 1,
    borderBottomColor: "rgba(233, 232, 235, 0.9)",
  },
  tabbarContentContainer: {
    //paddingHorizontal: 10,
    borderRadius: 5,
  },
  indicator: {
    backgroundColor: "red",
    width: 0.99,
  },
  label: {
    fontWeight: "500",
    color: "#8A8D93",
    fontFamily: typography.fonts.inter.normal,
    fontSize: 12,
    fontStyle: "normal",
  },
  tabStyle: {
    // flex:3,
    borderRadius: 5,
    width: "auto",
  },
})

const $containerHeader: ViewStyle = {
  flexDirection: "row",
  justifyContent: "space-evenly",
  // backgroundColor: "#FFFFFF",
  marginHorizontal: 10,
  marginTop: 10,
  paddingBottom: 10,
  gap: 10,
}
const $textInput: ViewStyle = {
  backgroundColor: "#FFFFFF",
  flex: 3,
  borderWidth: 0,
  // marginLeft: 10,
  // marginTop: 20,
  // marginBottom: 14,
}
const $buttonSelect: TextStyle = {
  color: "#564E4A",
  fontSize: 16,
  fontFamily: typography.fonts.inter.normal,
  textAlign: "left",
  marginLeft: 10,
}
const $textPlaceholder: TextStyle = {
  height: 40,
  flex: 3,
  paddingHorizontal: 0,
  paddingVertical: 0,
  minHeight: 41.6,
  textAlign: "left",
}

const $dropStyle: ViewStyle = {
  minHeight: 40,
  maxHeight: 40,
  borderColor: "#C4C4C4",
  borderRadius: 4,
  paddingVertical: 0,
  borderWidth: 0,
}

const $screenContentContainer: ViewStyle = {
  flex: 1,
  backgroundColor: "#F3F4F6",
}
