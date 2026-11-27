import {
  View,
  Text,
  TextStyle,
  ViewStyle,
  Platform,
  ImageSourcePropType,
  Image,
  StyleProp,
  ImageProps
} from "react-native"
import React from "react"
import { AutoImage } from "../image/AutoImage"
import { spacing } from "../../theme"

interface Props extends ImageProps {
  source: ImageSourcePropType
  txMessageHeader: string
  txMesaageBody: string
  styleHeader?: StyleProp<ViewStyle>
  styleBody?: StyleProp<ViewStyle>
}

export const NotificationImage: React.FC<Props> = ({
  source,
  styleBody,
  styleHeader,
  txMesaageBody,
  txMessageHeader,
}) => {
  return (
    <View style={$imageContainer} testID="container-image">
      <AutoImage
        testID="image"
        source={
          Platform.OS === "web"
            ? source
            : { uri: Image.resolveAssetSource(source as ImageSourcePropType)?.uri }
        }
        maxHeight={280}
      />
      <Text testID="test-messageHeader" style={[$textMessageMode, styleHeader]}>
        {txMessageHeader}
      </Text>
      <Text testID="test-messageBody" style={[$textMessageInfoMode, styleBody]}>
        {txMesaageBody}
      </Text>
    </View>
  )
}
const $imageContainer: ViewStyle = {
  alignItems: "center",
  justifyContent: "center",
  marginTop: spacing.lg,
}
const $textMessageMode: TextStyle = {
  fontWeight: "700",
  fontSize: 24,
  lineHeight: 26,
  marginTop: 28,
}
const $textMessageInfoMode: TextStyle = {
  fontWeight: "700",
  fontSize: 16,
  lineHeight: 17,
  marginTop: 16,
  marginBottom: 58,
}
