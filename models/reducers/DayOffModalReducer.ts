import { ActionType, DayOffModalAction } from "../actions/DayOffModalAction"
import { DayOffModalState } from "../states/DayOffModalState"

const DayOffModalReducer = (state: DayOffModalState, action: DayOffModalAction) => {
  switch (action.type) {
    case ActionType.ShowDate:
      return {
        ...state,
        showDate: action.payload.showDate,
      }
      break
    case ActionType.ShowTimeOff:
      return {
        ...state,
        showTimeOff: action.payload.showTimeOff,
      }
      break
    case ActionType.ShowLeaveType:
      return {
        ...state,
        showLeaveType: action.payload.showLeaveType,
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
    case ActionType.SetTimeOff:
      return {
        ...state,
        timeOff: action.payload.timeOff,
      }
      break
    case ActionType.SetLeaveType:
      return {
        ...state,
        leaveType: action.payload.leaveType,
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

export default DayOffModalReducer
