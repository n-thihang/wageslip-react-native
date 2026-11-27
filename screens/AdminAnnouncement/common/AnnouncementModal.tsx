import React, { useCallback, useEffect, useRef, useState } from "react"
import {
  TextStyle,
  TouchableOpacity,
  ViewStyle,
  Dimensions,
  ScrollView,
  Platform,
  KeyboardAvoidingView,
  FlatList,
  SafeAreaView,
} from "react-native"
import { StyleSheet, View, Text } from "react-native"
import * as ImagePicker from "expo-image-picker"
import { Image } from "react-native"
import { NavigationProp, ParamListBase, RouteProp } from "@react-navigation/native"
import moment from "moment"
import { AnnoucementResponse, AnnouncementType, EventResponse, EventsType } from "../../../types"
import { FetchProblem, postFetch } from "../../../services/fetch"
import { TextField } from "../../../components/input/TextField"
import Colors from "../../../constants/Colors"
import { InputDateTimePicker } from "../../../components/picker/DataTimePicker"
import { Button } from "../../../components/button/Button"
import { useStores } from "../../../models"
import { typography } from "../../../theme"
import { actions, RichEditor, RichToolbar } from "react-native-pell-rich-editor"
import Config from "../../../config"
import DropDownPicker from "../../../components/react-native-dropdown-picker/index"
import { MaterialCommunityIcons } from "@expo/vector-icons"
import { Checkbox } from "../../../components/input/Checkbox"
import * as DocumentPicker from "expo-document-picker"
import * as FileSystem from "expo-file-system"
import { getAnnouncement } from "../../../services/api"

type ParamList = {
  AnnouncementModal: { announcementId: string | undefined } | undefined
}

interface AnnouncementModalProps {
  navigation: NavigationProp<ParamListBase>
  route: RouteProp<ParamList, "AnnouncementModal">
}

const screenWidth = Dimensions.get("window").width
const screenHeight = 800

const selectBoxWidth = screenWidth * 0.944
const selectBoxHeight = screenHeight * 0.0525

const dataSendEmailTo = [
  { id: 1, name: "None", value: "" },
  { id: 2, name: "All PTV", value: "All PTV" },
  { id: 3, name: "All HCM", value: "All HCM" },
  { id: 4, name: "All HN", value: "All HN" },
]

