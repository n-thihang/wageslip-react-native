import { ActionType, OverTimeModalAction } from "../actions/OverTimeModalAction"
import { OverTimeModalState } from "../states/OverTimeModalState"

const OverTimeModalReducer = (state: OverTimeModalState, action: OverTimeModalAction) => {
  switch (action.type) {
    case ActionType.SetDeduct:
      return {
        ...state,
        deduct: action.payload.deduct,
      }
      break
    case ActionType.ShowDate:
      return {
        ...state,
        showDate: action.payload.showDate,
      }
      break
    case ActionType.ShowOverTimeFor:
      return {
        ...state,
        showOverTimeFor: action.payload.showOverTimeFor,
      }
      break
    case ActionType.ShowOverTimeType:
      return {
        ...state,
        showOverTimeType: action.payload.showOverTimeType,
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

    case ActionType.SetOverTimeFor:
      return {
        ...state,
        overTimeFor: action.payload.overTimeFor,
      }
      break
    case ActionType.SetOverTimeType:
      return {
        ...state,
        overTimeType: action.payload.overTimeType,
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
    default:
      break
  }
}

export default OverTimeModalReducer
