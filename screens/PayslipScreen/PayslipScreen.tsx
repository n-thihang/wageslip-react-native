import { ActivityIndicator, StyleSheet, Text, TextStyle, View, ViewStyle } from "react-native"
import React, { useEffect } from "react"
import { NavigationProp, ParamListBase, RouteProp, useIsFocused } from "@react-navigation/native"
import { observer } from "mobx-react-lite"
import { useStores } from "../../models"
import { SceneRendererProps, NavigationState, TabBar } from "react-native-tab-view"
import { typography } from "../../theme"
import { CustomTabView } from "./components/CustomTabView"
import ButtonDate from "../../components/button/ButtonDate"
import SlaryTab from "./common/SalaryTab"
import BonusTab from "./common/BonusTab"
import PITTab from "./common/PITTab"
import ButtonMonth from "./components/ButtonMonth"
import Colors from "../../constants/Colors"
import { getBonus, getBonusYear, getPIT, getPITYear, getSalary } from "../../services/api"
import { formatDate } from "../../utils/formatDate"
import DropDownPicker from "../../components/react-native-dropdown-picker"
import { $mobx } from "mobx"
import { set } from "date-fns"
import { BonusType, PITType } from "../../types/Payslip.types"

type ParamList = {
  PayslipScreen: {} | undefined
}

interface PropsNavigation {
  navigation: NavigationProp<ParamListBase>
  route: RouteProp<ParamList, "PayslipScreen">
}

interface Props extends PropsNavigation {}

type State = NavigationState<{
  key: string
  title: string
}>