export const AnnouncementModal: React.FC<AnnouncementModalProps> = (props) => {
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

  const announcementId = props?.route?.params?.announcementId
  const [isCheckScreen, setIsCheckScreen] = useState<boolean>(false)
  const richText = useRef<RichEditor | null>(null)
  const BASE_URL = Config.API_URL
  const [selectedDepartment, setSelectedDepartment] = React.useState<string>("")
  const [openedDepartment, setOpenedDepartment] = React.useState<boolean>(false)
  const [departments, setDepartments] = useState([])
  const [toggle, setToggle] = useState<boolean>(false)
  const [isSelectedLeader, setSelectionLeader] = useState<boolean>(false)
  const [selectedFiles, setSelectedFiles] = useState([])
  const [sendToEmail, setSendToEmail] = React.useState<string>("")

  useEffect(() => {
    if (announcementId !== undefined) {
      setIsCheckScreen(true)
      getAnnouncement({
        authToken: authToken,
        body: { ID: announcementId, Group: 0, Page: 0, Fetch: 1 },
      }).then((res) => {
        const announcementData = res[0]
        setTitleEvent(announcementData.Title)
        setMessageEvent(announcementData.Content)
        if (announcementData.Level === 0) {
          setSelectionLeader(false)
        } else {
          setSelectionLeader(true)
        }
        if (richText.current) {
          richText.current.setContentHTML(announcementData.Content)
        }
        const publicDateTimestamp = parseInt(announcementData.PublicDate, 10)
        setSelectedDate(moment.unix(publicDateTimestamp).toDate())

        setSelectedFiles(announcementData.Files)
      })
    } else {
      setIsCheckScreen(false)
    }
    requestImagePickerPermission()
  }, [])

  useEffect(() => {
    props.navigation.setOptions({
      title: isCheckScreen ? "Update Announcement" : "Add Announcement",
    })
  }, [isCheckScreen])

  const requestImagePickerPermission = async () => {
    const { status } = await ImagePicker.requestMediaLibraryPermissionsAsync()
    if (status !== "granted") {
      alert("Sorry, we need camera roll permissions to make this work!")
    }
  }

  const handleChangeTitleEvent = (text: string) => {
    setTitleEvent(text)
    setShowTitleError(false)
  }

  const handleUploadCover = async () => {
    const results = await DocumentPicker.getDocumentAsync({
      type: "*/*",
      multiple: true,
    })

    if (results.type === "success") {
      if (Platform.OS === "ios" || Platform.OS === "android") {
        setSelectedFiles((prevSelectedFiles) => [...prevSelectedFiles, results])
      } else {
        setSelectedFiles([results])
      }
    }
  }

  const removeSelectedFile = (index: number) => {
    setSelectedFiles((prevSelectedFiles) => {
      const newSelectedFiles = [...prevSelectedFiles]
      newSelectedFiles.splice(index, 1)
      return newSelectedFiles
    })
  }

  const handleCancelModel = React.useCallback(() => {
    props.navigation.navigate("AdminAnnouncementScreen")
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

  const handleSaveAnnouncement = async () => {
    const isDraftValue = 0
    handleAnnouncement(isDraftValue)
  }

  const handleDrapAnnouncement = async () => {
    const isDraftValue = 1
    handleAnnouncement(isDraftValue)
  }

  const handleAnnouncement = async (isDraftValue: number) => {
    if (titleEvent === "") {
      setShowTitleError(true)
    } else {
      setShowTitleError(false)
    }
    if (!titleEvent.trim()) {
      setTitleError("Please enter a title.")
      return
    }

    const addFiles = selectedFiles.map((file) => ({
      OriginalName: file.name || file.Originalname,
      FileType: file.mimeType || file.Type,
      FileName: file.name || file.Filename,
      Path: file.uri || file.Path,
      Size: file.size || file.Size,
      SizeText: `${file.size / 1024} KB` || `${file.size / 1024} KB`,
    }))

    const body = {
      AddFiles: addFiles,
      AnnouncementID: isCheckScreen ? announcementId : null,
      CUD: isCheckScreen ? 1 : 0,
      Content: messageEvent,
      DeleteFiles: [],
      // Email: sendToEmail,
      Email: "",
      Level: isSelectedLeader ? 1 : 0,
      PublicDate: convertHumanReadableToEpoch(selectedDate),
      Title: titleEvent,
      Type: "",
      isDraft: isDraftValue,
    }

    const headers = {
      "X-Access-Token": authToken,
    }

    try {
      const response: AnnoucementResponse | FetchProblem = await postFetch(
        `api/admin/CRUDAnnouncement`,
        body,
        headers,
      )

      if (response && response.success) {
        setProp("AdminAnnouncement", true)
        props.navigation.navigate("AdminAnnouncementScreen")
        if (!isCheckScreen) {
          setTitleEvent("")
          setMessageEvent("")
          setSelectedFiles([])
          setSelectedDate(new Date())
          setSendToEmail("None")
          setSelectionLeader(false)
        }
      }
    } catch (error) {
      console.log("Save Event Error error", error)
    }
  }

  const handleChooseImage = async () => {
    const response = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.All,
      quality: 1,
      base64: true,
    })

    if (!response.canceled && response.assets && response.assets.length > 0) {
      const { uri, width, height, base64 } = response.assets[0]
      const dataURI = `data:image/jpeg;base64,${base64}`

      // richText.current?.insertImage(dataURI, "Image description")
      const imgTag = `<img src="${dataURI}" alt="Image description" style="max-width: 100%;" />`
      richText.current?.insertHTML(imgTag)
    }
  }

  const handleCheckboxPress = () => {
    setSelectionLeader(!isSelectedLeader)
  }

  const dropdownItems = dataSendEmailTo.map((item) => ({
    label: item.name,
    value: item.value,
  }))

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === "ios" ? "padding" : "height"}
      style={styles.container}
    >
      <ScrollView>
        <View style={styles.scrollViewContent}>
          <TextField
            autoCapitalize="none"
            labelTx="announcementModal.title"
            placeholderTx="announcementModal.titleFieldPlaceholder"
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
                  <ScrollView>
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
                  </ScrollView>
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

          {/* <View style={[styles.wrapInputContain, { zIndex: 999 }]}>
            <Text style={styles.titleEventChild}>Send email to</Text>
            <DropDownPicker
              open={openedDepartment}
              value={selectedDepartment}
              items={dropdownItems}
              placeholder="Select"
              setItems={setDepartments}
              setOpen={setOpenedDepartment}
              setValue={setSelectedDepartment}
              //   containerStyle={{ paddingHorizontal: 10 }}
              dropDownContainerStyle={{
                alignSelf: "center",
                borderColor: Colors.greyBorderInput,
              }}
              placeholderStyle={{
                ...styles.textSelect,
                marginLeft: 23,
              }}
              style={{
                paddingHorizontal: 0,
                height: 42,
                minHeight: 42,
                maxHeight: 42,
                // height: selectBoxHeight,
                // minHeight: selectBoxHeight,
                // maxHeight: selectBoxHeight,
                paddingRight: 5,
                ...{
                  borderRadius: 5,
                  borderWidth: 0,
                  borderColor: Colors.greyBorderInput,
                  backgroundColor: Colors.white,
                  color: "#000",
                  width: "100%",
                  // marginBottom: 5,
                },
              }}
              labelStyle={{
                // ...styles.textSelect,
                marginLeft: 10,
              }}
              ArrowDownIconComponent={(style) => (
                <MaterialCommunityIcons
                  name="menu-down"
                  size={20}
                  color={Colors.black}
                  style={style.style}
                />
              )}
              ArrowUpIconComponent={(style) => (
                <MaterialCommunityIcons
                  name="menu-up"
                  size={20}
                  color={Colors.black}
                  style={style.style}
                />
              )}
              onSelectItem={(item: any) => {
                setToggle(!toggle)
                setSendToEmail(item.value)
              }}
            />
          </View> */}
          <View style={styles.wrapInputContain}>
            <Checkbox
              title="Only Leaders"
              checked={isSelectedLeader}
              onPress={handleCheckboxPress}
            />
          </View>
          <View style={styles.wrapInputContain}>
            <TouchableOpacity onPress={handleUploadCover} testID="upload-cover">
              <View style={styles.outerUploadCover}>
                <Text style={styles.btnUploadCover}>Upload File</Text>
              </View>
            </TouchableOpacity>
          </View>

          {selectedFiles.length > 0 && (
            <FlatList
              data={selectedFiles}
              keyExtractor={(item, index) => index.toString()}
              renderItem={({ item, index }) => {
                return (
                  <View style={[styles.rowSpaceBetween, styles.itemFileContent]}>
                    <View style={{ flex: 1 }}>
                      <Text style={styles.title} numberOfLines={1} ellipsizeMode="tail">
                        {item.name || item.Filename}
                      </Text>
                    </View>
                    <TouchableOpacity onPress={() => removeSelectedFile(index)}>
                      <View style={styles.bgIcon}>
                        <MaterialCommunityIcons
                          name="delete-outline"
                          size={24}
                          color={Colors.primary}
                          style={styles.styleIcons}
                        />
                      </View>
                    </TouchableOpacity>
                  </View>
                )
              }}
            />
          )}

          <Button
            tx="eventModal.btnSave"
            style={[$tapButton, $bgPrimary]}
            preset="reversed"
            onPress={handleSaveAnnouncement}
            testID="save-button"
          />

          <Button
            tx="eventModal.btnDraft"
            style={[$tapButton, $bgDraft]}
            preset="reversed"
            onPress={handleDrapAnnouncement}
          />

          <TouchableOpacity onPress={handleCancelModel}>
            <View style={$buttonCancel}>
              <Text style={$textButtonCancel}>Cancel</Text>
            </View>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingVertical: 10,
    height: "100%",
    backgroundColor: Colors.background,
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
  rowSpaceBetween: {
    display: "flex",
    flexDirection: "row",
    justifyContent: "space-between",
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
  },
  wrapInputContain: {
    marginBottom: 10,
  },

  titleEventChild: {
    fontSize: 14,
    fontFamily: typography.primary.medium,
    color: Colors.black,
    fontWeight: "400",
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
    borderBottomColor: Colors.greyBorderInput,
    borderLeftColor: Colors.greyBorderInput,
    borderRightColor: Colors.greyBorderInput,
    // height: 400,
    // overflow: "hidden",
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
    backgroundColor: "#fff",
    borderBottomColor: "rgba(196, 196, 196, 0.32)",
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

  textSelect: {
    fontFamily: typography.fonts.inter.normal,
    fontWeight: "400",
    fontSize: 14,
    lineHeight: 17,
    color: Colors.holderGrey,
  },
  itemFileContent: {
    paddingHorizontal: 10,
    paddingVertical: 6,
    backgroundColor: "#fff",
    // height: "100%",
    // width: "100%",
    marginBottom: 10,
    borderRadius: 5,
  },
  bgIcon: {
    position: "relative",
    width: 30,
    height: 30,
    borderRadius: 50,
    backgroundColor: Colors.pinkPastel,
  },

  styleIcons: {
    position: "absolute",
    top: 3,
    left: 3,
    right: 0,
  },

  title: {
    color: Colors.black,
    fontSize: 14,
    fontFamily: typography.fonts.inter.normal,
  },
})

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
