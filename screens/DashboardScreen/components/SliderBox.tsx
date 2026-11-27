import React, { useState } from "react"
import {
  View,
  Image,
  ActivityIndicator,
  TouchableHighlight,
  Dimensions,
  StyleSheet,
} from "react-native"

import Carousel, { Pagination } from "react-native-snap-carousel"

// define type props
interface SliderBoxProps {
  images: any
  onCurrentImagePressed?: any
  currentImageEmitter?: any
  firstItem?: number
  sliderBoxHeight?: any
  parentWidth?: number
  dotColor?: string
  inactiveDotColor?: string
  dotStyle?: any
  paginationBoxVerticalPadding?: number
  circleLoop?: boolean
  autoplay?: boolean
  ImageComponent?: any
  LoaderComponent?: any
  paginationBoxStyle?: any
  resizeMethod?: any
  resizeMode?: any
  ImageComponentStyle?: any
  imageLoadingColor?: string
  disableOnPress?: boolean
  underlayColor?: string
  activeOpacity?: number
  loopClonesPerSide?: number
  useScrollView?: boolean
  autoplayDelay?: number
  autoplayInterval?: number
}

const SliderBox = (props: SliderBoxProps) => {
  const {
    images,
    onCurrentImagePressed,
    currentImageEmitter,
    firstItem = 0,
    sliderBoxHeight,
    parentWidth,
    dotColor,
    inactiveDotColor,
    dotStyle,
    paginationBoxVerticalPadding,
    circleLoop,
    autoplay,
    ImageComponent = Image,
    LoaderComponent = ActivityIndicator,
    paginationBoxStyle,
    resizeMethod,
    resizeMode,
    ImageComponentStyle = {},
    imageLoadingColor = "#E91E63",
    disableOnPress,
    underlayColor = "transparent",
    activeOpacity = 0.85,
    loopClonesPerSide,
    useScrollView,
    autoplayDelay,
    autoplayInterval = 3000,
  } = props
  const [currentImage, setCurrentImage] = useState(firstItem)
  const [loading, setLoading] = useState([...Array(images.length).keys()].map((i) => false))
  let _ref = null

  const onCurrentImagePressedHandler = () => {
    if (onCurrentImagePressed) {
      onCurrentImagePressed(currentImage)
    }
  }

  const onSnap = (index) => {
    _ref.snapToItem(index)
    setCurrentImage(index)
    if (currentImageEmitter) {
      currentImageEmitter(index)
    }
  }

  const _renderItem = ({ item, index }) => {
    return (
      <View
        style={{
          position: "relative",
          justifyContent: "center",
        }}
      >
        <TouchableHighlight
          key={index}
          underlayColor={underlayColor}
          disabled={disableOnPress}
          onPress={onCurrentImagePressedHandler}
          activeOpacity={activeOpacity}
        >
          <ImageComponent
            style={[
              {
                width: "100%",
                height: sliderBoxHeight || 200,
                alignSelf: "center",
              },
              ImageComponentStyle,
            ]}
            source={typeof item === "string" ? { uri: item } : item}
            resizeMethod={resizeMethod || "resize"}
            resizeMode={resizeMode || "cover"}
            onLoadEnd={() => {
              let t = loading
              t[index] = true
              setLoading(t)
            }}
            {...props}
          />
        </TouchableHighlight>
        {!loading[index] && (
          <LoaderComponent
            size="large"
            color={imageLoadingColor}
            style={{
              position: "absolute",
              alignSelf: "center",
            }}
          />
        )}
      </View>
    )
  }

  const pagination = (
    <Pagination
      dotsLength={images.length}
      activeDotIndex={currentImage}
      dotStyle={dotStyle || styles.dotStyle}
      dotColor={dotColor || colors.dotColors}
      inactiveDotColor={inactiveDotColor || colors.white}
      inactiveDotScale={0.8}
      carouselRef={_ref}
      inactiveDotOpacity={0.8}
      tappableDots={!!_ref}
      containerStyle={[
        styles.paginationBoxStyle,
        paginationBoxVerticalPadding ? { paddingVertical: paginationBoxVerticalPadding } : {},
        paginationBoxStyle ? paginationBoxStyle : {},
      ]}
      {...props}
    />
  )

  const [{ width, height }, setDimensions] = useState({
    width: 0 + Number.EPSILON,
    height: 0 + Number.EPSILON,
  })
  return (
    <View
      style={{ width: "100%" }}
      onLayout={({
        nativeEvent: {
          layout: { width, height },
        },
      }) => {
        setDimensions({ width, height })
      }}
    >
      <Carousel
        autoplayDelay={autoplayDelay}
        autoplayInterval={autoplayInterval}
        layout={"default"}
        useScrollView={useScrollView}
        data={images}
        ref={(c) => (_ref = c)}
        loop={circleLoop || false}
        enableSnap={true}
        autoplay={autoplay || false}
        vertical={false}
        itemWidth={parentWidth || width}
        sliderWidth={parentWidth || width}
        loopClonesPerSide={loopClonesPerSide || 5}
        renderItem={_renderItem}
        onSnapToItem={(index) => onSnap(index)}
        {...props}
      />
      {images.length > 1 && pagination}
    </View>
  )
}

const colors = {
  dotColors: "#BDBDBD",
  white: "#FFFFFF",
}

const styles = StyleSheet.create({
  paginationBoxStyle: {
    position: "absolute",
    bottom: 0,
    padding: 0,
    alignItems: "center",
    alignSelf: "center",
    justifyContent: "center",
    paddingVertical: 10,
  },
  dotStyle: {
    width: 10,
    height: 10,
    borderRadius: 5,
    marginHorizontal: 0,
    padding: 0,
    margin: 0,
    backgroundColor: "rgba(128, 128, 128, 0.92)",
  },
})

export default SliderBox
