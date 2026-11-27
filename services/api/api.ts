/**
 * This Api class lets you define an API endpoint and methods to request
 * data and process it.
 *
 * See the [Backend API Integration](https://github.com/infinitered/ignite/blob/master/docs/Backend-API-Integration.md)
 * documentation for more details.
 */
import {
  ApiResponse, // @demo remove-current-line
  ApisauceInstance,
  create,
} from "apisauce"
import Config from "../../config"
import { GeneralApiProblem, getGeneralApiProblem } from "./apiProblem" // @demo remove-current-line
import type {
  ApiConfig,
  ApiFeedResponse, // @demo remove-current-line
} from "./api.types"
import type { EpisodeSnapshotIn } from "../../models/Episode" // @demo remove-current-line
import { EventsType } from "../../types/Event.types"
import { FetchProblem, postFetch } from "../fetch"
import { StatisticsType } from "../../types/Statistics.type"
import { ApplicationType, MemberType } from "../../types"
import { AnnouncementType } from "../../types/Announcement.type"
import { NotificationType } from "./../../types/Notification.type"
import { ApproverFlowType, ApproverType, SectionType } from "../../types/MenuApprovalFlow.types"
import { EmployeeType } from "../../types/Employee.type"
import { BonusType, BonusYearType, PITType, PITYearType, SalaryType } from "../../types/Payslip.types"

/**
 * Configuring the apisauce instance.
 */
export const DEFAULT_API_CONFIG: ApiConfig = {
  url: Config.API_URL,
  timeout: 10000,
}

/**
 * Manages all requests to the API. You can use this class to build out
 * various requests that you need to call from your backend API.
 */
export class Api {
  apisauce: ApisauceInstance
  config: ApiConfig

  /**
   * Set up our API instance. Keep this lightweight!
   */
  constructor(config: ApiConfig = DEFAULT_API_CONFIG) {
    this.config = config
    this.apisauce = create({
      baseURL: this.config.url,
      timeout: this.config.timeout,
      headers: {
        Accept: "application/json",
      },
    })
  }

  // @demo remove-block-start
  /**
   * Gets a list of recent React Native Radio episodes.
   */
  async getEpisodes(): Promise<{ kind: "ok"; episodes: EpisodeSnapshotIn[] } | GeneralApiProblem> {
    // make the api call
    const response: ApiResponse<ApiFeedResponse> = await this.apisauce.get(
      `api.json?rss_url=https%3A%2F%2Ffeeds.simplecast.com%2FhEI_f9Dx`,
    )

    // the typical ways to die when calling an api
    if (!response.ok) {
      const problem = getGeneralApiProblem(response)
      if (problem) return problem
    }

    // transform the data into the format we are expecting
    try {
      const rawData = response.data

      // This is where we transform the data into the shape we expect for our MST model.
      const episodes: EpisodeSnapshotIn[] = rawData.items.map((raw) => ({
        ...raw,
      }))

      return { kind: "ok", episodes }
    } catch (e) {
      if (__DEV__) {
        console.tron.error(`Bad data: ${e.message}\n${response.data}`, e.stack)
      }
      return { kind: "bad-data" }
    }
  }
  // @demo remove-block-end
}

export const getEvent = async (props: any): Promise<EventsType[] | null | undefined> => {
  const headers = {
    "X-Access-Token": props.authToken,
  }

  const body = {
    ID: null,
    Page: props.skip ? props.skip / 5 : 0,
    Fetch: 5,
  }

  try {
    const response: { error: string | null; data: EventsType[]; success: boolean } | FetchProblem =
      await postFetch(`api/events`, body, headers)

    if (response && !response.error && response.success) {
      return response.data
    } else {
      console.error(response.error)
      return []
    }
  } catch (error) {
    console.error("error", error)
    // empty events array
    return null
  }
}

