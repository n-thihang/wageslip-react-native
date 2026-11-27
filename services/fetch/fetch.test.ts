import { getFetch, getGeneralFetchProblem, postFetch, putFetch } from "./fetch"

describe("getGeneralFetchProblem", () => {
  it("should return FetchProblem for known statusText", () => {
    const response: Partial<Response> = {
      status: 400,
      statusText: "Bad Request",
    }
    const expectedFetchProblem = {
      error: "Invalid request. This is 400.",
      status: "failed",
      success: false,
      exists: false,
    }
    const result = getGeneralFetchProblem(response as Response)
    expect(result).toEqual(expectedFetchProblem)
  })

  it("should return FetchProblem for known status", () => {
    const response: Partial<Response> = {
      status: 401,
      statusText: "",
    }
    const expectedFetchProblem = {
      error: "Unauthorized",
      status: "failed",
      success: false,
      exists: false,
    }
    const result = getGeneralFetchProblem(response as Response)
    expect(result).toEqual(expectedFetchProblem)
  })

  it("should return null for unknown statusText and status", () => {
    const response: Partial<Response> = {
      status: 500,
      statusText: "Internal Server Error",
    }
    const expectedFetchProblem = {
      error: "Server Error",
      exists: false,
      status: "failed",
      success: false,
    }
    const result = getGeneralFetchProblem(response as Response)
    expect(result).toEqual(expectedFetchProblem)
  })
})

//jest.mock("./fetch")

describe("getFetch", () => {
  beforeEach(() => {
    jest.clearAllMocks() // Reset the mock between each test case
  })

  it("should return the response data if the fetch is successful", async () => {
    const responseData = {
      error: null,
      success: true,
      data: [],
    }
    const mockResponse = {
      ok: true,
      json: () => Promise.resolve(responseData),
    }
    jest.spyOn(window, "fetch").mockResolvedValueOnce(mockResponse)

    const result = await getFetch("example-url")
    expect(result).toEqual(responseData)
  })

  it("should throw an API Error if an error occurs during the fetch", async () => {
    const mockError = new Error("Network error")
    jest.spyOn(window, "fetch").mockRejectedValueOnce(mockError)

    await expect(getFetch("example-url")).rejects.toThrowError("API Error: Error: Network error")
  })
})

describe("postFetch", () => {
  beforeEach(() => {
    jest.clearAllMocks() // Reset the mock between each test case
  })

  it("should return the response data if the fetch is successful", async () => {
    const responseData = {
      error: null,
      success: true,
      data: [],
    }
    const mockResponse = {
      ok: true,
      json: () => Promise.resolve(responseData),
    }
    jest.spyOn(window, "fetch").mockResolvedValueOnce(mockResponse)

    const result = await postFetch("example-url")
    expect(result).toEqual(responseData)
  })

  it("should throw an API Error if an error occurs during the fetch", async () => {
    const mockError = new Error("Network error")
    jest.spyOn(window, "fetch").mockRejectedValueOnce(mockError)

    await expect(postFetch("example-url")).rejects.toThrowError("Error: Network error")
  })
})

describe("putFetch", () => {
  beforeEach(() => {
    jest.clearAllMocks() // Reset the mock between each test case
  })

  it("should return the response data if the fetch is successful", async () => {
    const responseData = {
      error: null,
      success: true,
      data: [],
    }
    const mockResponse = {
      ok: true,
      json: () => Promise.resolve(responseData),
    }
    jest.spyOn(window, "fetch").mockResolvedValueOnce(mockResponse)

    const result = await putFetch("example-url")
    expect(result).toEqual(responseData)
  })

  it("should throw an API Error if an error occurs during the fetch", async () => {
    const mockError = new Error("Network error")
    jest.spyOn(window, "fetch").mockRejectedValueOnce(mockError)

    await expect(putFetch("example-url")).rejects.toThrowError("Error: Network error")
  })
})
