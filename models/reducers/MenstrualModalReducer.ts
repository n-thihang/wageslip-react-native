import { ActionType, MenstrualModalAction } from "../actions/MenstrualModalAction"
import { MenstrualModalState } from "../states/MenstrualModalState"

const MenstrualModalReducer = (state: MenstrualModalState, action: MenstrualModalAction) => {
  switch (action.type) {
    case ActionType.ShowDate:
      return {
        ...state,
        showDate: action.payload.showDate,
      }
      break
    case ActionType.ShowFrom:
      return {
        ...state,
        showFrom: action.payload.showFrom,
      }
      break
    case ActionType.ShowTo:
      return {
        ...state,
        showTo: action.payload.showTo,
      }
      break
    case ActionType.ShowProcess:
      return {
        ...state,
        showProcess: action.payload.showProcess,
      }
      break
    case ActionType.SetDate:
      return {
        ...state,
        date: action.payload.date,
      }
      break
    case ActionType.SetFrom:
      return {
        ...state,
        from: action.payload.from,
      }
      break
    case ActionType.SetTo:
      return {
        ...state,
        to: action.payload.to,
      }
      break
    case ActionType.SetReason:
      return {
        ...state,
        reason: action.payload.reason,
      }
      break
    case ActionType.SetProcess:
      return {
        ...state,
        process: action.payload.process,
      }
      break
    case ActionType.SetApproval:
      return {
        ...state,
        approval: action.payload.approval,
      }
      break
  }
}

export default MenstrualModalReducer