export const getStatistics = async (props: any): Promise<any | null | undefined> => {
  const headers = {
    "X-Access-Token": props.authToken,
  }

  try {
    const response:
      | { error: string | null; data: StatisticsType; success: boolean }
      | FetchProblem = await postFetch(`api/statistics`, {}, headers)

    if (response && !response.error && response.success) {
      return response.data[0]
    } else {
      console.error(response.error)
      // return null
    }
  } catch (error) {
    console.error("error", error)
    return null
  }
}

export const getTeamMembers = async (props: any): Promise<MemberType[]> => {
  const headers = {
    "X-Access-Token": props.authToken,
  }

  try {
    const response: { error: string | null; data: MemberType[]; success: boolean } | FetchProblem =
      await postFetch(`api/teammember`, {}, headers)

    if (response && !response.error && response.success) {
      return response.data
    } else {
      console.error(response.error)
      return []
    }
  } catch (error) {
    console.error("error", error)
    // empty events array
    return []
  }
}

export const getAnnouncement = async (
  props: any,
): Promise<AnnouncementType[] | null | undefined> => {
  const headers = {
    "X-Access-Token": props.authToken,
  }

  const body = { ...props.body }

  try {
    const response:
      | { error: string | null; data: AnnouncementType[]; success: boolean }
      | FetchProblem = await postFetch(`api/admin/getannouncement`, body, headers)

    if (response && !response.error && response.success) {
      let responseRes: any = response.data
      responseRes = responseRes.map((item: any) => {
        item.Files = JSON.parse(item.Files)
        return item
      })
      return responseRes
    } else {
      console.error(response.error)
      return []
    }
  } catch (error) {
    console.error("error", error)
    // empty events array
    return null
  }
}

export const getNotification = async (props: any): Promise<NotificationType[]> => {
  const headers = {
    "X-Access-Token": props.authToken,
  }

  const body = { ...props.body }

  try {
    const response:
      | { error: string | null; data: NotificationType[]; success: boolean }
      | FetchProblem = await postFetch(`api/notification`, body, headers)

    if (response && !response.error && response.success) {
      return response.data
    } else {
      console.error(response.error)
      return []
    }
  } catch (error) {
    console.error("error", error)
    // empty events array
    return null
  }
}

export const getSectionList = async (props: any): Promise<SectionType[]> => {
  const headers = {
    "X-Access-Token": props.authToken,
  }

  const body = { ...props.body }

  try {
    const response: { error: string | null; data: SectionType[]; success: boolean } | FetchProblem =
      await postFetch(`api/application/getsectionlist`, body, headers)

    if (response && !response.error && response.success) {
      return response.data
    } else {
      console.error(response.error)
      return []
    }
  } catch (error) {
    console.error("error", error)
    // empty events array
    return []
  }
}
export const getApproverList = async (props: any): Promise<ApproverType[]> => {
  const headers = {
    "X-Access-Token": props.authToken,
  }

  const body = { ...props.body }

  try {
    const response:
      | { error: string | null; data: ApproverType[]; success: boolean }
      | FetchProblem = await postFetch(`api/admin/getapproverList`, body, headers)

    if (response && !response.error && response.success) {
      return response.data
    } else {
      console.error(response.error)
      return []
    }
  } catch (error) {
    console.error("error", error)
    // empty events array
    return []
  }
}

export const getApproverFlowList = async (props: any): Promise<ApproverFlowType[]> => {
  const headers = {
    "X-Access-Token": props.authToken,
  }

  const body = { ...props.body }

  try {
    const response:
      | { error: string | null; data: ApproverFlowType[]; success: boolean }
      | FetchProblem = await postFetch(`api/admin/getapproverflow`, body, headers)

    if (response && !response.error && response.success) {
      return response.data
    } else {
      console.error(response.error)
      return []
    }
  } catch (error) {
    console.error("error", error)
    // empty events array
    return []
  }
}

export const updateApproverFlow = async (props: any): Promise<boolean> => {
  const headers = {
    "X-Access-Token": props.authToken,
  }

  const body = { ...props.body }

  try {
    const response: { error: string | null; data: any[]; success: boolean } | FetchProblem =
      await postFetch(`api/admin/createapproverflow`, body, headers)

    if (response && !response.error && response.success) {
      return true
    } else {
      console.error(response.error)
      return false
    }
  } catch (error) {
    console.error("error")
    // empty events array
    return false
  }
}

