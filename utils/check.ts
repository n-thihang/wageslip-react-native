import { ObjectSchema } from "yup"
import { ApplicationForm } from "../types/ApplicationForm"

export const statusApplication = (status, type: "object" | "icon") => {
  if (type === "object") {
    switch (status) {
      case "0":
        return { text: "Pending", color: "#333" }
      case "1":
        return { text: "Proccessing", color: "red" }
      case "2":
        return { text: "Approved", color: "green" }
      case "3":
        return { text: "Rejected", color: "green" }
      case "4":
        return { text: "Finally Approved", color: "green" }
      case "5":
        return { text: "Cancelled", color: "#333" }
      default:
        return { text: "Not Found", color: "#000" }
    }
  }
  return null;
}

export const isValid = async <T>(applicationSchema :ObjectSchema<T>,body:any)=>{
  try {
    const isValid = await applicationSchema.isValid(body)
    return isValid
  } catch (error) {
    
  }
}