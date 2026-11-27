export interface TimeSheetType {
  EmpCode: string
  day: string
  dow: number
  down: string
  downs: string
  LogInHours?: string
  LogOutHours?: string
  LogInTime?: string
  LogOutTime?: string
  LateTime?: string
  EarlyTime?: string
  ETIApp?: string
  ETOApp?: string
  DOApp?: string
  OTApp?: string
  GOApp?: string
  MLApp?: string
  DATELOG?: string
  WorkingTime?: string
  RequestCount?: number
}
export interface MemberType {
  Name: string
  Code: string
  Title: string
  Text: string
  Sex: string
}
export interface EmployeeType {
  EmployeeID: string
  Name: string
  Code: string
  Position: string
  Dept: string
  Email: string
  SectionID: string
  PositionID: string
  Sex: string
  GPT: number
  CheckTS: number
  Location: number
}

export interface ApplicationType {
  RequestCode: number
  Title: string
  DateRequest: string
  DatEffect: string
  CurrentState: string
  Value: string
  ValueText: string
  Reason: string
  Project: string
  AppType: string
  StatusSH: any
  Location: number
}

export interface CreateApplication {
  Title?: string
  Approval?: string
  ProcessID?: string
  EmpCode?: string
  Value?: 0
  ValueText?: string
  FT?: string
  Reason?: string
  ETLogID?: string
  DOPartDays?: string
  DOLeaveType?: string
  DOCountDays?: string
  OTProject?: string
  OTType?: string
  OTValue?: string
  OTFT?: string
  OTDeduct?: string
  ReplaceApp?: string
  DateEffect?: string
}
export interface ReponseCreateApplication {
  error?: string
  data: { Code: number; Status: string }[]
  success: boolean
}
export interface ApprovedListType {
  ProcessID: string
  Dept: string
  Section: string
  Name: string
  EmployeeID: string
  Position: string
  Prioritize: number
  Code: string
  Branch: string
}
export type KeyApprovedListType =
  | "ProcessID"
  | "Dept"
  | "Section"
  | "Name"
  | "EmployeeID"
  | "Position"
  | "Prioritize"
  | "Code"
  | "Branch"

export interface ProjectListType {
  ProjectID: string
  Name: string
}

export interface ApplicationStatusType {
  RequestCode: number
  Code: string
  Name: string
  Status: string
  UpdateDate: string | null
  Note: string | null
  Prioritize: number
  DateRequest: string
  CurrentState: string
}

export interface ApprovalApplicationType {
  Location: number
  RequestCode: number
  Title: string | null
  DateRequest: string | null
  DatEffect: string | null
  CurrentState: string | null
  Value: string | null
  ValueText: string | null
  Reason: string | null
  Project: string | null
  Status: string | null
  Name: string | null
  Code: string | null
  SectionID: string | null
  CancelReason: null | string
  AppType: string | null
}
