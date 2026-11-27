import React, { useCallback, useEffect, useState } from "react"
import { StyleSheet, View } from "react-native"
import { Text } from "../../../components"
import { typography } from "../../../theme"
import { Dimensions, ScrollView } from "react-native"
import { Member } from "./Member"
import { FlatList } from "react-native-gesture-handler"
import { getTeamMembers } from "../../../services/api"
import { MemberType } from "../../../types"
import { headerStyle } from "../../../constants/TextStyles"
import Colors from "../../../constants/Colors"
import { useIsFocused } from "@react-navigation/native"

const screenHeight = 800
const elementHeight = screenHeight * 0.075
export function Members(props: any) {
  const data = [
    {
      name: "Nguyen Van A",
      id: "123456",
      position: "Manager",
    },
    {
      name: "Nguyen Van B",
      id: "123456",
      position: "Manager",
    },
    {
      name: "Nguyen Van C",
      id: "123456",
      position: "Manager",
    },
    {
      name: "Nguyen Van D",
      id: "123456",
      position: "Manager",
    },
    {
      name: "Nguyen Van E",
      id: "123456",
      position: "Manager",
    },
    {
      name: "Nguyen Van F",
      id: "123456",
      position: "Manager",
    },
    {
      name: "Nguyen Van G",
      id: "123456",
      position: "Manager",
    },
    {
      name: "Nguyen Van H",
      id: "123456",
      position: "Manager",
    },
    {
      name: "Nguyen Van I",
      id: "123456",
      position: "Manager",
    },
    {
      name: "Nguyen Van J",
      id: "123456",
      position: "Manager",
    },
  ]
  const { Dept } = props
  const [teamMember, setTeamMember] = React.useState<MemberType[]>([])
  const [loading, setLoading] = React.useState<boolean>(false)
  const isFocused = useIsFocused()
  useEffect(() => {
    if (!isFocused) return
    setLoading(true)
    getTeamMembers({ authToken: props.authToken })
      .then((res) => {
        setTeamMember(res)
      })
      .finally(() => {
        setLoading(false)
      })
  }, [isFocused])

  const visibleNum = teamMember?.length > 3 ? 3 : teamMember?.length ?? 0
  const renderItem = useCallback(({ item }) => {
    return (
      <Member
        name={item.Name}
        id={item.Code}
        position={item.Position}
        picture={item.Picture}
        containerStyle={{
          height: elementHeight,
          alignSelf: "center",
        }}
      />
    )
  }, [])
  const hrView = useCallback(
    () => <View style={{ height: 10, backgroundColor: Colors.background }} />,
    [],
  )
  if (loading) return <></>
  return (
    <View style={{ width: "100%", marginTop: 20 }}>
      <Text
        text={Dept + " Members"}
        style={{
          ...headerStyle,
          marginBottom: 10,
        }}
      ></Text>

      <View
        style={{
          height: elementHeight * visibleNum + 9 * visibleNum,
          // backgroundColor: "#FFF",
          justifyContent: "center",
          borderRadius: 5,
          // ...Colors.boxShadow,
        }}
      >
        <ScrollView
          nestedScrollEnabled={true}
          scrollEnabled={true}
          style={{
            height: elementHeight * visibleNum + 5 * visibleNum,
            // flexGrow: 0,
          }}
        >
          {teamMember?.map((item, index) => {
            return (
              <View key={index}>
                {renderItem({ item })}
                {/* {index < teamMember?.length - 1 && hrView()} */}
              </View>
            )
          })}
        </ScrollView>
      </View>
    </View>
  )
}

const styles = StyleSheet.create({})
