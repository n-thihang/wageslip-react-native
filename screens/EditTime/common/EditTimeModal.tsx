import { View, TouchableOpacity, TextStyle, ViewStyle } from "react-native"
import React from "react"
import { typography } from "../../../theme"
import ApprovalList from "./ApprovalList"
import PickerField from "../../../components/picker/PickerField"
import { ApprovedListType, ReponseCreateApplication } from "../../../types"
import { useStores } from "../../../models"
import { FetchProblem, postFetch } from "../../../services/fetch"
import { Screen } from "../../../components/container/Screen"
import { TextField } from "../../../components/input/TextField"
import { ApplicationForm } from "../../../types/ApplicationForm"
import { formatDateString } from "../../../utils/formatDate"
import { NavigationProp } from "@react-navigation/native"
import { Text } from "../../../components/input/Text"
import { object, string, number } from "yup"
import {
  ObjectSchemaFactory,
  ObjectValidationResult,
  objectValidator,
} from "../../../utils/validator"
import EditTimeModalReducer from "../../../models/reducers/EditTimeModalReducer"
import { ActionType } from "../../../models/actions/EditTimeModalAction"
import Colors from "../../../constants/Colors"
import { Button } from "../../../components/button/Button"
const handleArray = (value: ApprovedListType[]) => {
  if (value && value.length > 0) {
    const uniqueValues = {}
    value.forEach((obj) => {
      const { ProcessID, Dept } = obj
      const key = `${ProcessID}:${Dept}`

      if (!uniqueValues[key]) {
        uniqueValues[Dept] = ProcessID
      }
    })

    return Object.keys(uniqueValues).map((key) => {
      return {
        value: uniqueValues[key] as string,
        label: key as string,
      }
    })
  }
  return null
}
type Props = {
  code?: number
  date?: string
  onCancel: () => void
  mode?: string
  navigation: NavigationProp<any>
}
const EditTimeMenu = [
  { value: "0", label: "Check In" },
  { value: "1", label: "Check Out" },
]
const EditTimeModal: React.FC<Props> = ({ code, date, onCancel, mode, ...props }) => {
  const {
    authenticationStore: { authToken },
    userStore: { getProp, Location },
    approvedListStore: { approvedByList, setApprovedList },
    reloadStore: { setProp },
  } = useStores()
  const initialState = {
    showDate: false,
    showTime: false,
    showEdit: false,
    showProcess: false,
    date: date ? new Date(date) : new Date(),
    time: new Date(),
    edit: EditTimeMenu[0],
    reason: "",
    process: { value: "", label: "" },
    approval: [],
  }
  const [state, dispatch] = React.useReducer(EditTimeModalReducer, initialState)
  const [deptList, setDeptList] = React.useState<{ value: string; label: string }[] | null>(
    approvedByList?.length > 0 ? handleArray(approvedByList) : null,
  )
  const [validator, setValidator] = React.useState<ObjectValidationResult>({
    isError: false,
    message: {},
  })
  React.useEffect(() => {
    if (mode === "In time") {
      dispatch({ payload: { edit: EditTimeMenu[0] }, type: ActionType.SetEdit })
    } else if (mode === "Out time") {
      dispatch({ payload: { edit: EditTimeMenu[1] }, type: ActionType.SetEdit })
    }
  }, [])

  const applicationSchema = object({
    Title: string().required(),
    Approval: string().required().min(10),
    ProcessID: string().required().min(10),
    EmpCode: string().required(),
    Value: number().required(),
    ValueText: string().required(),
    Reason: string().optional().nullable(),
    ETLogID: string().required(),
    ReplaceApp: string().optional().nullable(),
    DateEffect: string().required(),
  })
  const objSchema = new ObjectSchemaFactory(applicationSchema)
  const handleSaveButton = async () => {
    try {
      let body = new ApplicationForm({
        Title: "Edit Time",
        Approval: state.approval.map((e) => e.EmployeeID).join(","),
        ProcessID: state.process.value,
        EmpCode: getProp("Code"),
        Value: Math.floor(state.time.getTime() / 1000),
        ValueText: formatDateString(state.time, "hh:mm"),
        Reason: state.reason,
        ETLogID: state.edit.value === "0" ? "1111" : "2222",
        ReplaceApp: code ? code : null,
        DateEffect: formatDateString(state.date, "yyyy-mm-dd"),
      })
      let valid = await objectValidator.validate(body, objSchema.getObjectSchema())
      setValidator(valid)
      if (valid.isError) return
      const response: ReponseCreateApplication | FetchProblem = await postFetch(
        `api/application/createapplication`,
        { param: body },
        { "X-Access-Token": authToken },
      )
      if (!response.error && response.success) {
        setProp("TimeSheet", true)
        setProp("SendApplication", true)
        props.navigation.goBack()
        //props.navigation.navigate("TimeSheetScreen")
      }
    } catch (e) {
      console.log(e)
    } finally {
    }
  }

  React.useEffect(() => {
    const getApprovedList = async () => {
      try {
        const response:
          | { error: string | null; data: ApprovedListType[]; success: boolean }
          | FetchProblem = await postFetch(
          `api/application/getapprovedbylist`,
          {
            location: Location,
          },
          { "X-Access-Token": authToken },
        )
        if (!response.error && response.success) {
          setApprovedList(response.data)
          setDeptList(handleArray(response.data))
        } else {
          setApprovedList([])
          setDeptList([])
        }
      } catch (e) {
        console.log(e)
      } finally {
      }
    }
    if (approvedByList.length === 0) {
      getApprovedList()
    } else {
      dispatch({
        payload: { process: deptList[0] },
        type: ActionType.SetProcess,
      })
      dispatch({
        payload: {
          approval: approvedByList.filter((e) => e.ProcessID === deptList[0].value),
        },
        type: ActionType.SetApproval,
      })
    }
  }, [approvedByList])

  const removeApproval = (EmployeeID: string) => {
    dispatch({
      payload: {
        approval: state.approval.filter((e) => e.EmployeeID !== EmployeeID),
      },
      type: ActionType.SetApproval,
    })
  }
  const getMessageError = React.useCallback(
    (field: string) => {
      if (!validator.isError) return ""
      let message = ""
      Object.keys(validator.message).forEach((e) => {
        if (e === field) {
          message = validator.message[e][0]
        }
      })
      return message
    },
    [validator],
  )
  return (
    <Screen
      preset="auto"
      style={{ borderRadius: 5, backgroundColor: Colors.background }}
      contentContainerStyle={{ borderRadius: 5, paddingBottom: 60 }}
    >
      <View style={[$container]}>
        <View style={$containerBody}>
          {/*  */}
          <PickerField
            mode={"date"}
            label="Date"
            labeltx="label.date"
            onCancel={() => {
              dispatch({ payload: { showDate: false }, type: ActionType.ShowDate })
            }}
            onConfirm={(value) => {
              dispatch({ payload: { date: value }, type: ActionType.SetDate })
            }}
            onDisplay={() => {
              dispatch({ payload: { showDate: true }, type: ActionType.ShowDate })
            }}
            show={state.showDate}
            value={state.date}
            valueString={formatDateString(state.date, "dd/mm/yyyy")}
          />
          {/*  */}
          <PickerField
            mode={"time"}
            label="Time"
            labeltx="label.time"
            onCancel={() => {
              dispatch({ payload: { showTime: false }, type: ActionType.ShowTime })
            }}
            onConfirm={(value) => {
              dispatch({ payload: { time: value }, type: ActionType.SetTime })
            }}
            onDisplay={() => {
              dispatch({ payload: { showTime: true }, type: ActionType.ShowTime })
            }}
            show={state.showTime}
            value={state.time}
            valueString={formatDateString(state.time, "hh:mm")}
          />
          {/*  */}
          <PickerField
            mode={"select"}
            label="Edit Time"
            labeltx="label.editTime"
            onCancel={() => {
              dispatch({ payload: { showEdit: false }, type: ActionType.ShowEdit })
            }}
            onConfirm={(value) => {
              dispatch({
                payload: { edit: { value: value.value, label: value.label } },
                type: ActionType.SetEdit,
              })
            }}
            onDisplay={() => {
              dispatch({ payload: { showEdit: true }, type: ActionType.ShowEdit })
            }}
            show={state.showEdit}
            value={state.edit.value}
            valueString={state.edit.label}
            initData={EditTimeMenu}
            buttonStyle={{ paddingLeft: 10 }}
          />
          {/*  */}
          <Text style={$textLabel} tx="label.reason">
            Reason
          </Text>
          <TextField
            testID="textField"
            containerStyle={{}}
            inputWrapperStyle={{ backgroundColor: "#fff", borderWidth: 0 }}
            // placeholder="Reason"
            // placeholderTx="placeholder.reason"
            status={validator.isError ? "error" : undefined}
            helper={getMessageError("Reason")}
            multiline={true}
            numberOfLines={3}
            style={{ marginLeft: 12 }}
            onChangeText={(text) => {
              dispatch({
                payload: { reason: text },
                type: ActionType.SetReason,
              })
            }}
          />
          {/*  */}
          {state.process.value && (
            <PickerField
              key={"Approved By"}
              mode={"select"}
              label="Approved By"
              labeltx="label.approvedBy"
              onCancel={() => {
                dispatch({ payload: { showProcess: false }, type: ActionType.ShowProcess })
              }}
              onConfirm={(value) => {
                dispatch({
                  payload: { process: { value: value.value, label: value.label } },
                  type: ActionType.SetProcess,
                })
                dispatch({
                  payload: {
                    approval: approvedByList.filter((e) => e.ProcessID === value.value),
                  },
                  type: ActionType.SetApproval,
                })
              }}
              onDisplay={() => {
                dispatch({ payload: { showProcess: true }, type: ActionType.ShowProcess })
              }}
              show={state.showProcess}
              value={state.process.value}
              valueString={state.process.label}
              initData={deptList}
              buttonStyle={{ backgroundColor: "red" }}
            />
          )}
          {/*  */}
          {state.approval &&
            state.approval.length > 0 &&
            state.approval.map((e, i) => (
              <View style={{ paddingTop: 10 }}>
                <ApprovalList
                  key={i}
                  name={e.Name}
                  position={e.Position}
                  prioritize={e.Prioritize}
                  section={e.Section}
                  employeeID={e.EmployeeID}
                  onRemove={(value) => {
                    removeApproval(value)
                  }}
                />
              </View>
            ))}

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
            onPress={onCancel}
            testID="buttonSave"
            textStyle={$textButtonCancel}
            pressedStyle={{ backgroundColor: "rgba(255, 255, 255, 0.18)" }}
          >
            Cancel
          </Button>
          {/* <TouchableOpacity style={$buttonSave} onPress={handleSaveButton} testID="buttonSave">
            <Text style={$textButtonSave} onPress={handleSaveButton} tx="label.save">
              Save
            </Text>
          </TouchableOpacity>
          <TouchableOpacity style={$buttonCancel} onPress={onCancel} testID="buttonCancel">
            <Text style={$textButtonCancel} onPress={onCancel} tx="label.cancel">
              Cancel
            </Text>
          </TouchableOpacity> */}
        </View>
      </View>
    </Screen>
  )
}

export default EditTimeModal
const $container: ViewStyle = {
  width: "100%",
  height: "100%",
  flex: 1,
  borderRadius: 5,
  backgroundColor: Colors.background,
}
const $containerBody: ViewStyle = {
  backgroundColor: Colors.background,
  paddingBottom: 16,
  borderRadius: 5,
  marginHorizontal: 12,
}
const $textLabel: TextStyle = {
  marginTop: 8,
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
  height: 42,
  justifyContent: "center",
  backgroundColor: "#EE4235",
  maxHeight: 42,
  minHeight: 42,
  borderWidth: 0,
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
  height: 42,
  justifyContent: "center",
  maxHeight: 42,
  minHeight: 42,
  borderWidth: 0,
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
