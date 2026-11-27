import { View, ViewStyle, TextStyle, TouchableOpacity, Alert, ScrollView } from "react-native"
import React from "react"
import { Screen } from "../../components/container/Screen"
import { TextField } from "../../components/input/TextField"
import CustomPicker from "../../components/picker/CustomPicker"
import PickerField from "../../components/picker/PickerField"
import { formatDateString } from "../../utils/formatDate"
import { toBeEnabled } from "@testing-library/jest-dom/matchers"
import { typography } from "../../theme"
import { Text } from "../../components/input/Text"
import { NavigationProp, RouteProp } from "@react-navigation/native"
import { FetchProblem, postFetch } from "../../services/fetch"
import { useStores } from "../../models"
import { RoomBookingType } from "../../types/RoomBooking.types"
import { object, string, number } from "yup"
import * as yup from "yup"
import { isValid } from "../../utils/check"
import { ReponseCreateApplication } from "../../types"
import Colors from "../../constants/Colors"
import { Button } from "../../components/button/Button"

type Props = {
  navigation: NavigationProp<any>
  route: RouteProp<any, any>
}

const roomList = [
  { value: "1", label: "Blue Room" },
  { value: "2", label: "White Room" },
  { value: "3", label: "Red Area" },
  { value: "4", label: "Brown Room" },
]

type RoomListResponse = { Items: string; ID: number; Name: string; Branch: string; Image }
type StateType = {
  subject: string
  roomList: {
    value: string
    label: string
  }[]
  room: string
  date: Date
  from: Date
  to: Date
  description: string
  isShowRooms: boolean
  isShowFrom: boolean
  isShowTo: boolean
  isShowDate: boolean
  isSubmitted: boolean
  data: RoomBookingType | null
  errorSubject: boolean
  errorRoom: boolean
}
type Action =
  | { type: "SET_DATA"; payload: RoomBookingType }
  | { type: "SET_SUBJECT"; payload: string }
  | { type: "SET_ROOM"; payload: string }
  | {
      type: "SET_ROOMS"
      payload: {
        value: string
        label: string
      }[]
    }
  | { type: "SET_DATE"; payload: Date }
  | { type: "SET_ERROR_ROOM"; payload: boolean }
  | { type: "SET_ERROR_SUBJECT"; payload: boolean }
  | { type: "SET_FROM"; payload: Date }
  | { type: "SET_TO"; payload: Date }
  | { type: "SET_DESCRIPTION"; payload: string }
  | { type: "SET_SHOW_ROOMS"; payload: boolean }
  | { type: "SET_SHOW_FROM"; payload: boolean }
  | { type: "SET_SHOW_TO"; payload: boolean }
  | { type: "SET_SHOW_DATE"; payload: boolean }
  | { type: "SET_SUBMIT"; payload: boolean }
  | { type: "SET_ROOM_AND_SHOW_ROOMS"; payload: { room: string; isShowRooms: boolean } }
  | { type: "SET_DATE_AND_SHOW_DATE"; payload: { date: string; isShowDate: boolean } }
  | { type: "SET_FROM_AND_SHOW_FROM"; payload: { from: string; isShowFrom: boolean } }
  | { type: "SET_TO_AND_SHOW_TO"; payload: { to: string; isShowTo: boolean } }
  | {
      type: "SET_ALL"
      payload: {
        date: Date
        from: Date
        to: Date
        description: string
        subject: string
        room: string
        data: RoomBookingType
      }
    }
  | { type: "SET_ERROR_SUBJECT_AND_ROOM"; payload: { errorSubject: boolean; errorRoom: boolean } }

