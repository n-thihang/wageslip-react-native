export const calculateGoingOutTime = (start: Date, end: Date, type: "string" | "int") => {
  if(!start || !end) return type === "int" ? 0 : "00:00"
  const goingOutStartTime = new Date(start)
  const goingOutEndTime = new Date(end)

  const lunchStartTime = new Date(start).setHours(12, 0, 0, 0)
  const lunchEndTime = new Date(start).setHours(13, 0, 0, 0)

  const workStartTime = new Date(start).setHours(8, 0, 0, 0)
  const workEndTime = new Date(start).setHours(17, 0, 0, 0)

  if (
    goingOutStartTime.getTime() > goingOutEndTime.getTime() ||
    goingOutStartTime.getTime() > workEndTime ||
    goingOutEndTime.getTime() < workStartTime
  ) {
    return type === "string" ? "00:00" : 0
  }

  if (goingOutStartTime.getTime() > lunchStartTime && goingOutStartTime.getTime() < lunchEndTime) {
    goingOutStartTime.setHours(13, 0, 0, 0)
  }else if (goingOutStartTime.getTime() < workStartTime) {
    goingOutStartTime.setHours(8, 0, 0, 0)
  }

  if (goingOutEndTime.getTime() > lunchStartTime && goingOutEndTime.getTime() < lunchEndTime) {
    goingOutEndTime.setHours(12, 0, 0, 0)
  }else if (goingOutEndTime.getTime() > workEndTime) {
    goingOutEndTime.setHours(17, 0, 0, 0)
  }

  let timeOutside = goingOutEndTime.getTime() - goingOutStartTime.getTime()
  if (goingOutStartTime.getTime() < lunchStartTime && goingOutEndTime.getTime() > lunchEndTime)
    timeOutside -= 3600000
  const hours = Math.floor(timeOutside / 3600000)
  const minutes = Math.floor((timeOutside % 3600000) / 60000)
  return type === "string"
    ? `${("0" + hours).slice(-2)}:${("0" + minutes).slice(-2)}`
    : (minutes + 60 * hours) / 60
}

export const calculateOverTime = (start: Date, end: Date, offset: number) => {
  const OTStartTime = new Date(start)
  const OTEndTime = new Date(end)

  const workEndTime = new Date(start).setHours(17, 0, 0, 0)

  if(OTEndTime.getTime() < OTStartTime.getTime()) return "00:00";

  let timeOT = OTEndTime.getTime() - OTStartTime.getTime()
  let hours = Math.floor(timeOT / 3600000)
  let minutes = Math.floor((timeOT % 3600000) / 60000)

  if (minutes < 15) {
    minutes = 0
  } else if (minutes < 30) {
    minutes = 15
  } else if (minutes < 45) {
    minutes = 30
  } else {
    minutes = 45
  }
  return `${hours - offset < 0 ? "00" : ("0" + (hours - offset)).slice(-2)}:${("0" + minutes).slice(
    -2,
  )}`
}
