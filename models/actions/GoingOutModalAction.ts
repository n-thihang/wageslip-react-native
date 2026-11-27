import { GoingOutModalState } from "../states/GoingOutModalState"

export enum ActionType {
  ShowDate = "DATE",
  ShowFrom = "FROM",
  ShowTo = "TO",
  ShowProcess = "PROCESS",
  SetDate = "SETDATE",
  SetFrom = "SETTIME",
  SetTo = "SETTO",
  SetReason = "SETREASON",
  SetProcess = "SETPROCESS",
  SetApproval = "SETAPPROVAL",
}
export interface GoingOutModalAction {
  type: ActionType
  payload: Partial<GoingOutModalState>
}
