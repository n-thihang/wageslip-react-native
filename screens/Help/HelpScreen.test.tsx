import React from "react"
import { render, fireEvent, waitFor } from "@testing-library/react-native"
import "@testing-library/jest-native/extend-expect"
import { HelpScreen } from "./HelpScreen"
import * as Permissions from "expo-permissions"
import { Linking, Platform } from "react-native"
import * as FileSystem from "expo-file-system"

//jest
jest.doMock("expo-permissions", () => ({
  askAsync: jest.fn(() => Promise.resolve({ status: "granted" })),
}))

const customFileSystemMock = {
    ...jest.requireActual("expo-file-system"),
    documentDirectory: "/mock/document/directory",
  }
  
  // Mock the Platform.OS and use the customFileSystemMock
  global["Platform"] = {
    ...jest.requireActual("react-native/Libraries/Utilities/Platform"),
    OS: "android",
  }
  global["FileSystem"] = customFileSystemMock

jest.mock("@expo/vector-icons", () => ({
  Feather: "Feather",
}))

// Mock the Platform.OS
jest.mock("react-native/Libraries/Utilities/Platform", () => {
  const Platform = jest.requireActual("react-native/Libraries/Utilities/Platform")
  Platform.OS = "android"
  return Platform
})

jest.mock("expo-file-system", () => ({
  ...jest.requireActual("expo-file-system"),
  documentDirectory: "/mock/document/directory",
  createDownloadResumable: jest.fn(() => ({
    downloadAsync: jest.fn().mockResolvedValue({ uri: "fileUri" }),
  })),
  getInfoAsync: jest.fn().mockResolvedValue({ exists: true }),
  copyAsync: jest.fn(),
}))

jest.mock("expo-media-library", () => ({
  createAssetAsync: jest.fn(),
}))

jest.mock("expo-notifications", () => ({
  addNotificationReceivedListener: jest.fn(),
  addNotificationResponseReceivedListener: jest.fn(),
  DEFAULT_ACTION_IDENTIFIER: "default",
}))

jest.mock("expo-intent-launcher", () => ({
  startActivityAsync: jest.fn(),
}))


describe("HelpScreen", () => {
  afterEach(() => {
    // Restore the original expo-permissions module after each test
    jest.restoreAllMocks()
  })

  it("should display the correct titles and buttons", () => {
    // Render the component
    const { getByText, getByTestId } = render(<HelpScreen />)

    // Check if the titles are displayed
    expect(getByText("Orienation")).toBeTruthy()
    expect(getByText("User manual")).toBeTruthy()
    expect(getByText("Application")).toBeTruthy()

    // Check if the buttons are displayed
    expect(getByTestId("btnHCMDownload")).toBeTruthy()
    expect(getByTestId("btnDNDownload")).toBeTruthy()
    expect(getByTestId("btnHNDownload")).toBeTruthy()
    expect(getByTestId("btnMakingAppLink")).toBeTruthy()
    expect(getByTestId("btnApprovingAppLink")).toBeTruthy()
    expect(getByTestId("btnPurchaseRequestDownload")).toBeTruthy()
    expect(getByTestId("btnRUnionDownload")).toBeTruthy()
  })

  it('should call openURL with the correct URL when "Making application" button is pressed', async () => {
    ;(Permissions.askAsync as jest.Mock).mockResolvedValueOnce({ status: "granted" })
    ;(Linking.canOpenURL as jest.Mock).mockResolvedValue(true)

    const openURLSpy = jest.spyOn(Linking, "openURL")

    const { getByTestId } = render(<HelpScreen />)

    const makingAppButton = getByTestId("btnMakingAppLink")
    fireEvent.press(makingAppButton)

    const expectedURL = "http://118.69.35.89:3031/download/Making_application.pdf"

    await waitFor(() => {
      // Expect that the openURL function is called with the expected URL
      expect(openURLSpy).toHaveBeenCalledWith(expectedURL)
    })
  })

  it("should trigger downloadFromUrl when 'Purchase Request' button is pressed", async () => {
    (Permissions.askAsync as jest.Mock).mockResolvedValueOnce({ status: "granted" })
    const { getByTestId } = render(<HelpScreen />)

    // Find the 'Purchase Request' button and simulate press
    const purchaseRequestButton = getByTestId("btnPurchaseRequestDownload")
    fireEvent.press(purchaseRequestButton)

    // Check that downloadFromUrl function is called with the correct arguments
    expect(FileSystem.createDownloadResumable).toHaveBeenCalledWith(
      "http://118.69.35.89:3031/download/Purchase_Request.xls",
      expect.stringContaining("/mock/document/directory"),
      {},
      expect.any(Function),
    )
  })
})
