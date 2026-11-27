import { ApplicationType, MemberType, TimeSheetType } from "../../types"
type ValueType = { label: string; value: string }
export type TimesheetAction =
  | { type: "SET_LOADING"; payload: boolean }
  | { type: "SET_DATA"; payload: TimeSheetType[] | null }
  | { type: "SET_LIST"; payload: TimeSheetType[] | null }
  | { type: "SET_APPLICATIONS"; payload: ApplicationType[] | null }
  | { type: "SET_MEMBERS"; payload: MemberType[] | null }
  | { type: "SET_INDEX"; payload: number }
  | { type: "SET_TIMER"; payload: Date }
  | { type: "SET_SNAPSHOTEMPLOYEE"; payload: string }
  | { type: "SET_EMPLOYEE"; payload: string }
  | { type: "SET_EMPLOYEES"; payload: ValueType[] }
  | { type: "SET_SHOW"; payload: boolean }
  | { type: "SET_SHOW_MEMBERS"; payload: boolean }
  | { type: "SET_INDEX_AND_DATA"; payload: { index: number; data: TimeSheetType[] | null } }
  | { type: "SET_LIST_AND_LOADING"; payload: { loading: boolean; list: TimeSheetType[] | null } }
  | { type: "SET_SHOW_AND_TIMER"; payload: { show: boolean; timer: Date } }
  | {
      type: "SET_MEMBER_AND_EMPLOYEES"
      payload: { employees: ValueType[]; members: MemberType[] | null }
    }
  | {
      type: "SET_LIST_LOADING_INDEX"
      payload: { list: TimeSheetType[] | null; loading: boolean; index: number }
    }
  | {
      type: "SET_LIST_LOADING_INDEX_APPLICATION"
      payload: {
        list: TimeSheetType[] | null
        loading: boolean
        index: number
        applications: ApplicationType[] | null
        snapShotEmployee: string
      }
    }
  | {
      type: "SET_LIST_LOADING_INDEX_APPLICATION_MEMBERS_EMPLOYEES"
      payload: {
        list: TimeSheetType[] | null
        loading: boolean
        index: number
        applications: ApplicationType[] | null
        members: MemberType[] | null
        employees: ValueType[]
      }
    }
