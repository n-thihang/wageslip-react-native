import { Feather } from "@expo/vector-icons"
import React, { useEffect, useRef, useState } from "react"
import {
  View,
  TouchableOpacity,
  StyleSheet,
  Platform,
  Linking,
  StatusBar as RNStatusBar,
} from "react-native"
import { Text } from "../../components"
import * as FileSystem from "expo-file-system"
import * as Notifications from "expo-notifications"
import * as Permissions from "expo-permissions"
import * as MediaLibrary from "expo-media-library"
import * as IntentLauncher from "expo-intent-launcher"
import Constants from "expo-constants"

interface HelpScreenProps {}
export const HelpScreen: React.FC<HelpScreenProps> = () => {
  const [downloading, setDownloading] = useState<boolean>(false)
  const [downloadProgress, setDownloadProgress] = useState(0)

  const notificationListener = useRef<Notifications.Subscription | undefined>()
  const responseListener = useRef<Notifications.Subscription | undefined>()

  const fileUrl = "http://118.69.35.89:3031/download/ORIENTATION-HCM.zip"
  const filePurchaseRequestUrl = "http://118.69.35.89:3031/download/Purchase_Request.xls"
  const fileRUnionUrl = "http://118.69.35.89:3031/download/R_Union.doc"

  const boxShadow = Platform.select({
    ios: {
      shadowColor: "rgba(0, 0, 0, 0.07)",
      shadowOffset: { width: 0, height: 10.2 },
      shadowOpacity: 1,
      shadowRadius: 25.5,
      flexShrink: 0,
    },
    android: {
      elevation: 4,
    },
  })

  useEffect(() => {
    requestExternalStoragePermission()
    requestMediaLibraryPermission()
    registerNotificationListeners()

    return () => {
      unregisterNotificationListeners()
    }
  }, [])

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

  const handleNotification = () => {
    // Handle the received notification here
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

  const requestMediaLibraryPermission = async () => {
    const { status } = await MediaLibrary.requestPermissionsAsync()
    if (status !== "granted") {
      console.error("Ứng dụng chưa được cấp quyền truy cập vào thư viện phương tiện.")
      return
    }
  }

  const requestExternalStoragePermission = async () => {
    const { status } = await Permissions.askAsync(Permissions.MEDIA_LIBRARY)
    if (status !== "granted") {
      console.error("Ứng dụng chưa được cấp quyền truy cập vào thư viện phương tiện.")
      return
    }
  }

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

  const handleLinkMakingApp = async () => {
    const url = "http://118.69.35.89:3031/download/Making_application.pdf"
    await openURL(url)
  }

  const handleLinkApprovingApp = async () => {
    const url = "http://118.69.35.89:3031/download/Approving_application.pdf"
    await openURL(url)
  }

  const openURL = async (url: string) => {
    const supported = await Linking.canOpenURL(url)
    if (supported) {
      await Linking.openURL(url)
    }
  }

  return (
    <View style={styles.container}>
      {/* {downloading && <AnimatedDownloadIcon progress={downloadProgress} />} */}

      {/* Orienation */}
      <Text text="Orienation" style={styles.title} />

      <TouchableOpacity
        onPress={() => downloadFromUrl(fileUrl, "ORIENTATION-HCM.zip", "application/zip")}
        testID="btnHCMDownload"
      >
        <View style={styles.item}>
          <Text style={styles.txtNameHelp}>Hồ Chí Minh</Text>
          <Feather name="download" size={16} color="#EE4235" />
        </View>
      </TouchableOpacity>
      <TouchableOpacity
        onPress={() => downloadFromUrl(fileUrl, "ORIENTATION-HCM.zip", "application/zip")}
        testID="btnDNDownload"
      >
        <View style={styles.item}>
          <Text style={styles.txtNameHelp}>Đà Nẵng</Text>
          <Feather name="download" size={16} color="#EE4235" />
        </View>
      </TouchableOpacity>
      <TouchableOpacity
        onPress={() => downloadFromUrl(fileUrl, "ORIENTATION-HCM.zip", "application/zip")}
        testID="btnHNDownload"
      >
        <View style={styles.item}>
          <Text style={styles.txtNameHelp}>Hà Nội</Text>
          <Feather name="download" size={16} color="#EE4235" />
        </View>
      </TouchableOpacity>

      {/* User manual */}
      <Text text="User manual" style={styles.title} />
      <TouchableOpacity onPress={handleLinkMakingApp} testID="btnMakingAppLink">
        <View style={styles.item}>
          <Text style={styles.txtNameHelp}>Making application</Text>
          <Feather name="external-link" size={16} color="#EE4235" />
        </View>
      </TouchableOpacity>
      <TouchableOpacity onPress={handleLinkApprovingApp} testID="btnApprovingAppLink">
        <View style={styles.item}>
          <Text style={styles.txtNameHelp}>Approving application</Text>
          <Feather name="external-link" size={16} color="#EE4235" />
        </View>
      </TouchableOpacity>

      {/* Application */}
      <Text text="Application" style={styles.title} />
      <TouchableOpacity
        onPress={() =>
          downloadFromUrl(
            filePurchaseRequestUrl,
            "Purchase_Request.xls",
            "application/vnd.ms-excel",
          )
        }
        testID="btnPurchaseRequestDownload"
      >
        <View style={styles.item}>
          <Text style={styles.txtNameHelp}>Purchare request</Text>
          <Feather name="download" size={16} color="#EE4235" />
        </View>
      </TouchableOpacity>
      <TouchableOpacity
        onPress={() => downloadFromUrl(fileRUnionUrl, "R_Union.doc", "application/msword")}
        testID="btnRUnionDownload"
      >
        <View style={styles.item}>
          <Text style={styles.txtNameHelp}>Join a union</Text>
          <Feather name="download" size={16} color="#EE4235" />
        </View>
      </TouchableOpacity>
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 10,
    // paddingVertical: 20,
  },
  title: {
    color: "#333",
    fontSize: 16,
    fontFamily: "Inter-Medium",
    marginBottom: 10,
    paddingTop: 20,
  },
  item: {
    display: "flex",
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    padding: 10,
    borderRadius: 5,
    backgroundColor: "#fff",
    marginBottom: 10,
  },
  txtNameHelp: {
    color: "#333",
    fontSize: 14,
    fontFamily: "Inter-Regular",
    fontWeight: "500",
  },
})
