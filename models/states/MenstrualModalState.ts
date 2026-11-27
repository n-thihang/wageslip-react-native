import { ApprovedListType } from "../../types"
export type MenstrualModalState = {
    showDate: boolean
    showFrom: boolean
    showTo: boolean
    showProcess: boolean
    date: Date
    from: Date
    to: Date
    reason: string
    process?: { value: string; label: string } | null
    approval?: ApprovedListType[] | null
  }