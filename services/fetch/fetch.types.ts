export type FetchProblem =
  /**
   * Times up.
   */
  | { error: "Timeout"; status: "failed"; success: false;exists:false }
  /**
   * Cannot connect to the server for some reason.
   */
  | { error: "Cannot Connect"; status: "failed"; success: false;exists:false }
  /**
   * The server experienced a problem. Any 5xx error.
   */
  | { error: "Server Error"; status: "failed"; success: false;exists:false }
  /**
   * We're not allowed because we haven't identified ourself. This is 401.
   */
  | { error: "Unauthorized"; status: "failed"; success: false;exists:false }
  /**
   * We don't have access to perform that request. This is 403.
   */
  | { error: "Forbidden"; status: "failed"; success: false;exists:false }
  /**
   * Unable to find that resource.  This is a 404.
   */
  | { error: "Not Found"; status: "failed"; success: false;exists:false }
  /**
   * All other 4xx series errors.
   */
  | { error: "Invalid request. This is 400."; status: "failed"; success: false;exists:false }
  /**
   * Something truly unexpected happened. Most likely can try again. This is a catch all.
   */
  | { error: "Unknown"; status: "failed"; success: false ;exists:false}
  /**
   * The data we received is not in the expected format.
   */
  | { error: "Bad-data"; status: "failed"; success: false ;exists:false}
export interface Response {
  readonly headers: Headers
  readonly ok: boolean
  readonly redirected: boolean
  readonly status: number
  readonly statusText: string
  readonly type: ResponseType
  readonly url: string
  clone(): Response
}
export type HeadersRequestValue = Record<string, any> | string | string[] | number | boolean | null
export interface RawHeadersRequest {
  [key: string]: HeadersRequestValue
}
export type CommonRequestHeadersList =
  | "Accept"
  | "Content-Length"
  | "User-Agent"
  | "Content-Encoding"
  | "Authorization"
export type ContentType =
  | "text/html"
  | "text/plain"
  | "multipart/form-data"
  | "application/json"
  | "application/x-www-form-urlencoded"
  | "application/octet-stream"
export type HeadersRequest = Partial<
  RawHeadersRequest & {
    "Content-Type": ContentType
  } & {
    [Key in CommonRequestHeadersList]: HeadersRequestValue
  }
>
export interface FetchResponse<T> {
  data: T
  status: number
}
