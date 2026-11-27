import { View, TextStyle, ViewStyle, TouchableOpacity } from "react-native"
import React from "react"
import { ApprovedListType, ProjectListType, ReponseCreateApplication } from "../../../types"
import { useStores } from "../../../models"
import { FetchProblem, postFetch } from "../../../services/fetch"
import { Screen } from "../../../components/container/Screen"
import { typography } from "../../../theme"
import PickerField from "../../../components/picker/PickerField"
import { TextField } from "../../../components/input/TextField"
import ApprovalList from "./ApprovalList"
import { ApplicationForm } from "../../../types/ApplicationForm"
import { formatDateString } from "../../../utils/formatDate"
import { calculateOverTime } from "../../../utils/calculateTime"
import { NavigationProp } from "@react-navigation/native"
import { Text } from "../../../components/input/Text"
import { object, string, number } from "yup"
import OverTimeModalReducer from "../../../models/reducers/OverTimeModalReducer"
import { ActionType } from "../../../models/actions/OverTimeModalAction"
import {
  ObjectSchemaFactory,
  ObjectValidationResult,
  objectValidator,
} from "../../../utils/validator"
import { Button } from "../../../components/button/Button"
import Colors from "../../../constants/Colors"

const handleArray = (value: ApprovedListType[], fieldKey, fieldValue) => {
  if (value && value.length > 0) {
    const uniqueValues = {}
    value.forEach((obj) => {
      const key = obj[fieldKey]
      const value = obj[fieldValue]

      // Kiểm tra xem giá trị đã tồn tại trong uniqueValues chưa
      if (!uniqueValues[key]) {
        uniqueValues[key] = value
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
const MENUOVERTIMETYPE = [
  { value: "0", label: "OT" },
  { value: "1", label: "OT Night" },
  { value: "2", label: "HOT" },
  { value: "3", label: "HOT Night" },
  { value: "4", label: "NHOT" },
  { value: "5", label: "NHOT Night" },
]
const OverTimeModal: React.FC<Props> = ({ code, date, onCancel, ...props }) => {
  const initialState = {
    showDate: false,
    showOverTimeFor: false,
    showOverTimeType: false,
    showFrom: false,
    showTo: false,
    showProcess: false,

    date: date ? new Date(date) : new Date(),
    overTimeFor: { value: "", label: "" },
    overTimeType: MENUOVERTIMETYPE[1],
    from: new Date(),
    to: new Date(),
    deduct: 0,
    reason: "",
    process: { value: "", label: "" },
    approval: [],
  }

  const {
    authenticationStore: { authToken },
    userStore: { getProp, Code, Location },
    approvedListStore: { approvedByList, setApprovedList },
    projectList: { projectList, setProjectList },
    reloadStore: { setProp },
  } = useStores()

  const [state, dispatch] = React.useReducer(OverTimeModalReducer, initialState)

  const [deptList, setDeptList] = React.useState<{ value: string; label: string }[] | null>(
    approvedByList?.length > 0 ? handleArray(approvedByList, "Dept", "ProcessID") : null,
  )

  const [validator, setValidator] = React.useState<ObjectValidationResult>({
    isError: false,
    message: {},
  })

  const [projects, setProjects] = React.useState<{ value: string; label: string }[] | null>(
    projectList?.length > 0
      ? projectList.map((e) => {
          return { value: e.ProjectID, label: e.Name }
        })
      : [],
  )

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
          setDeptList(handleArray(response.data, "Dept", "ProcessID"))
          dispatch({
            type: ActionType.SetProcess,
            payload: { process: handleArray(response.data, "Dept", "ProcessID")[0] },
          })
          dispatch({
            payload: {
              approval: approvedByList.filter(
                (e) => e.ProcessID === handleArray(response.data, "Dept", "ProcessID")[0].value,
              ),
            },
            type: ActionType.SetApproval,
          })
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
          approval: approvedByList.filter((e) => e.ProcessID === state.process.value),
        },
        type: ActionType.SetApproval,
      })
    }
  }, [approvedByList])

  React.useEffect(() => {
    const getProjectList = async () => {
      try {
        const response:
          | { error: string | null; data: ProjectListType[]; success: boolean }
          | FetchProblem = await postFetch(
          `api/application/getprojectlist`,
          {
            location: Location,
          },
          { "X-Access-Token": authToken },
        )
        if (!response.error && response.success) {
          setProjectList(response.data)
          setProjects(
            response.data.map((e) => {
              return { value: e.ProjectID, label: e.Name }
            }),
          )
        } else {
        }
      } catch (e) {
      } finally {
      }
    }
    if (projectList.length === 0) {
      getProjectList()
    } else {
      dispatch({
        payload: { overTimeFor: projects[0] },
        type: ActionType.SetOverTimeFor,
      })
    }
  }, [projectList])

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
    Value: string().required(),
    ValueText: string().required(),
    Reason: string().optional().nullable(),
    FT: string().required(),
    OTProject: string().required(),
    OTType: string().required(),
    OTDeduct: number().required().min(0),
    ReplaceApp: string().optional().nullable(),
    DateEffect: string().required(),
  })

  const objSchema = new ObjectSchemaFactory(applicationSchema)

  const handleSaveButton = async () => {
    try {
      const body = new ApplicationForm({
        Title: "Over Time",
        Approval: state.approval.map((e) => e.EmployeeID).join(","),
        ProcessID: state.process.value,
        EmpCode: getProp("Code"),
        Value: calculateOverTime(state.from, state.to, state.deduct),
        ValueText: calculateOverTime(state.from, state.to, state.deduct),
        FT: `${formatDateString(state.from, "hh:mm")} ~ ${formatDateString(state.to, "hh:mm")}`,
        Reason: state.reason,
        OTProject: state.overTimeFor.value,
        OTType: state.overTimeType.value,
        OTDeduct: state.deduct,
        ReplaceApp: code ? code.toString() : null,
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
        props.navigation.goBack()
        //props.navigation.navigate("TimeSheetScreen")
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
            mode={"select"}
            label="Overtime For"
            labeltx="label.overFor"
            onCancel={() => {
              dispatch({ payload: { showOverTimeFor: false }, type: ActionType.ShowOverTimeFor })
            }}
            onConfirm={(value) => {
              dispatch({
                payload: { overTimeFor: { value: value.value, label: value.label } },
                type: ActionType.SetOverTimeFor,
              })
            }}
            onDisplay={() => {
              dispatch({ payload: { showOverTimeFor: true }, type: ActionType.ShowOverTimeFor })
            }}
            show={state.showOverTimeFor}
            value={state.overTimeFor.value}
            valueString={state.overTimeFor.label}
            initData={projects}
          />
          {/*  */}
          <PickerField
            mode={"select"}
            label="Over Type"
            labeltx="label.overType"
            onCancel={() => {
              dispatch({ payload: { showOverTimeType: false }, type: ActionType.ShowOverTimeType })
            }}
            onConfirm={(value) => {
              dispatch({
                payload: { overTimeType: { value: value.value, label: value.label } },
                type: ActionType.SetOverTimeType,
              })
            }}
            onDisplay={() => {
              dispatch({ payload: { showOverTimeType: true }, type: ActionType.ShowOverTimeType })
            }}
            show={state.showOverTimeType}
            value={state.overTimeType.value}
            valueString={state.overTimeType.label}
            initData={MENUOVERTIMETYPE}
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
          <Text style={$textLabel} tx="label.deduct">
            Deduct (hours)
          </Text>
          <TextField
            testID="textField"
            containerStyle={{}}
            inputWrapperStyle={{ backgroundColor: "#fff", borderWidth: 0 }}
            placeholder="0"
            keyboardType="numeric"
            style={{}}
            onChangeText={(text) => {
              dispatch({
                payload: { deduct: +text },
                type: ActionType.SetDeduct,
              })
            }}
          />
          {/*  */}
          <Text style={$textLabel} tx="label.reason">
            Reason
          </Text>
          <TextField
            testID="textField"
            containerStyle={{}}
            LabelTextProps={$textLabel}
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

export default OverTimeModal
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
