import React, { useEffect, useRef, useState } from "react"
import {
  TextStyle,
  TouchableOpacity,
  ViewStyle,
  Dimensions,
  ScrollView,
  Platform,
  KeyboardAvoidingView,
} from "react-native"
import { StyleSheet, View, Text } from "react-native"
import * as ImagePicker from "expo-image-picker"
import { Image } from "react-native"
import { NavigationProp, ParamListBase, RouteProp } from "@react-navigation/native"
import moment from "moment"
import { EventResponse, EventsType } from "../../../types"
import { FetchProblem, postFetch } from "../../../services/fetch"
import { TextField } from "../../../components/input/TextField"
import Colors from "../../../constants/Colors"
import { InputDateTimePicker } from "../../../components/picker/DataTimePicker"
import { Button } from "../../../components/button/Button"
import { useStores } from "../../../models"
import { typography } from "../../../theme"
import { actions, RichEditor, RichToolbar } from "react-native-pell-rich-editor"
import Config from "../../../config"

type ParamList = {
  EventModal: { employeeId: string | undefined } | undefined
}

interface EventModalProps {
  navigation: NavigationProp<ParamListBase>
  route: RouteProp<ParamList, "EventModal">
}

export const EventModal: React.FC<EventModalProps> = (props) => {
  const {
    authenticationStore,
    reloadStore: { setProp },
  } = useStores()
  const authToken = authenticationStore.authToken

  const [titleEvent, setTitleEvent] = useState<string>("")
  const [messageEvent, setMessageEvent] = useState<string>("")

  const [selectedImage, setSelectedImage] = useState<string | null>("")
  const { width: screenWidth, height: screenHeight } = Dimensions.get("window")
  const [selectedDate, setSelectedDate] = useState(new Date())

  const [showTitleError, setShowTitleError] = useState<boolean>(false)
  const [titleError, setTitleError] = useState<string | null>(null)

  const employeeId = props?.route?.params?.employeeId
  const [isCheckScreen, setIsCheckScreen] = useState<boolean>(false)
  const richText = useRef<RichEditor | null>(null)
  const BASE_URL = Config.API_URL
  const messageEventRef = useRef<string>(messageEvent)

  useEffect(() => {
    if (employeeId !== undefined) {
      setIsCheckScreen(true)
      getDetailEvent()
    } else {
      setIsCheckScreen(false)
    }
    requestImagePickerPermission()
  }, [])

  useEffect(() => {
    props.navigation.setOptions({
      title: isCheckScreen ? "Update Event" : "Add Event",
    })
  }, [isCheckScreen])

  const requestImagePickerPermission = async () => {
    const { status } = await ImagePicker.requestMediaLibraryPermissionsAsync()
    if (status !== "granted") {
      alert("Sorry, we need camera roll permissions to make this work!")
    }
  }

  const getDetailEvent = async () => {
    const headers = {
      "X-Access-Token": authToken,
    }
    const body = {
      ID: employeeId,
      Group: 1,
      Page: 0,
      Fetch: 1,
    }
    try {
      const response:
        | { error: string | null; data: EventsType[]; success: boolean }
        | FetchProblem = await postFetch(`api/admin/getEvent`, body, headers)

      if (response && !response.error && response.success) {
        const eventData = response.data[0]

        setTitleEvent(eventData.Title)
        setMessageEvent(eventData.Content)
        setSelectedImage(eventData.Cover)

        if (richText.current) {
          richText.current.setContentHTML(eventData.Content)
        }

        const publicDateTimestamp = parseInt(eventData.PublicDate, 10)
        setSelectedDate(moment.unix(publicDateTimestamp).toDate())
      }
    } catch (error) {
      console.log("Get event error", error)
    } finally {
    }
  }

  const handleChangeTitleEvent = (text: string) => {
    setTitleEvent(text)
    setShowTitleError(false)
  }

  const handleUploadCover = async () => {
    try {
      const response = await ImagePicker.launchImageLibraryAsync({
        mediaTypes: ImagePicker.MediaTypeOptions.Images,
        quality: 1,
        base64: true,
      })

      if (!response.canceled && response.assets && response.assets.length > 0) {
        const { uri, width, height, base64 } = response.assets[0]
        if (base64) {
          const dataURI = `data:image/jpeg;base64,${base64}`
          setSelectedImage(dataURI)
        } else {
          setSelectedImage(null)
        }
      }
    } catch (error) {
      console.log("Error uploading image:", error)
    }
  }

  const handleCancelModel = React.useCallback(() => {
    props.navigation.navigate("EventsScreen")
    setTitleEvent("")
    setMessageEvent("")
    setSelectedImage(null)
    setSelectedDate(new Date())
  }, [])

  const convertHumanReadableToEpoch = (humanReadableDate: object) => {
    const epochTimestamp = moment(humanReadableDate, "DD/MM/YYYY HH:mm").unix()
    return epochTimestamp
  }

  const handleDateChange = (date: Date) => {
    setSelectedDate(date)
  }

  const handleSaveEvent = async () => {
    const isDraftValue = 0
    handleEvent(isDraftValue)
  }

  const handleDrapEvent = async () => {
    const isDraftValue = 1
    handleEvent(isDraftValue)
  }

  const handleEvent = async (isDraftValue: number) => {
    if (titleEvent === "") {
      setShowTitleError(true)
    } else {
      setShowTitleError(false)
    }

    if (!titleEvent.trim()) {
      setTitleError("Please enter a title.")
      return
    }

    const body = {
      CUD: isCheckScreen ? 1 : 0,
      Content: messageEvent,
      Cover: selectedImage,
      CoverPath: null,
      EventID: isCheckScreen ? employeeId : null,
      PublicDate: convertHumanReadableToEpoch(selectedDate),
      Title: titleEvent,
      isDraft: isDraftValue,
    }

    const headers = {
      "X-Access-Token": authToken,
    }

    try {
      const response: EventResponse | FetchProblem = await postFetch(
        `api/admin/CRUDEvent`,
        body,
        headers,
      )

      if (response && response.success) {
        setProp("Events", true)
        props.navigation.navigate("EventsScreen")
        if (!isCheckScreen) {
          setTitleEvent("")
          setMessageEvent("")
          setSelectedImage(null)
          setSelectedDate(new Date())
        }
      }
    } catch (error) {
      console.log("Save Event Error error", error)
    }
  }

  const handleChooseImage = async () => {
    const response = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      quality: 1,
      base64: true,
    })

    if (!response.canceled && response.assets && response.assets.length > 0) {
      const { uri, width, height, base64 } = response.assets[0]
      const dataURI = `data:image/jpeg;base64,${base64}`

      richText.current?.insertImage(dataURI, "Image description")
    }
  }

  let imageSource = ""

  const imageMoti = BASE_URL + `/${selectedImage}`
  if (selectedImage?.startsWith("public")) {
    imageSource = imageMoti || ""
  } else {
    imageSource = selectedImage || ""
  }

  return (
    // <Screen preset="auto" safeAreaEdges={["bottom"]}>
    <View style={styles.container}>
      <ScrollView>
        <View style={styles.scrollViewContent}>
          <TextField
            autoCapitalize="none"
            labelTx="eventModal.title"
            placeholderTx="eventModal.titleFieldPlaceholder"
            LabelTextProps={{ style: styles.titleEventChild }}
            inputWrapperStyle={$inputWrapperStyle}
            placeholderTextColor={Colors.holderGrey}
            style={{ fontSize: 14 }}
            onChangeText={handleChangeTitleEvent}
            value={titleEvent}
          />
          {showTitleError && <Text style={styles.errorTextStyle}>{titleError}</Text>}
          <View style={styles.wrapInputContain}>
            <Text style={[styles.titleEventChild, { marginBottom: 5 }]}>Message</Text>
            <View style={styles.richTextContainer}>
              <ScrollView>
                <KeyboardAvoidingView
                  behavior={Platform.OS === "ios" ? "padding" : "height"}
                  style={{ flex: 1 }}
                >
                  <RichEditor
                    ref={richText}
                    onChange={(descriptionText) => {
                      setMessageEvent(descriptionText)
                    }}
                    placeholder="Write your message..."
                    editorStyle={{ placeholderColor: Colors.holderGrey }}
                    style={styles.richTextEditorStyle}
                    initialHeight={250}
                    focusable
                    testID="rich-text-editor"
                  />
                </KeyboardAvoidingView>
              </ScrollView>
              <RichToolbar
                getEditor={richText}
                editor={richText}
                selectedIconTint="#873c1e"
                iconTint="#312921"
                actions={[
                  actions.insertImage,
                  actions.setBold,
                  actions.setItalic,
                  actions.insertBulletsList,
                  actions.insertOrderedList,
                  actions.insertLink,
                  actions.setStrikethrough,
                  actions.setUnderline,
                ]}
                onPressAddImage={handleChooseImage}
                style={styles.richTextToolbarStyle}
                testID="add-image-button"
              />
            </View>
          </View>

          <View style={styles.wrapInputContain}>
            <Text style={[styles.titleEventChild, { marginBottom: 5 }]}>Publication Date</Text>
            <InputDateTimePicker label="Select" value={selectedDate} onChange={handleDateChange} />
          </View>
          <View style={styles.wrapInputContain}>
            <TouchableOpacity onPress={handleUploadCover} testID="upload-cover">
              <View style={styles.outerUploadCover}>
                <Text style={styles.btnUploadCover}>Upload Cover</Text>
              </View>
            </TouchableOpacity>
          </View>

          {selectedImage && imageSource != "" && isCheckScreen && (
            <Image
              source={{ uri: imageSource }}
              style={[
                styles.uploadedImage,
                { width: screenWidth * 1 },
                { height: screenHeight * 0.18 },
              ]}
              onError={(error) => console.log("Image loading error:", error)}
              resizeMode="contain"
            />
          )}
          {selectedImage && imageSource != "" && !isCheckScreen && (
            <Image
              source={{ uri: selectedImage }}
              style={[
                styles.uploadedImage,
                { width: screenWidth * 1 },
                { height: screenHeight * 0.18 },
              ]}
              onError={(error) => console.log("Image loading error:", error)}
              resizeMode="contain"
            />
          )}

          <Button
            tx="eventModal.btnSave"
            style={[$tapButton, $bgPrimary]}
            preset="reversed"
            onPress={handleSaveEvent}
            testID="save-button"
          />

          <Button
            tx="eventModal.btnDraft"
            style={[$tapButton, $bgDraft]}
            preset="reversed"
            onPress={handleDrapEvent}
          />

          <TouchableOpacity onPress={handleCancelModel}>
            <View style={$buttonCancel}>
              <Text style={$textButtonCancel}>Cancel</Text>
            </View>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </View>
    // </Screen>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingVertical: 10,
    height: "100%",
  },
  scrollViewContent: {
    flexGrow: 1,
    paddingBottom: 25,
    paddingHorizontal: 10,
  },
  containerCenter: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  titleEvent: {
    fontSize: 16,
    color: Colors.black,
    fontWeight: "600",
    fontFamily: "Inter-Bold",
  },
  outerUploadCover: {
    height: 40,
    minHeight: 40,
    backgroundColor: Colors.white,
    borderStyle: "dashed",
    borderWidth: 1,
    borderRadius: 5,
    borderColor: Colors.primary,
    display: "flex",
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
  },
  btnUploadCover: {
    textAlign: "center",
    color: Colors.primary,
    fontFamily: "Inter-SemiBold",
  },
  infoImageCover: {
    color: Colors.grey,
    fontSize: 12,
    marginBottom: 10,
  },
  label: {
    margin: 8,
  },
  uploadedImage: {
    marginBottom: 10,
    backgroundColor: Colors.white,
    borderRadius: 5,
  },
  wrapInputContain: {
    marginBottom: 10,
  },

  titleEventChild: {
    fontSize: 14,
    color: Colors.black,
    fontFamily: "Inter-Medium",
    // marginBottom: 8,
  },

  richTextContainer: {
    display: "flex",
    flexDirection: "column-reverse",
    width: "100%",
  },

  richTextEditorStyle: {
    borderBottomLeftRadius: 10,
    borderBottomRightRadius: 10,
    borderBottomWidth: 0,
    borderLeftWidth: 0,
    borderRightWidth: 0,
    borderBottomColor: Colors.lightGrey,
    borderLeftColor: Colors.lightGrey,
    borderRightColor: Colors.lightGrey,

    ...Platform.select({
      android: {
        shadowColor: "#000",
        shadowOffset: {
          width: 0,
          height: 2,
        },
        shadowOpacity: 0.23,
        shadowRadius: 2.62,
        elevation: 4,
      },
    }),
    fontSize: 20,
  },

  richTextToolbarStyle: {
    backgroundColor: Colors.white,
    borderColor: Colors.greyBorderInput,
    borderBottomColor: "none",
    borderTopLeftRadius: 10,
    borderTopRightRadius: 10,
    borderWidth: 0,
    borderBottomWidth: 1,
    alignItems: "flex-start",
    paddingLeft: 5,
  },

  errorTextStyle: {
    color: "#FF0000",
    marginBottom: 10,
  },
})

