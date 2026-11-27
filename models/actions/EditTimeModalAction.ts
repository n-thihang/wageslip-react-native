import { EditTimeModalState } from "../states/EditTimeModalState"

export enum ActionType {
  ShowDate = "DATE",
  ShowTime = "TIME",
  ShowEdit = "EDIT",
  ShowProcess = "PROCESS",
  SetDate = "SETDATE",
  SetTime = "SETTIME",
  SetEdit = "SETEDIT",
  SetReason = "SETREASON",
  SetProcess = "SETPROCESS",
  SetApproval = "SETAPPROVAL",
}
export interface EditTimeModalAction {
  type: ActionType
  payload: Partial<EditTimeModalState>
}
