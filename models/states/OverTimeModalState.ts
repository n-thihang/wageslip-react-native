import { ApprovedListType } from "../../types"
export type OverTimeModalState = {
  showDate: boolean
  showOverTimeFor: boolean
  showOverTimeType: boolean
  showFrom: boolean
  showTo: boolean
  showProcess: boolean

  date: Date
  overTimeFor: { value: string; label: string } | null
  overTimeType: { value: string; label: string } | null
  from: Date
  to: Date
  deduct: number
  reason: string
  process?: { value: string; label: string } | null
  approval?: ApprovedListType[] | null
}
