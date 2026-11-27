// export class ApplicationForm {
//   public Approval: string | null
//   public DOCountDays: number|null
//   public DOLeaveType: null | string
//   public DOPartDays: null | string
//   public DateEffect: string | null
//   public ETLogID: null | string
//   public EmpCode: string | null
//   public FT: string | null
//   public OTDeduct: number | null
//   public OTFT: null | string | number
//   public OTProject: string | null
//   public OTType: number | null | string
//   public OTValue: null | string | number
//   public ProcessID: string | null
//   public Reason: string | null
//   public ReplaceApp: null | string
//   public Title: string | null
//   public Value: string | null | number
//   public ValueText: string | null
// }
export class ApplicationForm {
  private Approval: string | null;
  private DOCountDays: number | null;
  private DOLeaveType: null | string;
  private DOPartDays: null | string;
  private DateEffect: string | null;
  private ETLogID: null | string;
  private EmpCode: string | null;
  private FT: string | null;
  private OTDeduct: number | null;
  private OTFT: null | string | number;
  private OTProject: string | null;
  private OTType: number | null | string;
  private OTValue: null | string | number;
  private ProcessID: string | null;
  private Reason: string | null;
  private ReplaceApp: null | string;
  private Title: string | null;
  private Value: string | null | number;
  private ValueText: string | null;

  constructor(data?: any) {
    this.Approval = data?.Approval || null;
    this.DOCountDays = data?.DOCountDays || null;
    this.DOLeaveType = data?.DOLeaveType || null;
    this.DOPartDays = data?.DOPartDays || null;
    this.DateEffect = data?.DateEffect || null;
    this.ETLogID = data?.ETLogID || null;
    this.EmpCode = data?.EmpCode || null;
    this.FT = data?.FT || null;
    this.OTDeduct = data?.OTDeduct || null;
    this.OTFT = data?.OTFT || null;
    this.OTProject = data?.OTProject || null;
    this.OTType = data?.OTType || null;
    this.OTValue = data?.OTValue || null;
    this.ProcessID = data?.ProcessID || null;
    this.Reason = data?.Reason || null;
    this.ReplaceApp = data?.ReplaceApp || null;
    this.Title = data?.Title || null;
    this.Value = data?.Value || null;
    this.ValueText = data?.ValueText || null;
  }
  public getApproval(): string | null {
    return this.Approval;
  }

  public setApproval(value: string | null) {
    this.Approval = value;
  }

  public getDOCountDays(): number | null {
    return this.DOCountDays;
  }

  public setDOCountDays(value: number | null) {
    this.DOCountDays = value;
  }

  public getDOLeaveType(): null | string {
    return this.DOLeaveType;
  }

  public setDOLeaveType(value: null | string) {
    this.DOLeaveType = value;
  }

  public getDOPartDays(): null | string {
    return this.DOPartDays;
  }

  public setDOPartDays(value: null | string) {
    this.DOPartDays = value;
  }

  public getDateEffect(): string | null {
    return this.DateEffect;
  }

  public setDateEffect(value: string | null) {
    this.DateEffect = value;
  }

  public getETLogID(): null | string {
    return this.ETLogID;
  }

  public setETLogID(value: null | string) {
    this.ETLogID = value;
  }

  public getEmpCode(): string | null {
    return this.EmpCode;
  }

  public setEmpCode(value: string | null) {
    this.EmpCode = value;
  }

  public getFT(): string | null {
    return this.FT;
  }

  public setFT(value: string | null) {
    this.FT = value;
  }

  public getOTDeduct(): number | null {
    return this.OTDeduct;
  }

  public setOTDeduct(value: number | null) {
    this.OTDeduct = value;
  }

  public getOTFT(): null | string | number {
    return this.OTFT;
  }

  public setOTFT(value: null | string | number) {
    this.OTFT = value;
  }

  public getOTProject(): string | null {
    return this.OTProject;
  }

  public setOTProject(value: string | null) {
    this.OTProject = value;
  }

  public getOTType(): number | null | string {
    return this.OTType;
  }

  public setOTType(value: number | null | string) {
    this.OTType = value;
  }

  public getOTValue(): null | string | number {
    return this.OTValue;
  }

  public setOTValue(value: null | string | number) {
    this.OTValue = value;
  }

  public getProcessID(): string | null {
    return this.ProcessID;
  }

  public setProcessID(value: string | null) {
    this.ProcessID = value;
  }

  public getReason(): string | null {
    return this.Reason;
  }

  public setReason(value: string | null) {
    this.Reason = value;
  }

  public getReplaceApp(): null | string {
    return this.ReplaceApp;
  }

  public setReplaceApp(value: null | string) {
    this.ReplaceApp = value;
  }

  public getTitle(): string | null {
    return this.Title;
  }

  public setTitle(value: string | null) {
    this.Title = value;
  }

  public getValue(): string | null | number {
    return this.Value;
  }

  public setValue(value: string | null | number) {
    this.Value = value;
  }

  public getValueText(): string | null {
    return this.ValueText;
  }

  public setValueText(value: string | null) {
    this.ValueText = value;
  }
}
