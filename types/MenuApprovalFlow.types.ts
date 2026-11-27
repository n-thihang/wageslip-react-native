export interface ApproverFlowType {
  ProcessID: string
  EmployeeID: string
  Prioritize: number
}

export interface ApproverType {
  Branch: string
  EmployeeID: string
  Code: string
  Name: string
  Dept: string
  Position: string
  SectionID: string
}

export interface SectionType {
  SectionID: string
  Name: string
  CreateDate: string
}
