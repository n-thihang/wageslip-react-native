import Config from "../../config"
import { FetchProblem, FetchResponse, HeadersRequest } from "./fetch.types"

const BASE_URL = Config.API_URL
/**
 *This function takes a Response object and returns a FetchProblem object or null,
 *depending on the response status.
 *
 * @param {Response} response - The URL to send the GET request to.
 * @returns {Promise<null | FetchProblem>} - A promise that resolves to the FetchProblem object.
 */
export function getGeneralFetchProblem(response: Response): FetchProblem | null {
  switch (response.statusText) {
    case "Bad Request":
      return {
        error: "Invalid request. This is 400.",
        status: "failed",
        success: false,
        exists: false,
      }
    case "Unauthorized":
      return { error: "Unauthorized", status: "failed", success: false, exists: false }
    case "Forbidden":
      return { error: "Forbidden", status: "failed", success: false, exists: false }
    case "Not Found":
      return { error: "Not Found", status: "failed", success: false, exists: false }
    case "Internal Server Error":
      return { error: "Server Error", status: "failed", success: false, exists: false }
    case "Request Timeout":
      return { error: "Timeout", status: "failed", success: false, exists: false }
    case "OK":
      return null
    default:
      switch (response.status) {
        case 401:
          return { error: "Unauthorized", status: "failed", success: false, exists: false }
        case 403:
          return { error: "Forbidden", status: "failed", success: false, exists: false }
        case 404:
          return { error: "Not Found", status: "failed", success: false, exists: false }
        case 400:
          return {
            error: "Invalid request. This is 400.",
            status: "failed",
            success: false,
            exists: false,
          }
        default:
          return null
      }
  }
}
/**
 * Sends a GET request to the specified URL with optional parameters and configuration.
 * The response data is expected to be in JSON format.
 *
 * @param {string} url - The URL to send the GET request to.
 * @param {Record<string, any>} params - The optional query parameters for the request.
 * @param {HeadersRequest} config - The optional configuration for request headers.
 * @returns {Promise<any | FetchProblem>} - A promise that resolves to the response data or a FetchProblem object.
 */
export const getFetch = async <T>(
  url: string,
  params?: Record<string, any>,
  config?: HeadersRequest,
): Promise<T | FetchProblem> => {
  try {
    // Construct the query string if parameters are provided
    const queryString = params ? `?${new URLSearchParams(params).toString()}` : ""

    // Construct the full URL by combining the base URL, path, and query string
    const fullUrl = `${BASE_URL}/${url}${queryString}`

    // Send a GET request to the full URL with the specified headers
    const response = await fetch(fullUrl, {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json, application/xml, text/plain, text/html, *.*",
        ...config,
      } as HeadersInit,
    })

    // If the response is not successful, handle the error
    if (!response.ok) {
      // Call the getGeneralFetchProblem function to handle the specific error case
      const problem = getGeneralFetchProblem(response)
      if (problem) return problem
    }

    // Parse the response data as JSON
    const responseData: T = await response.json()

    // Return the data property of the response data
    return responseData
  } catch (error) {
    // Throw an API error with the caught error
    throw new Error(`API Error: ${error}`)
  }
}

/**
 * Sends a POST request to the specified URL with optional data and configuration.
 * The response data is expected to be in JSON format.
 *
 * @param {string} url - The URL to send the POST request to.
 * @param {any} data - The optional data to include in the request body.
 * @param {HeadersRequest} config - The optional configuration for request headers.
 * @returns {Promise<any | FetchProblem>} - A promise that resolves to the response data or a FetchProblem object.
 */
export const postFetch = async <T>(
  url: string,
  data?: any,
  config?: HeadersRequest,
): Promise<T | FetchProblem> => {
  try {
    // Construct the full URL by combining the base URL and path
    const fullUrl = `${BASE_URL}/${url}`

    // Set headers with default Content-Type and Accept values
    const headers = {
      "Content-Type": "application/json",
      Accept: "application/json, application/xml, text/plain, text/html, *.*",
      ...config,
    }

    // Serialize the request body based on the Content-Type header
    const bodyRequest = headers["Content-Type"] === "application/json" ? JSON.stringify(data) : data

    // Send a POST request to the full URL with the specified headers
    const response = await fetch(fullUrl, {
      method: "POST",
      headers: headers as HeadersInit,
      body: bodyRequest,
    })

    // If the response is not successful, handle the error
    if (!response.ok) {
      // Call the getGeneralFetchProblem function to handle the specific error case
      const problem = getGeneralFetchProblem(response)
      if (problem) return problem
    }
    // Parse the response data as JSON
    const responseData: T = await response.json()

    // Return the data property of the response data
    return responseData
  } catch (error) {
    throw new Error(`${error}`)
  }
}
/**
 * Sends a PUT request to the specified URL with optional data and configuration.
 * The response data is expected to be in JSON format.
 *
 * @param {string} url - The URL to send the PUT request to.
 * @param {any} data - The optional data to include in the request body.
 * @param {HeadersRequest} config - The optional configuration for request headers.
 * @returns {Promise<any | FetchProblem>} - A promise that resolves to the response data or a FetchProblem object.
 */
export const putFetch = async <T>(
  url: string,
  data?: any,
  config?: HeadersRequest,
): Promise<T | FetchProblem> => {
  try {
    // Construct the full URL by combining the base URL and path
    const fullUrl = `${BASE_URL}/${url}`

    // Set headers with default Content-Type and Accept values
    const headers = {
      "Content-Type": "application/json",
      Accept: "application/json, application/xml, text/plain, text/html, *.*",
      ...config,
    }

    // Serialize the request body based on the Content-Type header
    const bodyRequest = headers["Content-Type"] === "application/json" ? JSON.stringify(data) : data

    // Send a PUT request to the full URL with the specified headers
    const response = await fetch(fullUrl, {
      method: "PUT",
      headers: headers as HeadersInit,
      body: bodyRequest,
    })

    // If the response is not successful, handle the error
    if (!response.ok) {
      // Call the getGeneralFetchProblem function to handle the specific error case
      const problem = getGeneralFetchProblem(response)
      if (problem) return problem
    }
    // Parse the response data as JSON
    const responseData: T = await response.json()

    // Return the data property of the response data
    return responseData
  } catch (error) {
    throw new Error(`${error}`)
  }
}