const reducer = (state, action: Action) => {
  switch (action.type) {
    case "SET_DATE":
      return { ...state, data: action.payload }
    case "SET_ERROR_ROOM":
      return { ...state, errorRoom: action.payload }
    case "SET_ERROR_SUBJECT":
      return { ...state, errorSubject: action.payload }
    case "SET_ERROR_SUBJECT_AND_ROOM":
      return {
        ...state,
        errorSubject: action.payload.errorSubject,
        errorRoom: action.payload.errorRoom,
      }
    case "SET_SUBJECT":
      return { ...state, subject: action.payload }
    case "SET_ROOM":
      return { ...state, room: action.payload }
    case "SET_DATE":
      return { ...state, date: action.payload }
    case "SET_FROM":
      return { ...state, from: action.payload }
    case "SET_TO":
      return { ...state, to: action.payload }
    case "SET_DESCRIPTION":
      return { ...state, description: action.payload }
    case "SET_ALL":
      return {
        ...state,
        subject: action.payload.subject,
        room: action.payload.room,
        date: action.payload.date,
        from: action.payload.from,
        to: action.payload.to,
        description: action.payload.description,
        data: action.payload.data,
      }
    case "SET_SHOW_ROOMS":
      return { ...state, isShowRooms: action.payload }
    case "SET_SHOW_FROM":
      return { ...state, isShowFrom: action.payload }
    case "SET_SHOW_TO":
      return { ...state, isShowTo: action.payload }
    case "SET_SHOW_DATE":
      return { ...state, isShowDate: action.payload }
    case "SET_SUBMIT":
      return { ...state, isSubmitted: action.payload }
    case "SET_ROOM_AND_SHOW_ROOMS":
      return { ...state, room: action.payload.room, isShowRooms: action.payload.isShowRooms }
    case "SET_DATE_AND_SHOW_DATE":
      return { ...state, date: action.payload.date, isShowDate: action.payload.isShowDate }
    case "SET_FROM_AND_SHOW_FROM":
      return { ...state, from: action.payload.from, isShowFrom: action.payload.isShowFrom }
    case "SET_TO_AND_SHOW_TO":
      return { ...state, to: action.payload.to, isShowTo: action.payload.isShowTo }
    case "SET_ROOMS":
      return { ...state, roomList: action.payload }
    default:
      return state
  }
}

const initialState: StateType = {
  subject: "",
  roomList: [],
  room: "",
  date: new Date(),
  from: new Date(),
  to: new Date(),
  description: "",
  isShowRooms: false,
  isShowFrom: false,
  isShowTo: false,
  isShowDate: false,
  isSubmitted: false,
  data: null,
  errorSubject: false,
  errorRoom: false,
}

