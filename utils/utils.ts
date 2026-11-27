export function truncateString(str: string, maxLength: number): string {
  if (str.length > maxLength) {
    return str.slice(0, maxLength - 3) + "..."
  }
  return str
}

export function arrayStringToString(arr: any[]): string {
  return arr
    .toString()
    .replace(/[\[\]"]/g, "")
    .replace(/,/g, ",")
}

export const selectLocationByBranch = (branch: string) => {
  switch (branch) {
    case "HCM":
      return "0"
    case "HN":
      return "1"
    case "DN":
      return "2"
    default:
      return "0"
  }
}