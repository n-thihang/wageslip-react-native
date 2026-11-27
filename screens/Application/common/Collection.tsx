import { View, TextStyle, ViewStyle, TouchableHighlight } from "react-native"
import React from "react"
import { typography } from "../../../theme"
import { TouchableOpacity } from "react-native-gesture-handler"
import { Feather, Fontisto, MaterialCommunityIcons, MaterialIcons } from "@expo/vector-icons"
import { Text } from "../../../components/input/Text"
import { TxKeyPath } from "../../../i18n"
import { FetchProblem, postFetch } from "../../../services/fetch"
import { useStores } from "../../../models"

type Props = {
  label: string
  value?: string
  comment?: string
  type: "Display" | "Action" | "Status"
  actionType?: "User" | "Approval" | "Application"
  code?: number
  containerStyle?: ViewStyle
  replaceRequestApp?: (code: number) => void
  cancelRequestApp?: (code: number) => void
  approvalRequestApp?: (code: number) => void
  rejectRequestApp?: (code: number) => void
  status?: string
  displayStatus?: (code: number) => void
  labelTx?: TxKeyPath
}

const Collection: React.FC<Props> = ({
  label,
  value,
  comment,
  type,
  code,
  containerStyle,
  replaceRequestApp,
  cancelRequestApp,
  approvalRequestApp,
  rejectRequestApp,
  displayStatus,
  status,
  actionType,
  labelTx,
}) => {
  const {
    authenticationStore: { authToken },
    userStore: { getProp },
  } = useStores()

  const {
    approvalFlowStore: { updateApprovalFlowList, approvalFlowList },
  } = useStores()
  const [newProps, setNewProps] = React.useState({
    status: status ? status : null,
    value: value ? value : null,
  })

  const sendApprovalApplication = async (code: number) => {
    try {
      const response: { error: string | null; data: any; success: boolean } | FetchProblem =
        await postFetch(
          `api/application/updateapplicationstatus`,
          {
            appno: code,
            status: 2,
            note: null,
            location: getProp("Location"),
          },
          { "X-Access-Token": authToken },
        )
      if (!response.error && response.success) {
        const index = approvalFlowList.findIndex((item) => item.RequestCode === code)
        if (index !== -1) {
          try {
              let newItem = { ...approvalFlowList[index] }
              newItem.Status = "2"
            if (response.data.Final === 1) {
              newItem.CurrentState = "2"
            }
            updateApprovalFlowList(index, newItem)
            setNewProps({
              status: "2",
              value: value ? value : null,
            })
          } catch (error) {
            console.error(error)
          }
        }

        // dispatch({ type: "SET_RELOAD", payload: true })
        // setStatus(response.data.Status)
      }
      // dispatch({ type: "SET_REASON_MODAL_VISIBLE", payload: false })
    } catch (error) {}
  }
  return (
    <View style={[$containerLine, containerStyle]} testID="container">
      <View style={$containerKey} testID="containerHeader">
        <Text style={$textKey} tx={labelTx} testID="label">
          {label}
        </Text>
      </View>
      {type === "Display" && (
        <View style={$containerValue} testID="containerBody">
          {value && (
            <Text style={[$textValue, { maxWidth: 250 }]} testID="textValue">
              {value}
            </Text>
          )}
          {comment && (
            <Text style={$textComment} testID="textComment">
              {comment}
            </Text>
          )}
        </View>
      )}
      {type === "Action" && (
        <View style={$containerAction} testID="containerBody">
          {newProps.status && newProps.status.trim() === "5" && (
            <TouchableHighlight
              testID="button"
              style={[$buttonNegative, { borderColor: "#333" }]}
              onPress={() => {
                //cancelRequestApp(code)
              }}
            >
              <Text style={[$textButtonNegative, { color: "#333" }]} testID="textButton">
                Cancel
              </Text>
            </TouchableHighlight>
          )}
          {newProps.status && newProps.status.trim() === "1" && (
            <>
              <TouchableHighlight
                testID="button"
                style={$buttonActive}
                onPress={() => {
                  actionType === "User" ? replaceRequestApp(code) : sendApprovalApplication(code)
                }}
              >
                <Text style={$textButtonActive} testID="textButton">
                  {actionType === "User" ? "Replace" : "Approve"}
                </Text>
              </TouchableHighlight>
              <TouchableHighlight
                testID="button"
                style={[$buttonNegative]}
                onPress={() => {
                  cancelRequestApp(code)
                }}
              >
                <Text style={$textButtonNegative} testID="textButton">
                  {actionType === "User" ? "Cancel" : "Reject"}
                </Text>
              </TouchableHighlight>
            </>
          )}
        </View>
      )}

      {type === "Action" && actionType === "Approval" && <></>}

      {type === "Status" && (
        <View style={$containerStatus} testID="containerBody">
          <TouchableHighlight
            onPress={() => {
              displayStatus(code)
            }}
            testID="buttonIcon"
          >
            <>
              {value && value.trim() === "0" && (
                <MaterialCommunityIcons
                  name="history"
                  size={20}
                  color="#FDD835"
                  testID="iconStatus"
                />
              )}

              {value && value.trim() === "1" && (
                <MaterialCommunityIcons
                  name="dots-horizontal-circle-outline"
                  size={20}
                  color="#00B0FF"
                  testID="iconStatus"
                />
              )}

              {value && value.trim() === "2" && (
                <MaterialCommunityIcons
                  name="check-circle-outline"
                  size={20}
                  color="#26CF36"
                  testID="iconStatus"
                />
              )}

              {value && value.trim() === "3" && (
                <MaterialCommunityIcons
                  name="close-circle-outline"
                  size={20}
                  color="#EE4235"
                  testID="iconStatus"
                />
              )}

              {value && value.trim() === "4" && (
                <MaterialCommunityIcons
                  name="check-underline-circle-outline"
                  size={20}
                  color="#00C853"
                  testID="iconStatus"
                />
              )}
              {value && value.trim() === "5" && (
                <MaterialCommunityIcons
                  name="close-circle-outline"
                  size={20}
                  color="#8A8D93"
                  testID="iconStatus"
                />
              )}
            </>
          </TouchableHighlight>
        </View>
      )}
    </View>
  )
}

