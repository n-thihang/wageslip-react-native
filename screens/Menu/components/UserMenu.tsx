import { FontAwesome5, MaterialIcons } from "@expo/vector-icons";
import React, { useState } from "react";
import {
	Menu,
	MenuOption,
	MenuOptions,
	MenuTrigger,
} from "react-native-popup-menu";
import { Image, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { MenuItem } from "./MenuItem";
import avatar from "../../../assets/images/avt.jpg";
import { MaterialCommunityIcons } from "@expo/vector-icons";
import { useStores } from "../../../models";
import colors from "../../../constants/Colors";
import { useNavigation } from "@react-navigation/native";

export const UserMenu: React.FC<any> = ({
	menuRef,
	opened,
	onBackdropPress,
	onOptionSelect,
}) => {
	const {
		authenticationStore: { logout },
		userStore: { removeUser },
	} = useStores();

	const navigation = useNavigation();

	const handleProfilePress = () => {
		navigation.navigate("Profile");
		onBackdropPress();
	};
	
	const handleChangePasswordPress = () => {
		navigation.navigate("ChangePassword");
		onBackdropPress();
	};

	const handleLogoutPress = () => {
		logout();
		removeUser();
		navigation.navigate("Login");
		onBackdropPress();
	};
	  

	return (
		<Menu
			name={"userMenu"}
			ref={menuRef}
			opened={opened}
			onBackdropPress={onBackdropPress}
			onSelect={onOptionSelect}
			style={styles.menuContainer}
		>
			<MenuTrigger text=""/>
			<MenuOptions>
				<View style={styles.dropdownAccount}>
					<View style={styles.itemAccount}>
						<Image source={avatar} style={styles.avatar} />
						<View style={styles.infoAccount}>
							<Text style={styles.txtName}>Nguyen Van A</Text>
							<Text style={styles.txtId}>445</Text>
						</View>
					</View>
					<View style={styles.hr} />

					<TouchableOpacity
						onPress={handleProfilePress}
					>
						<View style={styles.itemAccount}>
							<MaterialCommunityIcons
								name="account-outline"
								size={20}
								color={colors.grey}
							/>
							<Text style={styles.txtPage}>Profile</Text>
						</View>
					</TouchableOpacity>

					<TouchableOpacity
						onPress={handleChangePasswordPress}
					>
						<View style={styles.itemAccount}>
							<MaterialCommunityIcons
								name="shield-lock-outline"
								size={20}
								color={colors.grey}
							/>
							<Text style={styles.txtPage}>Change Password</Text>
						</View>
					</TouchableOpacity>
					<View style={styles.hr} />

					<TouchableOpacity
						onPress={handleLogoutPress}
					>
						<View style={styles.itemAccount}>
							<MaterialCommunityIcons
								name="logout-variant"
								size={20}
								color={colors.grey}
							/>
							<Text style={styles.txtPage}>Logout</Text>
						</View>
					</TouchableOpacity>
				</View>
			</MenuOptions>
		</Menu>
	);
};

const styles = StyleSheet.create({
	menuContainer: {
		position: "absolute",
		top: 70,
		right: 20,
	},

	dropdownAccount: {
		
	},

  itemAccount: {
    display: "flex",
    flexDirection: "row",
    alignItems: "center",
    padding: 10,
  },

  avatar: {
    borderRadius: 50,
    height: 35,
    width: 35,
  },

  infoAccount: {
    marginLeft: 10,
  },

  txtName: {
    color: "#333",
    fontSize: 14,
    fontFamily: "Inter-SemiBold",
  },

  txtId: {
    color: "#8A8D93",
    fontSize: 12,
    fontFamily: "Inter-Regular",
  },

  txtPage: {
    marginLeft: 15,
    color: colors.grey,
    fontSize: 14,
    fontFamily: "Inter-SemiBold",
    fontWeight: "600",
  },

  hr: {
    borderBottomColor: "#c4c4c4",
    borderBottomWidth: 1,
    // marginVertical: 10,
  },
})
