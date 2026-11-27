import React from "react"
import { act, render, fireEvent, waitFor } from "@testing-library/react-native"
import EventsScreen from "./EventsScreen"
import { RouteProp } from "@react-navigation/native"
import { NativeStackNavigationProp } from "@react-navigation/native-stack"

jest.mock("@expo/vector-icons", () => ({
  Feather: "Feather",
  FontAwesome: "FontAwesome",
  MaterialCommunityIcons: "MaterialCommunityIcons",
}))

jest.mock("../../models", () => ({
  useStores: () => ({
    authenticationStore: { authToken: "mockAuthToken" },
    reloadStore: {
      Events: false,
      setProp: jest.fn(),
    },
  }),
}))

jest.mock("../../services/fetch", () => ({
  postFetch: jest.fn(() => Promise.resolve({ success: true, data: [] })),
}))

jest.mock("@react-navigation/native", () => ({
  ...jest.requireActual("@react-navigation/native"),
  useIsFocused: jest.fn(() => true),
}))

type StackParamList = {
  EventsScreen: undefined
  EventModal:
    | {
        employeeId?: string
      }
    | undefined
}

type EventsScreenNavigationProp = NativeStackNavigationProp<StackParamList, "EventsScreen">
type EventsScreenRouteProp = RouteProp<StackParamList, "EventsScreen">

const navigation: EventsScreenNavigationProp = {
  navigate: jest.fn(),
} as any

const route: EventsScreenRouteProp = {
  key: "mockKey",
  name: "EventsScreen",
}

describe("EventsScreen", () => {
  beforeEach(() => {
    jest.clearAllMocks()
  })

  it("renders correctly", () => {
    const mockPostFetch = require("../../services/fetch").postFetch
    mockPostFetch.mockResolvedValueOnce({ success: true })
    const { getByTestId } = render(<EventsScreen navigation={navigation} route={route} />)
    expect(getByTestId("events-screen")).toBeDefined()
  })
})
