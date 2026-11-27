import { MenstrualModalState } from "../states/MenstrualModalState"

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

  export  interface MenstrualModalAction {
    type: ActionType
    payload: Partial<MenstrualModalState>
  }