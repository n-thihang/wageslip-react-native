import React, { useState } from "react"
import { StyleSheet, View, TouchableWithoutFeedback, Platform } from "react-native"
import { Text } from "../../../components"
import { typography } from "../../../theme"
import { timestampToDate } from "../../../utils/formatDate"
import { truncateString } from "../../../utils/utils"
import Colors from "../../../constants/Colors"
export function AnnoucementItem(props: any) {
  const { title, content, publicDate, onPress, titleStyle, contentStyle, containerStyle } = props

  const firstParagraph =
    content?.split("</p>")[0] + "</p>" ? content?.split("</p>")[0] + "</p>" : "<p></p>"
  const firstSpanContent = firstParagraph?.match(/<span[^>]*>([^<]*)<\/span>/)
    ? firstParagraph?.match(/<span[^>]*>([^<]*)<\/span>/)?.[1]
    : firstParagraph?.match(/<p[^>]*>([^<]*)<\/p>/)?.[1]

  return (
    <View
      style={{
        marginBottom: 10,
        paddingVertical: 10,
        borderRadius: 5,
        paddingHorizontal: 10,
        alignSelf: "center",
        backgroundColor: Colors.white,
      }}
    >
      <TouchableWithoutFeedback
        onPress={() => {
          onPress()
        }}
      >
        <View
          style={{
            width: "100%",
            flexDirection: "column",
            alignItems: "stretch",
          }}
        >
          <View style={{}}>
            <Text style={styles.title} numberOfLines={2} ellipsizeMode="tail">
              {title ? title : "Title"}
            </Text>
          </View>
          <View style={styles.pdContent}>
            <Text
              text={firstSpanContent}
              style={{
                fontFamily: typography.fonts.inter.normal,
                fontWeight: "500",
                color: "#8A8D93",
                ...Platform.select({
                  ios: {
                    fontSize: 13,
                    lineHeight: 13,
                  },
                  android: {
                    fontSize: 12,
                    lineHeight: 12,
                  },
                }),
              }}
            />
          </View>

          <Text
            text={timestampToDate(publicDate ? publicDate : 0)}
            style={{
              fontFamily: typography.fonts.inter.normal,
              ...Platform.select({
                ios: {
                  fontSize: 13,
                  lineHeight: 13,
                },
                android: {
                  fontSize: 12,
                  lineHeight: 12,
                },
              }),
              fontWeight: "400",
              color: "#8A8D93",
              letterSpacing: -0.4,
              // alignSelf: "stretch",
              minWidth: "100%",
              maxHeight: 12,

              //textAlign: "right",
              //width: "100%"
            }}
          />

          {/* <View style={{marginTop: 10, ...contentStyle, flexShrink: 1}}>
        <RenderHtml  source={{ html: content }} />
      </View> */}
        </View>
      </TouchableWithoutFeedback>
    </View>
  )
}

const styles = StyleSheet.create({
  pdContent: {
    // paddingVertical: 5,
    marginBottom: 5,
  },
  title: {
    color: Colors.black,
    fontSize: 14,
    lineHeight: 16,
    fontFamily: typography.fonts.inter.medium,
    marginBottom: 10,
  },
})