export const BookingScreen = (props: Props) => {
  const { authenticationStore, reloadStore } = useStores()
  const { authToken } = authenticationStore
  const { setProp } = reloadStore
  const [state, dispatch] = React.useReducer(reducer, initialState)

  const {
    data,
    errorSubject,
    errorRoom,
    subject,
    room,
    date,
    from,
    to,
    description,
    isShowRooms,
    isShowFrom,
    isShowTo,
    isShowDate,
    isSubmitted,
    roomList,
  } = state

  const error = isSubmitted ? (subject.length === 0 ? "Cannot be blank" : "") : ""
  const getRoomList = async () => {
    try {
      const response:
        | { error: string | null; data: RoomListResponse[]; success: boolean }
        | FetchProblem = await postFetch("api/room/list", {}, { "X-Access-Token": authToken })
      if (response.success) {
        let roomList = response.data.map((e) => {
          return {
            label: e.Name,
            value: e.ID.toString(),
          }
        })
        dispatch({
          type: "SET_ROOMS",
          payload: roomList,
        })
      }
    } catch (error) {
      console.log(error)
    }
  }
  React.useEffect(() => {
    getRoomList()
    if (props?.route?.params && props?.route?.params?.item) {
      const item: RoomBookingType = props?.route?.params?.item
      dispatch({
        type: "SET_ALL",
        payload: {
          data: item,
          date: new Date(item.Date),
          description: item.Description,
          from: new Date(parseInt(item.StartTime)),
          room: item.RoomID.toString(),
          subject: item.Title,
          to: new Date(parseInt(item.EndTime)),
        },
      })
    }
  }, [])

  const bookingSchema = object({
    Title: string().required(),
    RoomID: number().required().min(0),
    StartTime: number().required().min(0),
    EndTime: number().required().min(0),
    Date: string().required(),
    BookingID: number()
      .nullable()
      .transform((_, val) => (val === Number(val) ? val : null)),
    CUD: number().required().min(0),
    Desc: string().optional(),
  })

  const handleSaveButton = async () => {
    dispatch({
      type: "SET_ERROR_SUBJECT_AND_ROOM",
      payload: { errorRoom: false, errorSubject: false },
    })
    try {
      let time = new Date(date)
      let toChange = new Date(to).setFullYear(time.getFullYear(), time.getMonth(), time.getDate())
      let fromChange = new Date(from).setFullYear(
        time.getFullYear(),
        time.getMonth(),
        time.getDate(),
      )
      let body = {
        BookingID: data ? data.ID : null,
        CUD: data ? 1 : 0,
        Date: formatDateString(date, "yyyy-mm-dd"),
        Desc: description,
        EndTime: new Date(toChange).getTime(),
        StartTime: new Date(fromChange).getTime(),
        RoomID: parseInt(room),
        Title: subject,
      }
      await bookingSchema.validate(
        {
          BookingID: data && data?.ID ? data.ID : null,
          CUD: data && data?.ID ? 1 : 0,
          Date: formatDateString(date, "yyyy-mm-dd"),
          Desc: description,
          EndTime: new Date(to).getTime(),
          StartTime: new Date(from).getTime(),
          RoomID: parseInt(room),
          Title: subject,
        },
        { strict: true },
      )
      const valid = await isValid(bookingSchema, body)
      if (!valid) return
      const response: ReponseCreateApplication | FetchProblem = await postFetch(
        `api/room/update`,
        body,
        {
          "X-Access-Token": authToken,
        },
      )

      if (response.success) {
        setProp("RoomBooking", true)
        props.navigation.goBack()
      } else {
        Alert.alert("Failed")
      }
    } catch (error) {
      let e = error as yup.ValidationError
      if (e.message.includes("RoomID")) dispatch({ type: "SET_ERROR_ROOM", payload: true })
      if (e.message.includes("Title")) dispatch({ type: "SET_ERROR_SUBJECT", payload: true })
    }
  }

  const handleCancelButton = () => {
    props.navigation.goBack()
  }
  return (
    <ScrollView
      //preset="auto"
      contentInset={{ bottom: 80 }}
      contentContainerStyle={$screenContentContainer}
      //safeAreaEdges={["bottom","top","end"]}
      style={{ backgroundColor: Colors.background, flex: 1 }}
    >
      <View style={{ marginTop: 12, marginHorizontal: 10, flex: 1 }}>
        <TextField
          value={subject}
          onChangeText={(text) => {
            dispatch({ type: "SET_SUBJECT", payload: text })
          }}
          inputWrapperStyle={$inputWrapperStyle}
          autoCapitalize="none"
          autoCorrect={false}
          label="Subject"
          labelTx="booking.subject"
          placeholderTx="booking.subject"
          helper={error}
          status={errorSubject ? "error" : undefined}
          LabelTextProps={{ style: $textLabel }}
        />
        <CustomPicker
          label="Room"
          containerStyle={
            errorRoom
              ? { borderColor: "#C03403", maxHeight: 40 }
              : { borderColor: "#C4C4C4", maxHeight: 40 }
          }
          labeltx="booking.room"
          value={room}
          members={roomList}
          onSelect={(value) => {
            dispatch({
              type: "SET_ROOM_AND_SHOW_ROOMS",
              payload: { isShowRooms: false, room: value },
            })
          }}
          onHide={() => {
            dispatch({ type: "SET_SHOW_ROOMS", payload: false })
          }}
          onPress={() => {
            dispatch({ type: "SET_SHOW_ROOMS", payload: true })
          }}
          opened={isShowRooms}
        />
        <PickerField
          mode={"date"}
          label="Date"
          labeltx="label.date"
          onCancel={() => {
            dispatch({ type: "SET_SHOW_DATE", payload: false })
          }}
          onConfirm={(value) => {
            dispatch({
              type: "SET_DATE_AND_SHOW_DATE",
              payload: { date: value, isShowDate: false },
            })
          }}
          onDisplay={() => {
            dispatch({ type: "SET_SHOW_DATE", payload: true })
          }}
          show={isShowDate}
          value={date}
          valueString={formatDateString(date, "dd/mm/yyyy")}
          buttonStyle={{ margin: 0 }}
        />
        <PickerField
          mode={"time"}
          label="From"
          labeltx="label.from"
          onCancel={() => {
            dispatch({ type: "SET_SHOW_FROM", payload: false })
          }}
          onConfirm={(value) => {
            dispatch({
              type: "SET_FROM_AND_SHOW_FROM",
              payload: { from: value, isShowFrom: false },
            })
          }}
          onDisplay={() => {
            dispatch({ type: "SET_SHOW_FROM", payload: true })
          }}
          show={isShowFrom}
          value={from}
          valueString={formatDateString(from, "hh:mm")}
          buttonStyle={{ margin: 0 }}
        />
        <PickerField
          mode={"time"}
          label="To"
          labeltx="label.to"
          onCancel={() => {
            dispatch({ type: "SET_SHOW_TO", payload: false })
          }}
          onConfirm={(value) => {
            dispatch({ type: "SET_TO_AND_SHOW_TO", payload: { to: value, isShowTo: false } })
          }}
          onDisplay={() => {
            dispatch({ type: "SET_SHOW_TO", payload: true })
          }}
          show={isShowTo}
          value={to}
          valueString={formatDateString(to, "hh:mm")}
          buttonStyle={{ margin: 0 }}
        />
        <TextField
          testID="textField"
          label="Description"
          labelTx="booking.description"
          value={description}
          //containerStyle={}
          inputWrapperStyle={$inputWrapperStyle}
          placeholder="Description"
          placeholderTx="booking.description"
          multiline={true}
          numberOfLines={3}
          onChangeText={(text) => {
            dispatch({ type: "SET_DESCRIPTION", payload: text })
          }}
          LabelTextProps={{ style: $textLabel }}
        />
        {/*  */}
        <Button
          style={$buttonSave}
          onPress={handleSaveButton}
          testID="buttonSave"
          textStyle={$textButtonSave}
          pressedStyle={{ backgroundColor: "#FDCEDF" }}
        >
          Save
        </Button>
        <Button
          style={$buttonCancel}
          onPress={handleCancelButton}
          testID="buttonSave"
          textStyle={$textButtonCancel}
          pressedStyle={{ backgroundColor: "#FDCEDF" }}
        >
          Cancel
        </Button>
        {/* <TouchableOpacity style={$buttonSave} onPress={handleSaveButton} testID="buttonSave">
          <Text style={$textButtonSave} onPress={handleSaveButton} tx="label.save">
            Save
          </Text>
        </TouchableOpacity> */}
        {/* <TouchableOpacity style={$buttonCancel} onPress={handleCancelButton} testID="buttonCancel">
          <Text style={$textButtonCancel} onPress={handleCancelButton} tx="label.cancel">
            Cancel
          </Text>
        </TouchableOpacity> */}
      </View>
    </ScrollView>
  )
}

