import React from "react"
import { HeaderButtons, Item } from "react-navigation-header-buttons"
import { MaterialHeaderButton } from "../../../components/MaterialHeaderButton"
import { MaterialCommunityIcons, MaterialIcons } from "@expo/vector-icons"
import { StyleSheet, Image, TouchableOpacity, View } from "react-native"

import avatar from "../../../assets/images/avt.jpg"
import { useNavigation } from "@react-navigation/native"
import { useStores } from "../../../models"
interface HeaderRightProps {
  onUserPress: () => void
  onNotifyPress: () => void
}
const GAPostionId = "{37b4ff5e-fc24-4270-99d0-4c3f133dadaa}"
export const HeaderRight: React.FC<HeaderRightProps> = ({ onUserPress, onNotifyPress }) => {
  const {
    userStore: { PositionID },
  } = useStores()
  const navigation = useNavigation()

  return (
    <View style={{ marginRight: -14 + 20 }}>
      <HeaderButtons HeaderButtonComponent={MaterialHeaderButton}>
        <Item
          title="weather-night"
          iconSize={22}
          iconName="weather-night"
          IconComponent={MaterialCommunityIcons}
          color="#434343"
          style={styles.iconMenu}
          onPress={() => alert("search")}
        />
        <Item
          title="help-outline"
          iconSize={22}
          iconName="help-outline"
          IconComponent={MaterialIcons}
          color="#434343"
          style={styles.iconMenu}
          onPress={() => navigation.navigate("Help")}
        />
        <Item
          title="calendar-clock-outline"
          iconSize={22}
          iconName="calendar-clock-outline"
          IconComponent={MaterialCommunityIcons}
          color="#434343"
          style={styles.iconMenu}
          onPress={() => navigation.navigate("RoomBooking")}
        />
        {PositionID === GAPostionId && (
          <Item
            title="notifications-none"
            iconSize={22}
            iconName="notifications-none"
            IconComponent={MaterialIcons}
            color="#434343"
            style={styles.iconMenu}
            onPress={onNotifyPress}
          />
        )}
        {/* <Item
        title="user"
        iconSize={30}
        iconName="user"
        IconComponent={AntDesign}
        style={styles.userItem}
        onPress={onUserPress}
      /> */}

        <TouchableOpacity onPress={onUserPress}>
          <Image source={avatar} alt="avatar" style={styles.avatar} />
        </TouchableOpacity>
      </HeaderButtons>
    </View>
  )
}

const styles = StyleSheet.create({
  iconMenu: {},
  // eslint-disable-next-line react-native/sort-styles
  avatar: {
    borderRadius: 50,
    height: 35,
    width: 35,
  },
})
