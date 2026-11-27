import React, { useEffect, useState } from "react"
import {
  StyleSheet,
  ViewStyle,
  TextStyle,
  TouchableOpacity,
  View,
  ScrollView,
  Platform,
} from "react-native"
import { Feather, FontAwesome } from "@expo/vector-icons"
import { Image } from "react-native"
import colors from "../../constants/Colors"
import { TextField } from "../../components/input/TextField"
import { useStores } from "../../models"
import { MaterialCommunityIcons } from "@expo/vector-icons"
import { launchImageLibraryAsync, MediaTypeOptions } from "expo-image-picker"
import AsyncStorage from "@react-native-async-storage/async-storage"
import { UploadAvatarResponse } from "../../types"
import { FetchProblem, postFetch } from "../../services/fetch"
import { typography } from "../../theme"
import Colors from "../../constants/Colors"

interface ProfileScreenProps {}
export const ProfileScreen: React.FC<ProfileScreenProps> = () => {
  const { userStore, authenticationStore } = useStores()

  const authToken = authenticationStore.authToken

  const [imagePath, setImagePath] = useState<string | null>(userStore.Picture || null)

  useEffect(() => {
    loadImageFromStorage()
  }, [])

  const uploadImage = async () => {
    try {
      const response = await launchImageLibraryAsync({
        mediaTypes: MediaTypeOptions.Images,
        allowsEditing: true,
        aspect: [1, 1],
        quality: 1,
      })
      if (!response.canceled) {
        const { uri } = response.assets[0]
        const base64Image = await convertImageToBase64(uri)
        const imageData = (base64Image as string).replace(/^data:image\/(png|jpeg|jpg);base64,/, "")

        try {
          const response: UploadAvatarResponse | FetchProblem = await postFetch(
            `api/auth/avatar?token=${authToken}`,
            { image: imageData },
          )

          if (response && response.success) {
            // Lưu base64 vào state, store và AsyncStorage
            userStore.setPicture(imageData)
            setImagePath(imageData)
            await saveImageToStorage(imageData)
          }
        } catch (error) {
          // Handle error
        }
      }
    } catch (error) {
      console.log("Error uploading image:", error)
    }
  }

  const convertImageToBase64 = async (imageUri: string): Promise<string> => {
    const response = await fetch(imageUri)
    const blob = await response.blob()
    return new Promise((resolve, reject) => {
      const reader = new FileReader()
      reader.onloadend = () => {
        const base64String = reader.result as string
        resolve(base64String)
      }
      reader.onerror = (error) => {
        reject(error)
      }
      reader.readAsDataURL(blob)
    })
  }

  const saveImageToStorage = async (imageData: string) => {
    try {
      await AsyncStorage.setItem("profileImage", imageData)
    } catch (error) {
      console.log("Error saving image to AsyncStorage:", error)
    }
  }

  const loadImageFromStorage = async () => {
    try {
      const imageData = await AsyncStorage.getItem("profileImage")
      if (imageData) {
        // Hiển thị hình ảnh từ dữ liệu imageData
        setImagePath(imageData)
      }
    } catch (error) {
      console.log("Error loading image from AsyncStorage:", error)
    }
  }

  return (
    <View style={styles.container}>
      <ScrollView>
        <View style={styles.scrollViewContent}>
          <View style={styles.containerCenter}>
            <View style={styles.uploadImage}>
              <Image
                style={styles.image}
                source={{ uri: `data:image/jpeg;base64,${imagePath}` }}
                testID="profile-image"
              />
              <TouchableOpacity onPress={uploadImage} style={styles.editIconContainer}>
                <MaterialCommunityIcons
                  name="camera-outline"
                  size={20}
                  color={colors.primary}
                  style={styles.iconCamera}
                  testID="upload-image-icon"
                />
              </TouchableOpacity>
            </View>
          </View>
          <View style={{paddingHorizontal: 10}}>
          <TextField
            value={userStore.Code}
            autoCapitalize="none"
            labelTx="profileScreen.empCodeFieldLabel"
            placeholderTx="profileScreen.empCodeFieldPlaceholder"
            LabelTextProps={{ style: $textLabel }}
            inputWrapperStyle={$inputWrapperStyle}
            style={{ fontSize: 14 }}
            editable={false}
          />
          <TextField
            value={userStore.Position}
            autoCapitalize="none"
            labelTx="profileScreen.positionFieldLabel"
            placeholderTx="profileScreen.positionFieldPlaceholder"
            LabelTextProps={{ style: $textLabel }}
            inputWrapperStyle={$inputWrapperStyle}
            style={{ fontSize: 14 }}
            editable={false}
          />
          <TextField
            value={userStore.Name}
            autoCapitalize="none"
            labelTx="profileScreen.nameFieldLabel"
            placeholderTx="profileScreen.nameFieldPlaceholder"
            LabelTextProps={{ style: $textLabel }}
            inputWrapperStyle={$inputWrapperStyle}
            style={{ fontSize: 14 }}
            editable={false}
          />
          <TextField
            value={userStore.Email}
            autoCapitalize="none"
            labelTx="profileScreen.emailFieldLabel"
            placeholderTx="profileScreen.emailFieldPlaceholder"
            LabelTextProps={{ style: $textLabel }}
            inputWrapperStyle={$inputWrapperStyle}
            style={{ fontSize: 14 }}
            editable={false}
          />
          <TextField
            value={userStore.Phone1}
            autoCapitalize="none"
            labelTx="profileScreen.phoneFieldLabel"
            placeholderTx="profileScreen.phoneFieldPlaceholder"
            LabelTextProps={{ style: $textLabel }}
            inputWrapperStyle={$inputWrapperStyle}
            style={{ fontSize: 14 }}
            editable={false}
          />
          <TextField
            value={userStore.DOB}
            autoCapitalize="none"
            labelTx="profileScreen.dateOfBirthFieldLabel"
            LabelTextProps={{ style: $textLabel }}
            inputWrapperStyle={$inputWrapperStyle}
            style={{ fontSize: 14 }}
            editable={false}
          />
          <TextField
            value={userStore.Identify}
            autoCapitalize="none"
            labelTx="profileScreen.idNoFieldLabel"
            placeholderTx="profileScreen.idNoFieldPlaceholder"
            LabelTextProps={{ style: $textLabel }}
            inputWrapperStyle={$inputWrapperStyle}
            style={{ fontSize: 14 }}
            editable={false}
          />
          <TextField
            value={userStore.TaxCode}
            autoCapitalize="none"
            labelTx="profileScreen.taxCodeFieldLabel"
            placeholderTx="profileScreen.taxCodeFieldPlaceholder"
            LabelTextProps={{ style: $textLabel }}
            inputWrapperStyle={$inputWrapperStyle}
            style={{ fontSize: 14 }}
            editable={false}
          />
          <TextField
            value={userStore.Address1}
            autoCapitalize="none"
            labelTx="profileScreen.addressFieldLabel"
            placeholderTx="profileScreen.addressFieldPlaceholder"
            LabelTextProps={{ style: $textLabel }}
            inputWrapperStyle={$inputWrapperStyle}
            style={{ fontSize: 14 }}
            editable={false}
          />
          </View>
          
        </View>
      </ScrollView>
    </View>
  )
}