export const getEmployeeList = async (props: any): Promise<EmployeeType[]> => {
  const headers = {
    "X-Access-Token": props.authToken,
  }

  const body = { ...props.body }

  try {
    const response:
      | { error: string | null; data: EmployeeType[]; success: boolean }
      | FetchProblem = await postFetch(`api/admin/getemplist`, body, headers)

    if (response && !response.error && response.success) {
      return response.data
    } else {
      console.error(response.error)
      return []
    }
  } catch (error) {
    console.error("error", error)
    // empty events array
    return []
  }
}

export const getSentApplication = async (props: any): Promise<ApplicationType[]> => {
  const headers = {
    "X-Access-Token": props.authToken,
  }

  const body = { ...props.body }

  try {
    const response:
      | { error: string | null; data: ApplicationType[]; success: boolean }
      | FetchProblem = await postFetch(`api/application/getsentapplications`, body, headers)

    if (response && !response.error && response.success) {
      return response.data
    } else {
      console.error(response.error)
      return []
    }
  } catch (error) {
    console.error("error", error)
    // empty events array
    return []
  }
}

export const getSalary = async (props: any): Promise<SalaryType> => {
  const headers = {
    "X-Access-Token": props.authToken,
  }

  const body = { ...props.body }

  try {
    const response: { error: string | null; data: SalaryType[]; success: boolean } | FetchProblem =
      await postFetch(`api/payslip/getSalary`, body, headers)

    if (response && !response.error && response.success) {
      return response.data[0]
    } else {
      console.error(response.error)
      return null
    }
  } catch (error) {
    console.error("error", error)
    // empty events array
    return null
  }
}

export const getBonusYear = async (props: any): Promise<BonusYearType[]> => {
  const headers = {
    "X-Access-Token": props.authToken,
  }

  const body = { ...props.body }

  try {
    const response:
      | { error: string | null; data: BonusYearType[]; success: boolean }
      | FetchProblem = await postFetch(`api/payslip/getBonusYear`, body, headers)

    if (response && !response.error && response.success) {
      return response.data
    } else {
      console.error(response.error)
      return []
    }
  } catch (error) {
    console.error("error", error)
    // empty events array
    return []
  }
}

export const getBonus = async (props: any): Promise<BonusType> => {
  const headers = {
    "X-Access-Token": props.authToken,
  }

  const body = { ...props.body }

  try {
    const response: { error: string | null; data: BonusType[]; success: boolean } | FetchProblem =
      await postFetch(`api/payslip/getBonus`, body, headers)

    if (response && !response.error && response.success) {
      return response.data[0]
    } else {
      console.error(response.error)
      return null
    }
  } catch (error) {
    console.error("error", error)
    // empty events array
    return null
  }
}

export const getPITYear = async (props: any): Promise<PITYearType[]> => {
  const headers = {
    "X-Access-Token": props.authToken,
  }

  const body = { ...props.body }

  try {
    const response: { error: string | null; data: PITYearType[]; success: boolean } | FetchProblem =
      await postFetch(`api/payslip/getPITYear`, body, headers)

    if (response && !response.error && response.success) {
      return response.data
    } else {
      console.error(response.error)
      return []
    }
  } catch (error) {
    console.error("error", error)
    // empty events array
    return []
  }
}

export const getPIT = async (props: any): Promise<PITType> => {
  const headers = {
    "X-Access-Token": props.authToken,
  }

  const body = { ...props.body }

  try {
    const response: { error: string | null; data: PITType[]; success: boolean } | FetchProblem =
      await postFetch(`api/payslip/getPIT`, body, headers)

    if (response && !response.error && response.success) {
      return response.data[0]
    } else {
      console.error(response.error)
      return null
    }
  } catch (error) {
    console.error("error", error)
    // empty events array
    return null
  }
}

// Singleton instance of the API for convenience
export const api = new Api()
