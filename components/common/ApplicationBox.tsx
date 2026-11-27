import { View, ViewStyle } from "react-native"
import React from "react"
import Collection from "../../screens/Application/common/Collection"
import { formatDateString } from "../../utils/formatDate"
import { ApplicationType, ApprovalApplicationType } from "../../types"
import { ApprovalFlowApplicationType } from "../../types/ApprovalFlow.type"

type Props = {
  item: ApplicationType | ApprovalApplicationType | ApprovalFlowApplicationType
  replaceRequestApp?: (code: number) => void
  cancelRequestApp?: (code: number) => void
  approvalRequestApp?: (code: number) => void
  rejectRequestApp?: (code: number) => void
  displayStatus?: (code: number) => void
  containerStyle?: ViewStyle
  type?: "User" | "Approval" | "Application" | "Admin"
}

const ApplicationBox: React.FC<Props> = ({
  item,
  cancelRequestApp,
  displayStatus,
  replaceRequestApp,
  approvalRequestApp,
  rejectRequestApp,
  type,
  containerStyle,
}) => {
  const status = type === "Approval" ? item.Status : item.CurrentState
  const currentState = item.CurrentState
  return (
    <View style={[$container, containerStyle]} testID="container">
      <View style={{backgroundColor:"#fff",paddingHorizontal: 10,paddingBottom:10,borderRadius:5}}>
        <Collection
          key={Math.random()}
          value={item.RequestCode.toString()}
          label="App No."
          labelTx="label.appNumber"
          comment={formatDateString(new Date(item.DateRequest), "dd/mm/yyyy")}
          type="Display"
        />
        {type === "Approval" && (
          <Collection
            key={Math.random()}
            value={item.Name}
            label="Name"
            // comment={formatDateString(new Date(item.DateRequest), "dd/mm/yyyy")}
            type="Display"
          />
        )}
        <Collection
          key={Math.random()}
          value={formatDateString(new Date(item.DatEffect), "dd/mm/yyyy")}
          label="Date"
          labelTx="label.date"
          type="Display"
        />
        <Collection
          key={Math.random()}
          value={item.Value}
          comment={item.AppType}
          label="Time"
          labelTx="label.time"
          type="Display"
        />
        <Collection
          key={Math.random()}
          value={item.Reason}
          label="Reason"
          labelTx="label.reason"
          type="Display"
        />
        <Collection
          key={Math.random()}
          label="Status"
          labelTx="label.status"
          type="Status"
          value={currentState}
          code={item.RequestCode}
          displayStatus={displayStatus}
        />
        {type !== "Application" && type !== "Admin" && (
          <Collection
            key={Math.random()}
            actionType={type}
            label="Action"
            labelTx="label.action"
            type="Action"
            code={item.RequestCode}
            status={status}
            replaceRequestApp={replaceRequestApp}
            cancelRequestApp={cancelRequestApp}
            approvalRequestApp={approvalRequestApp}
            rejectRequestApp={rejectRequestApp}
          />
        )}
      </View>
    </View>
  )
}

export default ApplicationBox
const $container: ViewStyle = {
  flex: 1,
  // borderBottomWidth: 1,
  paddingBottom: 12,
  // borderBottomColor: "#C4C4C4",
  
}
