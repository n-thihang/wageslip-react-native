import { Locale, format, parseISO } from "date-fns"
import I18n from "i18n-js"

import ar from "date-fns/locale/ar-SA"
import ko from "date-fns/locale/ko"
import en from "date-fns/locale/en-US"
import { da } from "date-fns/locale"

type Options = Parameters<typeof format>[2]

const getLocale = (): Locale => {
  const locale = I18n.currentLocale().split("-")[0]
  return locale === "ar" ? ar : locale === "ko" ? ko : en
}

export const formatDate = (date: string, dateFormat?: string, options?: Options) => {
  const locale = getLocale()
  const dateOptions = {
    ...options,
    locale,
  }
  return format(parseISO(date), dateFormat ?? "MMM dd, yyyy", dateOptions)
}

export const timestampToDate = (timestamp: number, dateFormat?: string) => {
  const date = new Date(timestamp * 1000)
  return formatDate(date.toISOString(), dateFormat ?? "MM/dd/yyyy")
}
export const months = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
]
export const formatDateString = (
  date: Date,
  type: "dd/mm/yyyy" | "yyyy-mm-dd" | "hh:mm" | "MM-yyyy" | "yyyy-mm-dd hh:mm:ss",
) => {
  if (!date) return ""
  switch (type) {
    case "dd/mm/yyyy":
      return (
        ("0" + date.getDate()).slice(-2) +
        "/" +
        ("0" + (date.getMonth() + 1)).slice(-2) +
        "/" +
        date.getFullYear()
      )
    case "yyyy-mm-dd":
      return (
        date.getFullYear() +
        "-" +
        ("0" + (date.getMonth() + 1)).slice(-2) +
        "-" +
        ("0" + date.getDate()).slice(-2)
      )
    case "hh:mm":
      const hours = String(date.getHours()).padStart(2, "0")
      const minutes = String(date.getMinutes()).padStart(2, "0")
      return `${hours}:${minutes}`
    case "MM-yyyy":
      const month = months[date.getMonth()]
      const year = date.getFullYear()
      return `${month} ${year}`;

    case "yyyy-mm-dd hh:mm:ss":
      let time1 = (
        date.getFullYear() +
        "-" +
        ("0" + (date.getMonth() + 1)).slice(-2) +
        "-" +
        ("0" + date.getDate()).slice(-2)
      )
      const time2 = String(date.getHours()).padStart(2, "0")
      const time3 = String(date.getMinutes()).padStart(2, "0")
      return `${time1} ${time2}:${time3}:00`
  }
}
