import * as ReactNative from "react-native"
export * from "@react-native-async-storage/async-storage/jest/async-storage-mock"
jest.mock("@react-native-async-storage/async-storage", () =>
  require("@react-native-async-storage/async-storage/jest/async-storage-mock"),
)
// jest.mock("react-native/Libraries/Utilities/Platform", () => {
//   let platform = {
//     OS: "ios",
//   }

//   const select = jest.fn().mockImplementation((obj) => {
//     const value = obj[platform.OS]
//     return !value ? obj.default : value
//   })

//   platform.select = select

//   return platform
// })
