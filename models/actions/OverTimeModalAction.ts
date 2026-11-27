import { OverTimeModalState } from "../states/OverTimeModalState"

export enum ActionType {
  ShowDate = "DATE",
  ShowOverTimeFor = "For",
  ShowOverTimeType = "Type",
  ShowFrom = "FROM",
  ShowTo = "TO",
  ShowProcess = "PROCESS",

  SetDate = "SETDATE",
  SetOverTimeFor = "SETOVERTIMEFOR",
  SetOverTimeType = "SETOVERTIMETYPE",
  SetFrom = "SETTIME",
  SetTo = "SETTO",
  SetDeduct = "SETDEDUCT",
  SetReason = "SETREASON",
  SetProcess = "SETPROCESS",
  SetApproval = "SETAPPROVAL",
}

export interface OverTimeModalAction {
  type: ActionType
  payload: Partial<OverTimeModalState>
}
