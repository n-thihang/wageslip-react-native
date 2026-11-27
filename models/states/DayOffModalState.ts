import { ApprovedListType } from "../../types"
export type DayOffModalState = {
    showDate: boolean
    showTimeOff: boolean
    showLeaveType: boolean
    showProcess: boolean
  
    date: Date
    timeOff: { value: string; label: string }
    leaveType: { value: string; label: string }
    reason: string
    process?: { value: string; label: string } | null
    approval?: ApprovedListType[] | null
  }