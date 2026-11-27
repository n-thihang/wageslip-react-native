export interface SalaryType {
  AddPaidHoliday: number
  Adjustment: number
  AdjustmentNonTaxable: number
  AdjustmentNonTaxableNote: string
  AdjustmentTaxableFee: number
  AdjustmentTaxableNote: string
  Allowance: number
  BasicSalary: number
  ChiefAccountantCerificate: number
  DeductionOther: number
  EarlyHours: number
  English: number
  GoOutHours: number
  HOT: number
  HOTN: number
  HealthInsurance: number
  HolidayOther: number
  IncomeTax: number
  InsuranceTotal: number
  Japanese: number
  LateHours: number
  MenstruationLeave: number
  NET: number
  NHOT: number
  NHOTN: number
  OT: number
  OTN: number
  OperationDays: number
  PITExemptionIncome: number
  Paid: number
  PaidHoliday: number
  PaidHolidayRemainder: number
  RemainderDay: number
  SalesMarketing: number
  SocialInsurance: number
  SubsidyDeductionTotal: number
  SubsidyOT: number
  TaxableIncome: number
  Title: number
  TradeUnionFee: number
  UnEmpInsurance: number
  UnPaid: number
  WorkingSeniority: number
}

export interface PITYearType {
  Value: string
  Text: string
}

export interface PITType {
  YY: string
  Taxableincome: number
  Insurance: number
  DeductedPIT: number
  PayPIT: number
  Balance: number
  OtherAdjust: number
  Total: number
  Comment: string
}

export interface BonusYearType extends PITYearType {}

export interface BonusType {
  Code: string
  Bonus: number
  Note: string
  Tax: number
  Rank: string
  MonthWrk: number
  Net: number
}