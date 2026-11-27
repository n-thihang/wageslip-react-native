import { DayOffModalState } from "../states/DayOffModalState"

export enum ActionType {
  ShowDate = "DATE",
  ShowTimeOff = "TIMEOFF",
  ShowLeaveType = "LEAVETYPE",
  ShowProcess = "PROCESS",

  SetDate = "SETDATE",
  SetTimeOff = "SETTIMEOFF",
  SetLeaveType = "SETLEAVETYPE",
  SetReason = "SETREASON",
  SetProcess = "SETPROCESS",
  SetApproval = "SETAPPROVAL",
}

export interface DayOffModalAction {
  type: ActionType
  payload: Partial<DayOffModalState>
}
