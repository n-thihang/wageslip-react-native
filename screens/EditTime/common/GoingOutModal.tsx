import { View, TextStyle, ViewStyle, TouchableOpacity } from "react-native"
import React from "react"
import { ApprovedListType, ReponseCreateApplication } from "../../../types"
import { useStores } from "../../../models"
import { FetchProblem, postFetch } from "../../../services/fetch"
import { Screen } from "../../../components/container/Screen"
import { typography } from "../../../theme"
import PickerField from "../../../components/picker/PickerField"
import { TextField } from "../../../components/input/TextField"
import ApprovalList from "./ApprovalList"
import { calculateGoingOutTime } from "../../../utils/calculateTime"
import { ApplicationForm } from "../../../types/ApplicationForm"
import { formatDateString } from "../../../utils/formatDate"
import { NavigationProp } from "@react-navigation/native"
import { Text } from "../../../components/input/Text"
import { object, string, number } from "yup"
import { isValid } from "../../../utils/check"
import GoingOutModalReducer from "../../../models/reducers/GoingOutModalReducer"
import { ActionType } from "../../../models/actions/GoingOutModalAction"
import {
  ObjectSchemaFactory,
  ObjectValidationResult,
  objectValidator,
} from "../../../utils/validator"
import Colors from "../../../constants/Colors"
import { Button } from "../../../components/button/Button"

const handleArray = (value: ApprovedListType[]) => {
  if (value && value.length > 0) {
    const uniqueValues = {}
    value.forEach((obj) => {
      const { ProcessID, Dept } = obj
      const key = `${ProcessID}:${Dept}`

      // Kiểm tra xem giá trị đã tồn tại trong uniqueValues chưa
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
  navigation: NavigationProp<any>
}
const GoingOutModal: React.FC<Props> = ({ code, date, onCancel, ...props }) => {
  const initialState = {
    showDate: false,
    showFrom: false,
    showTo: false,
    showProcess: false,
    date: date ? new Date(date) : new Date(),
    from: new Date(),
    to: new Date(),
    reason: "",
    process: { value: "", label: "" },
    approval: [],
  }

  const {
    authenticationStore: { authToken },
    userStore: { getProp, Code, Location },
    approvedListStore: { approvedByList, setApprovedList },
    reloadStore: { setProp },
  } = useStores()

  const [state, dispatch] = React.useReducer(GoingOutModalReducer, initialState)

  const [deptList, setDeptList] = React.useState<{ value: string; label: string }[] | null>(
    approvedByList?.length > 0 ? handleArray(approvedByList) : null,
  )
  const [validator, setValidator] = React.useState<ObjectValidationResult>({
    isError: false,
    message: {},
  })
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
        }
      } catch (e) {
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
  const applicationSchema = object({
    Title: string().required(),
    Approval: string().required().min(10),
    ProcessID: string().required().min(10),
    EmpCode: string().required(),
    Value: number().required().min(0),
    ValueText: string().required(),
    Reason: string().optional().nullable(),
    FT: string().required(),
    ReplaceApp: string().optional().nullable(),
    DateEffect: string().required(),
  })
  const objSchema = new ObjectSchemaFactory(applicationSchema)
  const handleSaveButton = async () => {
    try {
      const body = new ApplicationForm({
        Title: "Out Time",
        Approval: state.approval.map((e) => e.EmployeeID).join(","),
        ProcessID: state.process.value,
        EmpCode: getProp("Code"),
        Value: calculateGoingOutTime(state.from, state.to, "int"),
        ValueText: calculateGoingOutTime(state.from, state.to, "string"),
        FT: `${formatDateString(state.from, "hh:mm")} ~ ${formatDateString(state.to, "hh:mm")}`,
        Reason: state.reason,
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
      }
    } catch (error) {
      console.log(error)
    }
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
      safeAreaEdges={["bottom"]}
      style={{ borderRadius: 5, backgroundColor: Colors.background }}
      contentContainerStyle={{ borderRadius: 5 }}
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
            label="From"
            labeltx="label.from"
            onCancel={() => {
              dispatch({ payload: { showFrom: false }, type: ActionType.ShowFrom })
            }}
            onConfirm={(value) => {
              dispatch({ payload: { from: value }, type: ActionType.SetFrom })
            }}
            onDisplay={() => {
              dispatch({ payload: { showFrom: true }, type: ActionType.ShowFrom })
            }}
            show={state.showFrom}
            value={state.from}
            valueString={formatDateString(state.from, "hh:mm")}
          />
          {/*  */}
          <PickerField
            mode={"time"}
            label="To"
            labeltx="label.to"
            onCancel={() => {
              dispatch({ payload: { showTo: false }, type: ActionType.ShowTo })
            }}
            onConfirm={(value) => {
              dispatch({ payload: { to: value }, type: ActionType.SetTo })
            }}
            onDisplay={() => {
              dispatch({ payload: { showTo: true }, type: ActionType.ShowTo })
            }}
            show={state.showTo}
            value={state.to}
            valueString={formatDateString(state.to, "hh:mm")}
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
            />
          )}
          {/*  */}
          {state.approval &&
            state.approval.length > 0 &&
            state.approval.map((e, i) => (
              <View style={{ paddingTop: 12 }}>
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

export default GoingOutModal
const $container: ViewStyle = {
  width: "100%",
  height: "100%",
  flex: 1,
  borderRadius: 5,
  backgroundColor: Colors.background,
}
const $containerBody: ViewStyle = {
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