export default React.memo(Collection)

const $containerLine: ViewStyle = {
  flex: 1,
  display: "flex",
  flexDirection: "row",
  justifyContent: "space-between",
  alignItems: "center",
  // marginHorizontal: 10,
  marginTop: 16,
}
const $containerKey: ViewStyle = {}
const $textKey: TextStyle = {
  color: "#333333",
  fontFamily: typography.fonts.inter.bold,
  fontSize: 14,
  fontStyle: "normal",
  fontWeight: "500",
}
const $containerValue: ViewStyle = {}
const $containerAction: ViewStyle = {
  display: "flex",
  flexDirection: "row",
}
const $containerStatus: ViewStyle = {}
const $textValue: TextStyle = {
  color: "#333333",
  textAlign: "right",
  fontFamily: typography.fonts.inter.bold,
  fontSize: 14,
  fontStyle: "normal",
  fontWeight: "500",
  lineHeight: 20,
}
const $textComment: TextStyle = {
  textAlign: "right",
  color: "#8A8D93",
  fontFamily: typography.fonts.inter.normal,
  fontStyle: "normal",
  fontSize: 10,
  fontWeight: "400",
  lineHeight: 12,
  marginTop: 8,
}
const $buttonActive: ViewStyle = {
  paddingVertical: 8,
  paddingHorizontal: 16,
  borderWidth: 1,
  borderColor: "#26CF36",
  borderRadius: 5,
  marginLeft: 10,
}
const $buttonNegative: ViewStyle = {
  paddingVertical: 8,
  paddingHorizontal: 16,
  borderWidth: 1,
  borderColor: "#EE4235",
  borderRadius: 5,
  marginLeft: 10,
}
const $textButtonActive: TextStyle = {
  color: "#26CF36",
  fontFamily: typography.fonts.inter.normal,
  fontSize: 10,
  fontWeight: "400",
  lineHeight: 12,
}
const $textButtonNegative: TextStyle = {
  color: "#EE4235",
  fontFamily: typography.fonts.inter.normal,
  fontSize: 10,
  fontWeight: "400",
  lineHeight: 12,
}
