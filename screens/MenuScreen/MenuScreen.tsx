import { Image, StyleSheet, Text, View } from "react-native"
import React, { useEffect, useState } from "react"
import { useStores } from "../../models"
import AsyncStorage from "@react-native-async-storage/async-storage"
import { Screen } from "../../components"
import Colors from "../../constants/Colors"
import { typography } from "../../theme"
import { MaterialCommunityIcons } from "@expo/vector-icons"
import MenuItem from "./components/MenuItem"
import Dropdown from "./components/Dropdown"
import { useNavigation } from "@react-navigation/native"

const GAPostionId = "{37b4ff5e-fc24-4270-99d0-4c3f133dadaa}"
export function MenuScreen() {
  const { userStore, authenticationStore } = useStores()
  const [imagePath, setImagePath] = useState<string | null>(userStore.Picture || null)

  useEffect(() => {
    loadImageFromStorage()
  }, [])

  const navigator = useNavigation<any>()

  const items = [
    {
      label: "Payslip",
      iconName: "credit-card-outline",
      IconComponent: MaterialCommunityIcons,
      onPress: () => {
        navigator.navigate("Payslip")
      },
      title: "Payslip",
      isEnd: true,
    },
    {
      label: "Sent Application",
      iconName: "application-outline",
      IconComponent: MaterialCommunityIcons,
      onPress: () => {
        navigator.navigate("SentApplication")
      },
      title: "Attendance",
      isEnd: true,
    },
    userStore.PositionID === GAPostionId && {
      label: "Ho Chi Minh",
      iconName: "office-building-outline",
      IconComponent: MaterialCommunityIcons,
      // onPress: () => {},
      title: "Adminstrator",
      isDropdown: true,
      items: [
        {
          label: "Check Timesheet",
          iconName: "calendar-check-outline",
          IconComponent: MaterialCommunityIcons,
          onPress: () => {
            navigator.navigate("CheckTimesheet", { location: 0 })
          },
          //   title: null,
        },
        {
          label: "Check Application",
          iconName: "file-check-outline",
          IconComponent: MaterialCommunityIcons,
          onPress: () => {
            navigator.navigate("CheckApplication", { Branch: "HCM" })
          },
          //   title: "",
        },
        {
          label: "Approval Flow",
          iconName: "elevator-down",
          IconComponent: MaterialCommunityIcons,
          onPress: () => {
            navigator.navigate("MenuApprovalFlow", { Branch: "HCM" })
          },
          //   title: "",
        },
      ],
    },
    userStore.PositionID === GAPostionId && {
      label: "Đà Nẵng",
      iconName: "office-building-outline",
      IconComponent: MaterialCommunityIcons,
      // onPress: () => {},
      //   title: "Adminstrator",
      isDropdown: true,
      items: [
        {
          label: "Check Timesheet",
          iconName: "calendar-check-outline",
          IconComponent: MaterialCommunityIcons,
          onPress: () => {
            navigator.navigate("CheckTimesheet", { location: 2 })
          },
          //   title: null,
        },
        {
          label: "Check Application",
          iconName: "file-check-outline",
          IconComponent: MaterialCommunityIcons,
          onPress: () => {
            navigator.navigate("CheckApplication", { Branch: "DN" })
          },
          //   title: "",
        },
        {
          label: "Approval Flow",
          iconName: "elevator-down",
          IconComponent: MaterialCommunityIcons,
          onPress: () => {
            navigator.navigate("MenuApprovalFlow", { Branch: "DN" })
          },
          //   title: "",
        },
      ],
    },
    userStore.PositionID === GAPostionId && {
      label: "Hà Nội",
      iconName: "office-building-outline",
      IconComponent: MaterialCommunityIcons,
      // onPress: () => {},
      //   title: "Adminstrator",
      isDropdown: true,
      items: [
        {
          label: "Check Timesheet",
          iconName: "calendar-check-outline",
          IconComponent: MaterialCommunityIcons,
          onPress: () => {
            navigator.navigate("CheckTimesheet", { location: 1 })
          },
          //   title: null,
        },
        {
          label: "Check Application",
          iconName: "file-check-outline",
          IconComponent: MaterialCommunityIcons,
          onPress: () => {
            navigator.navigate("CheckApplication", { Branch: "HN" })
          },
          //   title: "",
        },
        {
          label: "Approval Flow",
          iconName: "elevator-down",
          IconComponent: MaterialCommunityIcons,
          onPress: () => {
            navigator.navigate("MenuApprovalFlow", { Branch: "HN" })
          },
          //   title: "",
        },
      ],
    },
    userStore.PositionID === GAPostionId && {
      label: "Announcements",
      iconName: "speaker",
      IconComponent: MaterialCommunityIcons,
      onPress: () => {
        navigator.navigate("AdminAnnouncement")
      },
      //   title: "",
    },
    userStore.PositionID === GAPostionId && {
      label: "Event",
      iconName: "star-shooting-outline",
      IconComponent: MaterialCommunityIcons,
      onPress: () => {
        navigator.navigate("Events")
      },
      //   title: "",
      isEnd: true,
    },
    {
      label: "Profile",
      iconName: "account-outline",
      IconComponent: MaterialCommunityIcons,
      onPress: () => {
        navigator.navigate("Profile")
      },
      title: "Account",
    },
    {
      label: "Change Password",
      iconName: "shield-lock-outline",
      IconComponent: MaterialCommunityIcons,
      onPress: () => {
        navigator.navigate("ChangePassword")
      },
      //   title: "Account",
      isEnd: true,
    },
    {
      label: "Help",
      iconName: "help-circle-outline",
      IconComponent: MaterialCommunityIcons,
      onPress: () => {
        navigator.navigate("Help")
      },
      title: "",
      isEnd: true,
    },
    {
      label: "Logout",
      iconName: "logout-variant",
      IconComponent: MaterialCommunityIcons,
      onPress: () => {
        authenticationStore.logout()
        userStore.removeUser()
        //navigator.navigate("Login")
      },
      title: "",
      isEnd: true,
    },
  ].filter((item) => item !== undefined)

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
    <Screen preset="auto" safeAreaEdges={["top"]} backgroundColor={Colors.background}>
      <View style={styles.containerCenter}>
        <View style={styles.uploadImage}>
          <Image
            style={styles.image}
            source={{ uri: `data:image/jpeg;base64,${imagePath}` }}
            testID="profile-image"
          />
        </View>
        <Text
          style={{
            color: Colors.black,
            fontFamily: typography.fonts.inter.normal,
            fontSize: 14,
            fontStyle: "normal",
            fontWeight: "600",
            lineHeight: 16,
          }}
        >
          {userStore.Name}
        </Text>
      </View>
      <View>
        {items.map((item, index) => {
          if (!item) return <></>
          const itemStyle = !item.isDropdown ? { paddingLeft: 15 } : {}
          const titleStyle = item.isDropdown ? { paddingLeft: 15 } : {}
          return (
            <View key={index}>
              {!item.title && <View style={styles.hr} />}

              <View
                style={{
                  ...itemStyle,
                  backgroundColor: Colors.white,
                }}
              >
                {item.title && (
                  <Text
                    style={{
                      color: Colors.black,
                      fontFamily: typography.fonts.inter.normal,
                      fontSize: 14,
                      fontStyle: "normal",
                      fontWeight: "500",
                      lineHeight: 16,
                      marginBottom: 3,
                      marginTop: 12,
                      ...titleStyle,
                    }}
                  >
                    {item.title}
                  </Text>
                )}
                {item.isDropdown ? <Dropdown dropdownItem={item} /> : <MenuItem {...item} />}
              </View>
              {item.isEnd && <View style={{ height: 10 }} />}
            </View>
          )
        })}
      </View>
    </Screen>
  )
}

const styles = StyleSheet.create({
  containerCenter: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 20,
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
    marginBottom: 10,
  },
  image: {
    position: "relative",
    borderRadius: 50,
    borderColor: Colors.lightGrey,
    borderWidth: 1,
    width: 100,
    height: 100,
  },
  hr: {
    borderBottomColor: "#E0E0E0",
    borderBottomWidth: 1,
    width: "100%",
  },
})
