import React, { useCallback, useEffect, useMemo } from "react"
import { StyleSheet, View } from "react-native"
import { Screen, Text } from "../../components"
import { HeaderBackground } from "./components/HeaderBackground"
import { Event } from "./components/Event"
import { Statistics } from "./components/Statistics"
import { Members } from "./components/Members"
import { Announcement } from "./components/Announcement"
import { useStores } from "../../models"
import Colors from "../../constants/Colors"
import { useIsFocused } from "@react-navigation/native"
import Config from "../../config"
import { getEvent } from "../../services/api"
import { EventsType } from "../../types"
import { typography } from "../../theme"

export function AdminDashboardScreen(props: any) {
  const {
    authenticationStore: { authToken },
    userStore: { Name, Dept },
  } = useStores()
  const isFocused = useIsFocused()
  const [listEvent, setListEvent] = React.useState<EventsType[] | null | undefined>([])

  useEffect(() => {
    if (isFocused)
      getEvent({ authToken: authToken }).then((res) => {
        setListEvent(res)
      })
  }, [isFocused])

  const HeaderComponent = useCallback(() => {
    if (listEvent.length > 0)
      return (
        <View style={styles.container}>
          <Text
            style={{
              color: "#333333",
              fontFamily: typography.fonts.inter.normal,
              fontSize: 18,
              fontWeight: "700",
              marginBottom: 5,
            }}
          >
            Welcome, {Name}
          </Text>
          <Text
            text={"May your workday be filled with happiness and meaningful moments"}
            style={{
              color: "#333333",
              textAlign: "justify",
              fontSize: 12,
              fontWeight: "600",
              lineHeight: 12,
              letterSpacing: -0.5,
              fontFamily: typography.fonts.inter.normal,
            }}
          ></Text>
        </View>
      )
    return <HeaderBackground name={Name} />
  }, [Name, listEvent])

  return (
    <Screen
      preset="auto"
      contentContainerStyle={{
        justifyContent: "center",
        width: "100%",
        paddingVertical: 20,
      }}
      backgroundColor={Colors.background}
    >
      <View style={{ width: "100%", alignSelf: "center", paddingHorizontal: 10 }}>
        <HeaderComponent />
        {listEvent.length > 0 && (
          <Event
            // authToken={authToken}
            // images={[
            //   "http://118.69.35.89:3030/public/uploads/image/events/1688105043.jpg",
            //   "http://118.69.35.89:3030/public/uploads/image/events/1688105043.jpg",
            //   "http://118.69.35.89:3030/public/uploads/image/events/1688105043.jpg",
            //   "http://118.69.35.89:3030/public/uploads/image/events/1688105043.jpg",
            //   "http://118.69.35.89:3030/public/uploads/image/events/1688105043.jpg",
            //   "http://118.69.35.89:3030/public/uploads/image/events/1688105043.jpg",
            //   "http://118.69.35.89:3030/public/uploads/image/events/1688105043.jpg",
            //   "http://118.69.35.89:3030/public/uploads/image/events/1688105043.jpg",
            //   "http://118.69.35.89:3030/public/uploads/image/events/1688105043.jpg",
            //   "http://118.69.35.89:3030/public/uploads/image/events/1688105043.jpg",
            // ]}
            listEvent={listEvent}
          />
        )}
        <Statistics authToken={authToken} />
        <Members Dept={Dept} authToken={authToken} />
        <Announcement authToken={authToken} />
      </View>
    </Screen>
  )
}

const styles = StyleSheet.create({
  container: {
    width: "100%",
    flexDirection: "column",
  },
})
