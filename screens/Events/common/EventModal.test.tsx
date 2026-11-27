import React from "react"
import { render, waitFor, fireEvent } from "@testing-library/react-native"
import { EventModal } from "./EventModal"
import { NavigationProp, ParamListBase, RouteProp } from "@react-navigation/native"
import * as ImagePicker from "expo-image-picker"
import { actions, RichEditor, RichToolbar } from "react-native-pell-rich-editor"

jest.mock("@expo/vector-icons", () => ({
  Feather: "Feather",
  FontAwesome: "FontAwesome",
  MaterialCommunityIcons: "MaterialCommunityIcons",
}))

jest.mock("expo-image-picker", () => {
  return {
    __esModule: true,
    ...jest.requireActual("expo-image-picker"),
    requestMediaLibraryPermissionsAsync: jest.fn(),
    launchImageLibraryAsync: jest.fn(),
    MediaTypeOptions: {
      Images: "Images",
    },
  }
})

type ParamList = {
  EventModal: { employeeId: string | undefined } | undefined
}

const navigationMock = {
  navigate: jest.fn(),
  setOptions: jest.fn(),
} as any

const routeMock = {
  params: {
    employeeId: "12345",
  },
} as RouteProp<ParamList, "EventModal">

describe("EventModal", () => {
  it("renders without crashing", () => {
    ;(ImagePicker.requestMediaLibraryPermissionsAsync as jest.Mock).mockResolvedValue({
      status: "granted",
    })
    render(<EventModal navigation={navigationMock} route={routeMock} />)
  })

  it("handles image picker permission", async () => {
    ;(ImagePicker.requestMediaLibraryPermissionsAsync as jest.Mock).mockResolvedValue({
      status: "granted",
    })
    const requestImagePickerPermission = async () => {
      const { status } = await ImagePicker.requestMediaLibraryPermissionsAsync()
      if (status !== "granted") {
        alert("Sorry, we need camera roll permissions to make this work!")
      }
    }
    await requestImagePickerPermission()
  })

  it("handles image upload", async () => {
    const mockImagePickerResponse = {
      cancelled: false,
      assets: [
        {
          uri: "image-uri",
          width: 100,
          height: 100,
          base64: "base64-encoded-image",
        },
      ],
    }
    ;(ImagePicker.requestMediaLibraryPermissionsAsync as jest.Mock).mockResolvedValue({
      status: "granted",
    })
    ;(ImagePicker.launchImageLibraryAsync as jest.Mock).mockResolvedValue(mockImagePickerResponse)

    const { getByTestId } = render(<EventModal navigation={navigationMock} route={routeMock} />)
    const uploadButton = getByTestId("upload-cover")

    fireEvent.press(uploadButton)
  })

  it("handles save button click", () => {
    const { getByTestId } = render(<EventModal navigation={navigationMock} route={routeMock} />)
    const saveButton = getByTestId("save-button")
    fireEvent.press(saveButton)
  })

  it("handles title validation", () => {
    const { getByTestId, getByText } = render(
      <EventModal navigation={navigationMock} route={routeMock} />,
    )
    const saveButton = getByTestId("save-button")
    fireEvent.press(saveButton)
    const errorText = getByText("Please enter a title.")
    expect(errorText).toBeTruthy()
  })

  it("checks default values", () => {
    const { getByPlaceholderText } = render(
      <EventModal navigation={navigationMock} route={routeMock} />,
    )
    const titleInput = getByPlaceholderText("Title")
    expect(titleInput.props.value).toBe("")
  })
})
