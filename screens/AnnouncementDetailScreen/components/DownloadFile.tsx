import { Linking, Platform, StyleSheet, Text, TouchableOpacity, View } from "react-native"
import React, { useEffect, useRef, useState } from "react"
import { Feather } from "@expo/vector-icons"
import * as FileSystem from "expo-file-system"
import * as Notifications from "expo-notifications"
import * as MediaLibrary from "expo-media-library"
import Config from "../../../config"
import Constants from "expo-constants"
import * as IntentLauncher from "expo-intent-launcher"

export default function DownloadFile(props: any) {
  const { fileName } = props
  const [downloading, setDownloading] = useState<boolean>(false)
  const [downloadProgress, setDownloadProgress] = useState(0)
  const fileNameTest = "R_Union.doc"
  const fileUrlTest = "http://118.69.35.89:3031/download/R_Union.doc"
  const fileUrl = Config.API_URL + " /public/uploads/file/" + fileName

  const notificationListener = useRef<Notifications.Subscription | undefined>()
  const responseListener = useRef<Notifications.Subscription | undefined>()

  const downloadFromUrl = async (fileUrl: string, fileName: string, mimeType: string) => {
    try {
      setDownloading(true)
      setDownloadProgress(0)

      const downloadResumable = FileSystem.createDownloadResumable(
        fileUrl,
        `${FileSystem.documentDirectory}${fileName}`,
        {},
        (downloadProgress) => {
          const progress =
            downloadProgress.totalBytesWritten / downloadProgress.totalBytesExpectedToWrite
          const progressPercentage = Math.round(progress * 100)
          setDownloadProgress(progress * 100)
        },
      )

      const downloadResult: FileSystem.FileSystemDownloadResult | any =
        await downloadResumable.downloadAsync()

      if (downloadResult && downloadResult.uri) {
        const fileUri: string = downloadResult.uri

        const newFileName = await generateUniqueFileName(fileName)

        // Copy the downloaded file to a new location with the desired filename
        const newFileUri = `${FileSystem.documentDirectory}${newFileName}`
        await FileSystem.copyAsync({ from: fileUri, to: newFileUri })

        // Wait for the file copy to complete
        await FileSystem.getInfoAsync(newFileUri)

        await saveFileToMediaLibraryAsync(newFileUri)
        showDownloadNotification(newFileUri, newFileName)

        setDownloading(false)
      } else {
        console.error("Failed to download file")
        setDownloading(false)
      }
    } catch (error) {
      console.error("Error downloading file:", error)
      setDownloading(false)
    }
  }

  const saveFileToMediaLibraryAsync = async (fileUri: string) => {
    try {
      const asset = await MediaLibrary.createAssetAsync(fileUri)
    } catch (error) {
      console.error("Error saving file to media library:", error)
    }
  }

  const showDownloadNotification = async (fileUri: string, newFileName: string) => {
    const progress = Math.min(downloadProgress, 100)
    const notificationContent = {
      title: `${newFileName}`,
      body: `Download successfully`,
      data: {
        fileInfo: {
          uri: fileUri,
        },
      },
      android: {
        channelId: "download-progress",
        progress: {
          max: 100,
          current: progress,
          indeterminate: progress === 0, // Indeterminate state when progress is 0
        },
      },
    }

    Notifications.setNotificationHandler({
      handleNotification: async () => ({
        shouldShowAlert: true,
        shouldPlaySound: false,
        shouldSetBadge: false,
      }),
    })

    Notifications.scheduleNotificationAsync({
      content: notificationContent,
      trigger: null,
    })
  }

  const registerNotificationListeners = () => {
    notificationListener.current = Notifications.addNotificationReceivedListener(handleNotification)
    responseListener.current = Notifications.addNotificationResponseReceivedListener(
      handleNotificationResponse,
    )
  }

  const unregisterNotificationListeners = () => {
    notificationListener.current?.remove()
    responseListener.current?.remove()
  }

  useEffect(() => {
    registerNotificationListeners()

    return () => {
      unregisterNotificationListeners()
    }
  }, [])
  return (
    <TouchableOpacity
      onPress={() => {
        downloadFromUrl(fileUrl, fileName, "")
      }}
    >
      <View style={[styles.item, props.style]}>
        <Text style={{ flex: 1 }}>{fileName}</Text>
        <Feather name="download" size={16} color="#EE4235" />
      </View>
    </TouchableOpacity>
  )
}

const styles = StyleSheet.create({
  item: {
    display: "flex",
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    padding: 10,
    borderRadius: 5,
    backgroundColor: "#fff",
  },
  // boxShadow: {
  //   ...Platform.select({
  //     ios: {
  //       shadowColor: "rgba(0, 0, 0, 0.07)",
  //       shadowOffset: { width: 0, height: 10.2 },
  //       shadowOpacity: 1,
  //       shadowRadius: 25.5,
  //       flexShrink: 0,
  //     },
  //     android: {
  //       elevation: 4,
  //     },
  //   }),
  // },
})

const generateUniqueFileName = async (originalFileName: string | null): Promise<string> => {
  if (!originalFileName) {
    throw new Error("Original file name is missing.")
  }

  let newFileName = originalFileName
  let counter = 1
  while (await doesFileExist(newFileName)) {
    const extensionIndex = originalFileName.lastIndexOf(".")
    const extension = originalFileName.substring(extensionIndex)
    newFileName = `${originalFileName.substring(0, extensionIndex)}(${counter})${extension}`
    counter++
  }
  return newFileName
}

const doesFileExist = async (fileName: string): Promise<boolean> => {
  const fileInfo = await FileSystem.getInfoAsync(`${FileSystem.documentDirectory}${fileName}`)
  return fileInfo.exists
}

const handleNotificationResponse = async (response: Notifications.NotificationResponse) => {
  const { actionIdentifier, notification } = response
  if (actionIdentifier === Notifications.DEFAULT_ACTION_IDENTIFIER) {
    const fileInfo = notification?.request.content.data?.fileInfo

    if (fileInfo?.uri) {
      const fileUri: string | null = fileInfo.uri

      if (fileUri) {
        setTimeout(async () => {
          await openFileDirectory(fileUri)
        }, 1000)
      }
    }
  }
}

const androidPackage = "com.example.app"
const openFileDirectory = async (fileUri?: string | null) => {
  try {
    if (!fileUri) {
      console.error("File URI is missing.")
      return
    }

    if (Platform.OS === "android") {
      const downloadsDirectory = FileSystem.documentDirectory + "Download/"
      const fileDirectoryUri =
        Platform.OS === "android" ? fileUri : downloadsDirectory + fileUri.replace("file://", "")

      if (Platform.OS === "android") {
        const fileExists = await FileSystem.getInfoAsync(fileDirectoryUri)
        if (fileExists) {
          // Use FileProvider to grant access to the file URI
          const packageName = Constants?.expoConfig?.android?.package

          const uriForIntent = `content://${androidPackage}.provider/external_files/${fileDirectoryUri.replace(
            "file://",
            "",
          )}`
          IntentLauncher.startActivityAsync("android.intent.action.VIEW", {
            data: uriForIntent,
            type: "application/*",
            flags: 1, // FLAG_GRANT_READ_URI_PERMISSION
          })
        } else {
          console.error("File does not exist.")
        }
      } else {
        Linking.openURL(fileDirectoryUri)
      }
    } else {
      console.warn("Mở Quản lý tập tin không được hỗ trợ trên nền tảng này.")
    }
  } catch (error) {
    console.error("Lỗi mở thư mục hoặc tệp:", error)
  }
}

const handleNotification = () => {
  // Handle the received notification here
}
