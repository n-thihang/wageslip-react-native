import { DrawerContentScrollView } from "@react-navigation/drawer"
import React from "react"
import { Platform, View, Image } from "react-native"
import imageLogo from "../../../assets/images/logo/logo-login.png"
import { CustomDrawerItemList } from "./CustomDrawerItemList"
import { AutoImage } from "../../../components"
import { SafeAreaView } from "react-native-safe-area-context"

export const CustomDrawerContent = (props: any) => {
  // const isDrawerOpen = useDrawerStatus() === 'open';
  const headerTitles = {
    // Dashboard: {
    //   value: "HOME",
    // },
    // Payslip: {
    // 	value: "PAYSLIP",
    // },
    TimeSheet: {
      value: "ATTENDANCE",
    },
    "Ho Chi Minh": {
      value: "ADMINISTRATOR",
    },
  }

  const dropdowns = {
    "Ho Chi Minh": ["HCM_CheckTimesheet", "HCM_CheckApplication", "HCM_ApprovalFlow"],
    "Ha Noi": ["HN_CheckTimesheet", "HN_CheckApplication", "HN_ApprovalFlow"],
    "Da Nang": ["DN_CheckTimesheet", "DN_CheckApplication", "DN_ApprovalFlow"],
  }
  const ignoreScreens = [
    "Help",
    ...dropdowns["Ho Chi Minh"],
    ...dropdowns["Ha Noi"],
    ...dropdowns["Da Nang"],
  ]

  const withoutMenuScreens = { AnnouncementMenu: { value: "Announcement" }, EventsMenu: { value: "Events"} }
  // useEffect(() => {
  //   props.setIsOpenMenu(isDrawerOpen);
  // }, [isDrawerOpen])

  return (
    <DrawerContentScrollView {...props}>
      <SafeAreaView>
        <AutoImage
          source={
            Platform.OS === "web" ? imageLogo : { uri: Image.resolveAssetSource(imageLogo).uri }
          }
          style={{
            width: 180,
            height: 49,
            marginLeft: 13,
            marginTop: 32,
            marginBottom: 42,
          }}
        />
        <CustomDrawerItemList
          {...{ ...props, headerTitles, ignoreScreens, dropdowns, withoutMenuScreens }}
        />
      </SafeAreaView>
    </DrawerContentScrollView>
  )
}
