import { ActionType, EditTimeModalAction } from "../actions/EditTimeModalAction"
import { EditTimeModalState } from "../states/EditTimeModalState"

const EditTimeModalReducer = (state: EditTimeModalState, action: EditTimeModalAction) => {
  switch (action.type) {
    case ActionType.ShowDate:
      return {
        ...state,
        showDate: action.payload.showDate,
      }
      break
    case ActionType.ShowTime:
      return {
        ...state,
        showTime: action.payload.showTime,
      }
      break
    case ActionType.ShowEdit:
      return {
        ...state,
        showEdit: action.payload.showEdit,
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
    case ActionType.SetTime:
      return {
        ...state,
        time: action.payload.time,
      }
      break
    case ActionType.SetEdit:
      return {
        ...state,
        edit: action.payload.edit,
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

export default EditTimeModalReducer
