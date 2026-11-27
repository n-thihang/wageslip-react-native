import { TimesheetAction } from "../actions/TimesheetAction"
import { TimesheetState } from "../states/TimesheetState"

const TimesheetReducer = (state: TimesheetState, action: TimesheetAction) => {
  switch (action.type) {
    case "SET_LOADING":
      return { ...state, loading: action.payload }
    case "SET_DATA":
      return { ...state, data: action.payload }
    case "SET_LIST":
      return { ...state, list: action.payload }
    case "SET_APPLICATIONS":
      return { ...state, applications: action.payload }
    case "SET_MEMBERS":
      return { ...state, members: action.payload }
    case "SET_INDEX":
      return { ...state, index: action.payload }
    case "SET_TIMER":
      return { ...state, timer: action.payload }
    case "SET_EMPLOYEE":
      return { ...state, employee: action.payload }
    case "SET_EMPLOYEES":
      return { ...state, employees: action.payload }
    case "SET_SHOW":
      return { ...state, show: action.payload }
    case "SET_SHOW_MEMBERS":
      return { ...state, showMembers: action.payload }
    case "SET_INDEX_AND_DATA":
      return { ...state, data: action.payload.data, index: action.payload.index }
    case "SET_LIST_AND_LOADING":
      return { ...state, list: action.payload.list, loading: action.payload.loading }
    case "SET_MEMBER_AND_EMPLOYEES":
      return { ...state, members: action.payload.members, employees: action.payload.employees }
    case "SET_SHOW_AND_TIMER":
      return { ...state, timer: action.payload.timer, show: action.payload.show }
    case "SET_LIST_LOADING_INDEX":
      return {
        ...state,
        list: action.payload.list,
        loading: action.payload.loading,
        index: action.payload.index,
      }
    case "SET_LIST_LOADING_INDEX_APPLICATION":
      return {
        ...state,
        list: action.payload.list,
        loading: action.payload.loading,
        index: action.payload.index,
        applications: action.payload.applications,
        snapShotEmployee: action.payload.snapShotEmployee,
      }
    case "SET_LIST_LOADING_INDEX_APPLICATION_MEMBERS_EMPLOYEES":
      return {
        ...state,
        list: action.payload.list,
        loading: action.payload.loading,
        index: action.payload.index,
        applications: action.payload.applications,
        members: action.payload.members,
        employees: action.payload.employees,
      }
    case "SET_SNAPSHOTEMPLOYEE":
      return {
        ...state,
        snapShotEmployee: action.payload,
      }
    default:
      return state
  }
}
export default TimesheetReducer
