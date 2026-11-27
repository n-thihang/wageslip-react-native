import { UserType } from "./User.types"

export type LoginResponseFailed = {
  error: null | string
  success: boolean
  exists: boolean
}
export type LoginResponseSuccess = {
  user: UserType
  token: string
}
export type LoginResponse = Partial<LoginResponseFailed & LoginResponseSuccess>
export type RegisterResponse = {
  error: null | string
  success: boolean
  exists: boolean
}
export type ForgotResponse = {
  error: null | string
  success: boolean
  token?: string
}
export type ResetPassResponse = {
  error: null | string
  success: boolean
}
export type ChangePasswordResponse = {
  error: null | string
  success: boolean
}
export type UploadAvatarResponse = {
  error: null | string
  success: boolean
}
export type EventResponse = {
  data: { Code: number; Status: string }[]
  error: string | null
  success: boolean
}
export type AnnoucementResponse = {
  data: { Code: number; Status: string }[]
  error: string | null
  success: boolean
}