export default BookingScreen
const $screenContentContainer: ViewStyle = {
  flex: 1,
}
const $textLabel: TextStyle = {
  // marginLeft: 12,
  marginTop: 8,
  marginBottom: 0,
  fontFamily: typography.fonts.inter.normal,
  fontSize: 14,
  fontStyle: "normal",
  fontWeight: "400",
  color: "#333333",
}
const $buttonSave: ViewStyle = {
  marginTop: 10,
  padding: 0,
  borderRadius: 5,
  justifyContent: "center",
  backgroundColor: "#EE4235",
  borderWidth: 0,
  minHeight: 44,
  maxHeight: 44,
}
const $textButtonSave: TextStyle = {
  color: "#FFF",
  fontSize: 16,
  fontFamily: typography.fonts.inter.bold,
  padding: 4,
  fontWeight: "700",
  fontStyle: "normal",

  textAlign: "center",
}
const $buttonCancel: ViewStyle = {
  marginTop: 10,
  padding: 0,
  borderRadius: 5,
  justifyContent: "center",
  borderWidth: 0,
  minHeight: 44,
  maxHeight: 44,
}
const $textButtonCancel: TextStyle = {
  color: "#8A8D93",
  fontSize: 16,
  fontFamily: typography.fonts.inter.bold,
  padding: 4,
  fontWeight: "700",
  fontStyle: "normal",

  textAlign: "center",
}
const $inputWrapperStyle: TextStyle = {
  backgroundColor: "#fff",
  borderWidth: 0,
}
