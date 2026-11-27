import { formatDate, formatDateString, timestampToDate } from "./formatDate"

describe("formatDateString", () => {
  it("should return the formatted date in dd/mm/yyyy format", () => {
    const date = new Date("2023-07-24")
    expect(formatDateString(new Date(date), "dd/mm/yyyy")).toBe("24/07/2023")
  })
  it("should return the formatted date in yyyy-mm-dd format", () => {
    const date = new Date("2023-07-24")
    const formattedDate = formatDateString(date, "yyyy-mm-dd")
    expect(formattedDate).toBe("2023-07-24")
  })

  it("should return the formatted time in hh:mm format", () => {
    const date = new Date("2023-07-24T14:30:00")
    const formattedTime = formatDateString(date, "hh:mm")
    expect(formattedTime).toBe("14:30")
  })
  it('should return "dd/mm/yyyy" if the input date is falsy', () => {
    const formattedDate = formatDateString(null, "dd/mm/yyyy")
    expect(formattedDate).toBeNull()
  })
})

describe("timestampToDate", () => {
  it("should return the formatted date in MM/dd/yyyy format", () => {
    const timestamp: number = 1679788800
    const formattedDate: string = timestampToDate(timestamp)
    expect(formattedDate).toBe("03/26/2023")
  })

  it("should return the formatted date for negative timestamp", () => {
    const timestamp: number = -1577880000
    const formattedDate: string = timestampToDate(timestamp)
    expect(formattedDate).toBe("01/01/1920")
  })
})

describe("formatDate", () => {
  it("should format date using the default date format", () => {
    const date: string = "2023-07-24T00:00:00Z" // Thay đổi giá trị ngày phù hợp với test case của bạn
    const formattedDate: string = formatDate(date)
    expect(formattedDate).toBe("Jul 24, 2023") // Thay đổi giá trị mong đợi phù hợp với test case của bạn
  })

  it("should format date using the provided date format", () => {
    const date: string = "2023-07-24T00:00:00Z" // Thay đổi giá trị ngày phù hợp với test case của bạn
    const dateFormat: string = "dd/MM/yyyy" // Thay đổi định dạng ngày phù hợp với test case của bạn
    const formattedDate: string = formatDate(date, dateFormat)
    expect(formattedDate).toBe("24/07/2023") // Thay đổi giá trị mong đợi phù hợp với test case của bạn
  })
})