export const PayslipScreen: React.FC<Props> = observer((props: Props) => {
  const {
    authenticationStore: { authToken },
  } = useStores()

  const [index, onIndexChange] = React.useState(0)
  const [routes] = React.useState([
    { key: "Slary", title: "Slary" },
    { key: "Bonus", title: "Bonus" },
    { key: "PIT", title: "PIT" },
  ])

  const [loadingSalaryAPI, setLoadingSalaryAPI] = React.useState(false)
  const [loadingBonusAPI, setLoadingBonusAPI] = React.useState(false)
  const [loadingPITAPI, setLoadingPITAPI] = React.useState(false)
  const [openedBonus, setOpenedBonus] = React.useState(false)
  const [openedPIT, setOpenedPIT] = React.useState(false)
  const [selectedBonus, setSelectedBonus] = React.useState("")
  const [selectedPIT, setSelectedPIT] = React.useState("")
  const [timer, setTimer] = React.useState(new Date())
  const [salary, setSalary] = React.useState(null)
  const [bonuses, setBonuses] = React.useState([])
  const [pits, setPits] = React.useState([])
  const [bonus, setBonus] = React.useState<BonusType>(null)
  const [pit, setPit] = React.useState<PITType>(null)

  const isFocused = useIsFocused()
  useEffect(() => {
    if (!isFocused) return
    setLoadingSalaryAPI(true)
    getSalary({ authToken, body: { YM: formatDate(timer.toISOString(), "yyyyMM") } }).then(
      (res) => {
        setSalary(res)
        setLoadingSalaryAPI(false)
      },
    )
  }, [isFocused, timer])

  useEffect(() => {
    if (!isFocused) return
    getBonusYear({ authToken, body: {} }).then((res) => {
      setBonuses(res)
    })
  }, [isFocused])

  useEffect(() => {
    if (!isFocused || selectedBonus.length === 0) return
    setLoadingBonusAPI(true)
    getBonus({ authToken, body: { year: selectedBonus } }).then((res) => {
      setBonus(res)
      setLoadingBonusAPI(false)
    })
  }, [isFocused, selectedBonus])

  useEffect(() => {
    if (!isFocused) return
    getPITYear({ authToken, body: {} }).then((res) => {
      setPits(res)
    })
  }, [isFocused])

  useEffect(() => {
    if (!isFocused || selectedPIT.length === 0) return
    setLoadingPITAPI(true)
    getPIT({ authToken, body: { year: selectedPIT } }).then((res) => {
      setPit(res)
      setLoadingPITAPI(false)
    })
  }, [isFocused, selectedPIT])

  const loading = () => {
    return (
      <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
        <ActivityIndicator size="small" color="#EE4235" testID="iconIndicator" />
      </View>
    )
  }

  const NoDataComponent = () => {
    return (
      <View style={$containerAlarm} testID="containerAlarm">
        <Text style={$textAlarm} testID="textAlarm">
          No data available
        </Text>
      </View>
    )
  }

  const renderScene = ({ route }) => {
    switch (route.key) {
      case "Slary":
        if (Math.abs(index - routes.indexOf(route)) > 0 || loadingSalaryAPI) {
          return loading()
        }
        return salary ? <SlaryTab data={salary} /> : <NoDataComponent />
      case "Bonus":
        if (Math.abs(index - routes.indexOf(route)) > 0 || loadingBonusAPI) {
          return loading()
        }
        return bonus ? <BonusTab data={bonus} /> : <NoDataComponent />
      case "PIT":
        if (Math.abs(index - routes.indexOf(route)) > 0 || loadingPITAPI) {
          return loading()
        }
        return pit ? <PITTab data={pit} /> : <NoDataComponent />
      default:
        return <></>
    }
  }

  const renderTabBar = (props: SceneRendererProps & { navigationState: State }) => (
    <TabBar
      {...props}
      scrollEnabled={false}
      activeColor={Colors.primary}
      indicatorStyle={styles.indicator}
      style={styles.tabbar}
      contentContainerStyle={styles.tabbarContentContainer}
      labelStyle={styles.label}
      // tabStyle={styles.tabStyle}7oivf
      gap={0}
      android_ripple={{ radius: 0 }}
    />
  )

  const onSelectDate = (month: number, year: number) => {
    let newTimer = new Date(timer)
    newTimer.setMonth(month)
    newTimer.setFullYear(year)
    setTimer(newTimer)
  }

  const ButtonDateComponent = () => (
    <View
      style={{
        marginTop: 20,
        marginBottom: 10,
        flex: 1,
        maxHeight: 65,
        // marginHorizontal: 10,
        zIndex: 100,
      }}
    >
      <View
        style={{
          flex: 1,
          maxHeight: 40,
          backgroundColor: "#FFFFFF",
          marginHorizontal: 10,
          borderRadius: 4,
          marginBottom: 15,
          zIndex: 1000,
        }}
      >
        {index === 0 && <ButtonMonth timer={timer} onSelect={onSelectDate} />}
        {(index === 1 || index === 2) && (
          <DropDownPicker
            open={index === 1 ? openedBonus : openedPIT}
            value={index === 1 ? selectedBonus : selectedPIT}
            schema={{
              label: "Text",
              value: "Value",
            }}
            items={index === 1 ? bonuses : pits}
            placeholder="Year"
            setOpen={index === 1 ? setOpenedBonus : setOpenedPIT}
            setItems={index === 1 ? setBonuses : setPits}
            setValue={index === 1 ? setSelectedBonus : setSelectedPIT}
            // gererate

            style={{
              height: 40,
              minHeight: 40,
              ...{
                borderRadius: 5,
                borderWidth: 0,
                // borderColor: Colors.lightGrey,
                backgroundColor: Colors.white,
              },
            }}
            dropDownContainerStyle={{
              alignSelf: "center",
              borderColor: Colors.lightGrey,
              borderWidth: 0,
              marginTop: 5,
              borderBottomWidth: 1,
              borderBottomColor: "rgba(196, 196, 196, 0.32)",
              borderRadius: 0,
            }}
            placeholderStyle={{
              ...$textSelect,
              textAlign: "center",
            }}
            labelStyle={{
              ...$textSelect,
              textAlign: "center",
            }}
            listItemLabelStyle={{
              ...$textSelect,
              color: "#8A8D93",
            }}
          />
        )}
      </View>
      <Text style={[{ ...subTitle }, { alignSelf: "flex-end" }]}>Ccy: VND</Text>
    </View>
  )

  return (
    <View style={{ flex: 1 }}>
      <View style={{ flex: 1, margin: 0, borderRadius: 5 }}>
        <CustomTabView
          navigationState={{
            index,
            routes,
          }}
          renderScene={renderScene}
          renderTabBar={renderTabBar}
          onIndexChange={onIndexChange}
          animationEnabled={false}
          style={{ borderRadius: 5, backgroundColor: "#f3f4f5" }}
          CustomComponent={<ButtonDateComponent />}
          sceneContainerStyle={{ flex: 1, width: "100%" }}
          // sceneContainerStyle={{ minHeight: 100 }}
          // lazy={true}
          // renderLazyPlaceholder={() => <View><Text>Lazy loading</Text></View>}
          // lazyPreloadDistance={0}
        />
      </View>
    </View>
  )
})

const styles = StyleSheet.create({
  tabbar: {
    backgroundColor: "#FFF",
    shadowColor: "#fff",
    marginHorizontal: 10,
    borderBottomColor: "rgba(233, 232, 235, 0.9)",
    borderBottomWidth: 1,
    marginTop: 10,
    borderTopStartRadius: 5,
    borderTopEndRadius: 5,
  },
  tabbarContentContainer: {
    //paddingHorizontal: 10,
  },
  indicator: {
    backgroundColor: "red",
  },
  label: {
    fontWeight: "500",
    color: "#8A8D93",
    fontFamily: typography.fonts.inter.normal,
    fontSize: 12,
    fontStyle: "normal",
  },
  tabStyle: {
    width: "auto",
  },
})

const $containerAlarm: ViewStyle = { flex: 1, justifyContent: "center", alignItems: "center" }
const $textAlarm: TextStyle = {
  color: "#EE4235",
  fontFamily: typography.fonts.inter.normal,
  fontSize: 16,
  fontStyle: "normal",
  fontWeight: "500",
}

const subTitle: TextStyle = {
  color: Colors.grey,
  fontFamily: typography.fonts.inter.normal,
  fontWeight: "400",
  fontSize: 14,
  lineHeight: 14,
  marginHorizontal: 10,
}

const $textSelect: TextStyle = {
  color: "#564E4A",
  fontSize: 14,
  fontFamily: typography.fonts.inter.normal,
  backgroundColor: "#fff",
}
