import React from "react"
import { SafeAreaView } from "react-native-safe-area-context"
import { StyleSheet, View } from "react-native"
import { Screen } from "../../components"
import { AdminDashboardScreen } from "./AdminDashboardScreen"

export function DashboardScreen(props: any) {
  return (
    <>
      <Screen
        preset="auto"
        // safeAreaEdges={["bottom"]}
        style={{ height: "100%", marginVertical: 20 }}
        backgroundColor="#F5F5F5"
      >
        <AdminDashboardScreen />
      </Screen>
    </>
  )
}

const styles = StyleSheet.create({})