const styles = StyleSheet.create({
  scrollViewContent: {
    flexGrow: 1,
    ...Platform.select({
      android: {
        paddingBottom: 35,
      },
    }),
  },
  container: {
    flex: 1,
    // paddingHorizontal: 10,
    paddingVertical: 20,
    backgroundColor: Colors.background
  },

  containerCenter: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },

  uploadImage: {
    position: "relative",
    width: 100,
    height: 100,
    flex: 1,
    marginHorizontal: 0,
    display: "flex",
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    marginTop: 20,
    marginBottom: 20,
  },

  image: {
    position: "relative",
    borderRadius: 50,
    borderColor: colors.lightGrey,
    borderWidth: 1,
    width: 100,
    height: 100,
  },

  editIconContainer: {
    position: "absolute",
    bottom: 0,
    right: 0,
    backgroundColor: colors.pinkPastel,
    borderRadius: 20,
    width: 30,
    height: 30,
  },

  iconCamera: {
    position: "absolute",
    top: 5,
    left: 5,
    zIndex: 1,
  },
})

const $textLabel: TextStyle = {
  fontSize: 14,
  fontFamily: typography.primary.medium,
  color: colors.black,
  fontWeight: "400",
}
const $inputWrapperStyle: TextStyle = {
  backgroundColor: colors.white,
  borderRadius: 5,
  borderWidth: 0,
  borderColor: Colors.greyBorderInput,
  borderStyle: "solid",
  marginBottom: 10,
}
