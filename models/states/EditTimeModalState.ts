import { ApprovedListType } from "../../types"
export type EditTimeModalState = {
  showDate: boolean
  showTime: boolean
  showEdit: boolean
  showProcess: boolean
  date: Date
  time: Date
  edit: { value: string; label: string }
  reason: string
  process?: { value: string; label: string } | null
  approval?: ApprovedListType[] | null
}