const $textLabel: TextStyle = {
  fontSize: 14,
  // fontFamily: typography.primary.normal,
  color: Colors.black,
  fontWeight: "400",
  marginBottom: 5,
}

const $inputWrapperStyle: ViewStyle = {
  flexDirection: "row",
  alignItems: "flex-start",
  position: "relative",
  overflow: "hidden",
  justifyContent: "space-between",
  backgroundColor: "#FFF",
  borderRadius: 5,
  borderWidth: 0,
  borderColor: Colors.greyBorderInput,
  borderStyle: "solid",
  marginBottom: 10,
}

const $tapButton: ViewStyle = {
  borderRadius: 5,
  backgroundColor: Colors.primary,
  height: 42,
  minHeight: 42,
  marginBottom: 10,
}
const $bgPrimary: ViewStyle = {
  backgroundColor: Colors.primary,
}
const $bgDraft: ViewStyle = {
  backgroundColor: Colors.blue,
}

const $buttonCancel: ViewStyle = {
  height: 40,
  minHeight: 40,
  backgroundColor: Colors.black,
  borderRadius: 5,
  borderColor: Colors.primary,
  display: "flex",
  flexDirection: "row",
  justifyContent: "center",
  alignItems: "center",
  marginBottom: 10,
}
const $textButtonCancel: TextStyle = {
  color: Colors.white,
  fontSize: 16,
  fontFamily: typography.fonts.inter.bold,
  padding: 4,
  fontWeight: "700",
  fontStyle: "normal",
  textAlign: "center",
}
