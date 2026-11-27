import {
	StyleSheet,
	Text,
	View,
	Platform,
	Image,
	ImageSourcePropType,
	TextStyle,
	ViewStyle,
} from "react-native";
import React from "react";
import { spacing, typography } from "../../theme";
import { AutoImage, AutoImageProps } from "../image/AutoImage";
import logoDefault from "../../assets/images/logo/logo-login.png";

export interface AuthLogoProps extends AutoImageProps {
	source: ImageSourcePropType;
	txHeader: string;
	txInfo: string;
	showtx?: boolean;
}

export const AuthLogo: React.FC<AuthLogoProps> = ({
	source,
	txHeader,
	txInfo,
	showtx = true,
}) => {
	const resolvedImageLogo = source || logoDefault;
	return (
		<>
			<View style={$imageContainer} testID="container-image">
				<AutoImage
					testID="image"
					source={
						Platform.OS === "web"
							? resolvedImageLogo
							: {
									uri: Image.resolveAssetSource(
										resolvedImageLogo as ImageSourcePropType
									)?.uri,
							  }
					}
				/>
			</View>
			{showtx && (
				<>
					<Text testID="test-header" style={$textHeader}>
						{txHeader}
					</Text>
					<Text testID="test-info" style={$textInfo}>
						{txInfo}
					</Text>
				</>
			)}
		</>
	);
};
const $imageContainer: ViewStyle = {
	alignItems: "center",
	justifyContent: "center",
	marginTop: spacing.lg,
};
const $textHeader: TextStyle = {
	paddingHorizontal: spacing.xxxs,
	color: "#333",
	fontSize: 16,
	lineHeight: 30,
	fontWeight: "700",
	marginTop: spacing.xxl,
	fontFamily: typography.primary.bold,
	letterSpacing: 0.374,
};
const $textInfo: TextStyle = {
	paddingHorizontal: spacing.xxxs,
	marginTop: 8,
	color: "#8A8D93",
	fontSize: 13,
	lineHeight: 20,
	fontWeight: "400",
	fontFamily: typography.primary.medium,
	letterSpacing: 0.37,
};
