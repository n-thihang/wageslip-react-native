import { ApplicationType, MemberType, TimeSheetType } from "../../types"
type ValueType = { label: string; value: string }
export interface TimesheetState {
  loading: boolean
  data: TimeSheetType[] | null
  list: TimeSheetType[] | null
  applications: ApplicationType[] | null
  members: MemberType[] | null
  index: number
  timer: Date
  snapShotEmployee: string
  employee: string
  employees: ValueType[]
  show: boolean
  showMembers: boolean
}
