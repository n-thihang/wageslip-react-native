import React, { useState } from "react"
import { TouchableOpacity, View, Text, StyleSheet } from "react-native"
import { MaterialIcons } from "@expo/vector-icons"
import Colors from "../../constants/Colors"

interface CheckboxProps {
  title: string
  checked: boolean
  onPress: () => void
}

export const Checkbox: React.FC<CheckboxProps> = ({ title, checked, onPress }) => {
  return (
    <View style={styles.checkboxContainer}>
      <TouchableOpacity onPress={onPress}>
        <View style={[styles.checkbox, checked && styles.checked]}>
          {checked && <MaterialIcons name="check" size={14} color={Colors.primary} />}
        </View>
      </TouchableOpacity>
      <Text style={styles.title}>{title}</Text>
    </View>
  )
}

const styles = StyleSheet.create({
  checkboxContainer: {
    flexDirection: "row",
    alignItems: "center",
    flex: 1,
  },
  checkbox: {
    width: 20,
    height: 20,
    borderRadius: 4,
    borderWidth: 1,
    borderColor: Colors.black,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: Colors.white,
  },
  checked: {
    borderColor: Colors.primary,
    backgroundColor: Colors.white,
  },
  title: {
    marginLeft: 8,
    color: Colors.black,
  },
})
