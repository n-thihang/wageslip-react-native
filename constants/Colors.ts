import { Platform } from "react-native";

const tintColorLight = '#2f95dc';
const tintColorDark = '#fff';

export default {
  light: {
    text: '#000',
    background: '#fff',
    tint: tintColorLight,
    tabIconDefault: '#ccc',
    tabIconSelected: tintColorLight,
  },
  dark: {
    text: '#fff',
    background: '#000',
    tint: tintColorDark,
    tabIconDefault: '#ccc',
    tabIconSelected: tintColorDark,
  },
  primary: '#EE4235',
  black: '#333333',
  grey: '#8A8D93',
  lightGrey: '#c4c4c4',
  holderGrey: '#BCBEC0',
  blue: '#0D6EFD',
  pinkPastel: '#FDCEDF',
  orange: '#FF5722',
  white: '#ffffff',
  background: "#F3F4F5",
  greyBorderInput: '#ced4da',
  borderColor: "rgba(196, 196, 196, 0.32)",
  boxShadow: {
    ...Platform.select({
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
    }),
  },
};


