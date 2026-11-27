import React from "react"
import { View, Text, TouchableOpacity, StyleSheet } from "react-native"
import { MaterialCommunityIcons } from "@expo/vector-icons"
import moment from "moment"
import Colors from "../../../constants/Colors"
import { typography } from "../../../theme"

interface AnnouncementItemProps {
  item: {
    AnnouncementID: string | null
    Content: string | null
    FileCount: number | null
    Files: FileType[] | null
    Level: number | null
    PublicDate: string | null
    Readed: number | null
    Title: string | null
    Total: number | null
    Type: string | null
    isDraft: boolean | null
    Code: string | null
    Creator: string | null
    Email: string | null
    EmailSent: string | null
  }
}

export interface FileType {
  Originalname: string | null
  Filename: string | null
  Size: number | null
  Type: string | null
}

const AnnouncementItem: React.FC<AnnouncementItemProps> = ({ item }) => {
  const convertEpochToHumanReadable = (epochTimestamp: string) => {
    const epochNumber = parseInt(epochTimestamp, 10)
    const formattedDate = moment.unix(epochNumber).format("DD/MM/YYYY HH:mm")
    return formattedDate
  }

  return (
    <View style={{ flex: 1, marginBottom: 10, height: "100%" }} key={item.AnnouncementID}>
      <View style={styles.itemEventContent}>
        <View style={[styles.eventContent]}>
          {item.isDraft ? (
            <Text style={styles.iconDraft}>
              <MaterialCommunityIcons
                name="file-document-edit-outline"
                size={20}
                color={Colors.blue}
                testID="draft-icon"
              />
            </Text>
          ) : null}

          <Text style={styles.title} numberOfLines={2} ellipsizeMode="tail">
            {item.Title}
          </Text>
        </View>
        <View style={[styles.eventContent, styles.eventContentTxt]}>
          <Text style={styles.txtContent}>Creator</Text>
          <Text style={styles.txtContentDes}>{item.Creator}</Text>
        </View>
        <View style={[styles.eventContent, styles.eventContentTxt]}>
          <Text style={styles.txtContent}>Publication date</Text>
          <Text style={styles.txtContentDes}>
            {convertEpochToHumanReadable(item.PublicDate).split(" ")[0]},&nbsp;
            {convertEpochToHumanReadable(item.PublicDate).split(" ")[1]}
          </Text>
        </View>
        {item.Email != "" && item.Email != null && item.EmailSent != "0" && (
          <View style={[styles.eventContent, styles.eventContentTxt]}>
            <Text style={styles.txtContent}>Email</Text>
            <Text style={styles.txtContentDes}>
              {item.Email}
              {item.EmailSent == "1" ? ", Sent" : ""}
            </Text>
          </View>
        )}
      </View>
    </View>
  )
}

const styles = StyleSheet.create({
  itemEventContent: {
    paddingHorizontal: 10,
    paddingVertical: 5,
    backgroundColor: "#fff",
    height: "100%",
    // minHeight: 105
  },
  txtEdit: {
    fontSize: 14,
    color: Colors.blue,
  },
  title: {
    color: Colors.black,
    fontSize: 16,
    fontFamily: typography.fonts.inter.medium,
  },
  txtContent: {
    color: "#333",
    fontSize: 14,
    fontFamily: typography.fonts.inter.medium,
  },
  eventContent: {
    display: "flex",
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 5,
  },
  eventContentTxt: {
    justifyContent: "space-between",
  },
  txtContentDes: {
    fontSize: 14,
    color: Colors.grey,
  },
  txtDate: {
    color: Colors.black,
    fontSize: 14,
    fontFamily: typography.fonts.inter.normal,
    textAlign: "right",
  },
  txtHour: {
    color: Colors.grey,
    fontSize: 12,
    fontFamily: typography.fonts.inter.normal,
    textAlign: "right",
  },
  iconDraft: {
    marginRight: 5,
  },
})

export default AnnouncementItem
