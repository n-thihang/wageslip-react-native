import {
  Dimensions,
  Platform,
  Pressable,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native"
import React, { useCallback, useEffect, useMemo, useState } from "react"
import {
  getApproverFlowList,
  getApproverList,
  getSectionList,
  updateApproverFlow,
} from "../../services/api"
import { useIsFocused } from "@react-navigation/native"
import { useStores } from "../../models"
import { ApproverFlowType, ApproverType, SectionType } from "../../types/MenuApprovalFlow.types"

import { typography } from "../../theme"
import { MaterialCommunityIcons } from "@expo/vector-icons"
import Colors from "../../constants/Colors"
import DropDownPicker from "../../components/react-native-dropdown-picker/index"
import { arrayStringToString, selectLocationByBranch, truncateString } from "../../utils/utils"
import NotifyModal from "./components/NotifyModal"
import { useHeaderHeight } from "@react-navigation/elements"

type Props = {
  route: any
  navigation: any
}

// const windowWidth = Dimensions.get("window").width
const windowHeight = 800
const screenHeight = Dimensions.get("screen").height

// const selectBoxWidth = windowWidth * 0.944
const selectBoxHeight = windowHeight * 0.0525
// const searchHeight = windowHeight * 0.0375
const searchItemHeigh = windowHeight * 0.03125
const approverItemHeight = windowHeight * 0.04
const saveButtonHeight = windowHeight * 0.0525

const remainField = screenHeight - (66.5 + 20 + 153.1 + 15 + 10)

// const usingScreenHeigh = Dimensions.get("window").height
// const iphoneSEHeight = 667

export const MenuApprovalFlowScreen = (props: Props) => {
  const headerHeight = useHeaderHeight()
  const { Branch } = props.route.params
  const {
    authenticationStore: { authToken },
  } = useStores()

  const [sectionList, setSectionList] = React.useState<SectionType[]>([])
  const [approverList, setApproverList] = React.useState<ApproverType[]>([])
  const [approverFlowList, setApproverFlowList] = React.useState<ApproverFlowType[]>([])
  // const [approverFlowListBySection, setApproverFlowListBySection] = React.useState<
  //   ApproverFlowType[]
  // >([])

  const [selectedDepartment, setSelectedDepartment] = React.useState<string>("")
  const [openedDepartment, setOpenedDepartment] = React.useState<boolean>(false)
  const [departments, setDepartments] = useState([])
  const [openedApprover, setOpenedApprover] = React.useState<boolean>(true)
  const [approvers, setApprovers] = useState([])
  const [selectedValues, setSelectedValues] = useState([])
  const [selectedAll, setSelectedAll] = useState(false)
  const [isModalVisible, setModalVisible] = useState(false)
  const [toggle, setToggle] = useState(false)

  const location = useMemo(() => selectLocationByBranch(Branch), [Branch])

  const isFocused = useIsFocused()
  useEffect(() => {
    if (!isFocused) return
    getSectionList({ authToken: authToken, body: { location } }).then((res) => {
      setSectionList(res)
    })
  }, [isFocused, location, authToken])

  useEffect(() => {
    if (!isFocused) return
    getApproverList({ authToken: authToken, body: { location } }).then((res) => {
      setApproverList(res)
    })
  }, [isFocused, location, authToken])

  useEffect(() => {
    if (!isFocused) return
    getApproverFlowList({ authToken: authToken, body: { location } }).then((res) => {
      setApproverFlowList(res)
    })
  }, [isFocused, location, authToken, toggle])

  const getApproverFlowListBySection = useMemo(() => {
    if (approverFlowList.length === 0) return []
    // sort array by priority ascending
    return approverFlowList
      .filter((approverFlow) => approverFlow.ProcessID === selectedDepartment)
      .sort((a, b) => a.Prioritize - b.Prioritize)
  }, [approverFlowList, selectedDepartment])

  const getValueTypeOfSectionList = useMemo(() => {
    return sectionList.map((section) => {
      return {
        label: section.Name,
        value: section.SectionID,
      }
    })
  }, [sectionList])

  const getValueTypeOfApproverList = useMemo(() => {
    return approverList.map((approver) => {
      return {
        label:
          approver.Branch +
          " | " +
          approver.Code +
          " | " +
          approver.Name +
          " | " +
          approver.Dept +
          " | " +
          approver.Position,
        value: approver.EmployeeID,
      }
    })
  }, [approverList])

  useEffect(() => {
    if (sectionList.length === 0) return
    setDepartments(getValueTypeOfSectionList)
  }, [sectionList])

  useEffect(() => {
    if (approverList.length === 0) return
    setApprovers(getValueTypeOfApproverList)
  }, [approverList])

  const approverSelected = useMemo(() => {
    if (getApproverFlowListBySection.length === 0) return []

    return getApproverFlowListBySection?.map((approverFlow) => approverFlow.EmployeeID)
  }, [getApproverFlowListBySection])

  const approverSortedBySelected = useMemo(() => {
    if (approvers.length === 0) return []
    return approvers.sort((a, b) => {
      if (approverSelected.includes(a.value) && approverSelected.includes(b.value)) {
        return approverSelected.indexOf(a.value) - approverSelected.indexOf(b.value)
      } else if (approverSelected.includes(a.value)) {
        return -1
      } else if (approverSelected.includes(b.value)) {
        return 1
      } else {
        return 0
      }
    })
  }, [approvers, approverSelected])

  useEffect(() => {
    if (selectedDepartment.length === 0) return
    setApprovers(approverSortedBySelected)
    setSelectedValues(approverSelected)
  }, [selectedDepartment])

  const TickComponent = useCallback((style: any) => {
    return (
      <MaterialCommunityIcons
        name="checkbox-marked"
        size={24}
        color={Colors.primary}
        style={style.style}
      />
    )
  }, [])

  const UnTickComponent = useCallback((props: any) => {
    return (
      <MaterialCommunityIcons
        name="checkbox-blank-outline"
        size={24}
        color={Colors.grey}
        style={props.style}
      />
    )
  }, [])

  const _TickIconComponent = useMemo(
    () =>
      selectedAll ? (
        <TickComponent style={styles.tickStyle} />
      ) : (
        <UnTickComponent style={styles.tickStyle} />
      ),
    [selectedAll, TickComponent, UnTickComponent],
  )

  const AllComponent = useCallback(
    (props: any) => {
      return (
        <>
          <TouchableOpacity
            style={{
              ...styles.listItemContainer,
              justifyContent: "flex-start",
              flexDirection: "row",
              alignItems: "center",
              marginLeft: 10,
            }}
            onPress={() => {
              setSelectedAll(!selectedAll)
            }}
          >
            {_TickIconComponent}
            <Text style={{ ...styles.listItemLabelStyle, justifyContent: "center" }}>
              {truncateString("ALL", 3)}
            </Text>
          </TouchableOpacity>
          <View
            style={{
              ...styles.line,
            }}
          />
        </>
      )
    },
    [selectedAll],
  )

  const isCanClear = useMemo(() => {
    return selectedValues.length > 0
  }, [selectedValues])

  const ClearComponent = useCallback(
    (props: any) => {
      return (
        <>
          <TouchableOpacity
            style={{
              ...styles.listItemContainer,
              justifyContent: "center",
              // marginLeft: 10,
            }}
            onPress={() => {
              setSelectedValues([])
            }}
            disabled={!isCanClear}
          >
            <Text
              style={[
                { ...styles.listItemLabelStyle, fontWeight: "700" },
                isCanClear && { color: Colors.primary },
              ]}
            >
              CLEAR
            </Text>
          </TouchableOpacity>
          <View
            style={{
              ...styles.line,
            }}
          />
        </>
      )
    },
    [selectedAll, isCanClear],
  )

  const ClearApproverButtonComponent = (props: any) => {
    return (
      <TouchableOpacity
        style={{
          ...styles.listItemContainer,
          justifyContent: "center",
          marginLeft: 10,
        }}
        onPress={() => {
          props.onPress()
        }}
      >
        <MaterialCommunityIcons
          name="close-circle"
          size={20}
          color={Colors.primary}
          onPress={() => {
            props.onPress()
          }}
        />
      </TouchableOpacity>
    )
  }

  const employeeIDs = useMemo(() => {
    return approverList.map((approver) => approver.EmployeeID)
  }, [approverList])

  useEffect(() => {
    if (selectedAll) {
      setSelectedValues(employeeIDs)
    } else {
      setSelectedValues([])
    }
  }, [selectedAll])

  const onSave = useCallback(() => {
    const body = {
      param: {
        Location: location,
        Approver: arrayStringToString(selectedValues) + ",",
        ProcessID: selectedDepartment,
      },
    }
    updateApproverFlow({ authToken: authToken, body }).then((res) => {
      setModalVisible(res)
      setToggle(!toggle)
    })
  }, [selectedDepartment, selectedValues, location, authToken])

  const isHaveItem = useMemo(() => {
    return selectedValues.length > 0
  }, [selectedValues])

  const isCanSave = useMemo(() => {
    return selectedDepartment.length > 0
  }, [selectedDepartment])

  const isLoaded = sectionList.length > 0 && approverList.length > 0 && approverFlowList.length > 0

  const SaveButtonComponent = useCallback(
    (props: any) => {
      return (
        <TouchableOpacity
          style={{
            width: "94.4444%",
            // position: "absolute",
            // ...Platform.select({
            //   ios: {
            //     bottom: 0 + 30,
            //   },
            //   android: {
            //     bottom: 25 + 30,
            //   },
            // }),
            backgroundColor: isCanSave ? Colors.primary : Colors.lightGrey,
            alignItems: "center",
            alignSelf: "center",
            justifyContent: "center",
            borderRadius: 5,
            height: saveButtonHeight,
            // marginTop: 20
            marginVertical: 5,
          }}
          onPress={() => {
            onSave()
          }}
          disabled={!isCanSave}
        >
          <Text
            style={{
              color: "#FFF",
              textAlign: "center",
              fontFamily: typography.fonts.inter.normal,
              fontSize: 16,
              fontStyle: "normal",
              fontWeight: "700",
              lineHeight: 24,
            }}
          >
            Save
          </Text>
        </TouchableOpacity>
      )
    },
    [isCanSave, onSave],
  )

  return (
    <>
      {isLoaded && (
        <>
          <View style={{ zIndex: 2000, marginTop: 20 }}>
            <Text style={styles.title}>Department</Text>
            <DropDownPicker
              open={openedDepartment}
              value={selectedDepartment}
              items={departments}
              placeholder="Select"
              setItems={setDepartments}
              setOpen={setOpenedDepartment}
              setValue={setSelectedDepartment}
              containerStyle={{ paddingHorizontal: 10 }}
              dropDownContainerStyle={{
                alignSelf: "center",
                marginTop: 5,
                borderWidth: 0,
                borderBottomWidth: 1,
                borderRadius: 0,
                borderColor: "rgba(196, 196, 196, 0.32)",
              }}
              placeholderStyle={{
                ...styles.textSelect,
                marginLeft: 10,
              }}
              style={{
                paddingHorizontal: 0,
                height: selectBoxHeight,
                minHeight: selectBoxHeight,
                // maxHeight: selectBoxHeight,
                paddingRight: 5,
                ...{
                  borderRadius: 5,
                  borderWidth: 0,
                  borderColor: Colors.lightGrey,
                  backgroundColor: Colors.white,
                },
              }}
              labelStyle={{
                ...styles.textSelect,
                marginLeft: 10,
              }}
              listItemLabelStyle={{
                ...styles.textSelect,
                color: "#8A8D93",
              }}
              ArrowDownIconComponent={(style) => (
                <MaterialCommunityIcons
                  name="menu-down"
                  size={20}
                  color="black"
                  style={style.style}
                />
              )}
              ArrowUpIconComponent={(style) => (
                <MaterialCommunityIcons
                  name="menu-up"
                  size={20}
                  color="black"
                  style={style.style}
                />
              )}
              onSelectItem={(item: any) => {
                setToggle(!toggle)
              }}
            />
          </View>

          <View style={{ zIndex: 1000, marginTop: 15 }}>
            <Text style={styles.title}>Approval Flow</Text>
            <DropDownPicker
              open={openedApprover}
              value={selectedValues}
              items={approvers}
              setValue={setSelectedValues}
              setItems={setApprovers}
              setOpen={setOpenedApprover}
              placeholder=""
              containerStyle={{
                paddingHorizontal: 10,
                borderBottomLeftRadius: 5,
                borderBottomRightRadius: 5,
              }}
              dropDownContainerStyle={[
                {
                  alignSelf: "center",
                  borderColor: Colors.lightGrey,
                  borderWidth: 0,
                  borderRadius: 5,
                  borderTopStartRadius: 5,
                  borderTopEndRadius: 5,
                  marginTop: 10,
                  maxHeight: remainField - headerHeight - 20,
                  height: remainField - headerHeight - 20,
                },
                // usingScreenHeigh > iphoneSEHeight ? { maxHeight: remainField } : { maxHeight: remainField },
              ]}
              placeholderStyle={{
                ...styles.textSelect,
                marginLeft: 5,
                alignSelf: "center",
              }}
              style={{
                paddingHorizontal: 5,
                paddingVertical: 0,
                minHeight: selectBoxHeight,
                // height: selectBoxHeight,
                // paddingRight: 5,
                // justifyContent: "center",
                // alignSelf: "center",
                // alignItems: "center",
                // alignContent: "center",
                ...{
                  borderRadius: 5,
                  borderWidth: 0,
                  borderColor: isHaveItem ? Colors.primary : Colors.lightGrey,
                  backgroundColor: Colors.white,
                  borderBottomLeftRadius: 5,
                  borderBottomRightRadius: 5,
                },
              }}
              ArrowDownIconComponent={(style) => (
                <MaterialCommunityIcons
                  name="menu-down"
                  size={20}
                  color="black"
                  style={style.style}
                />
              )}
              ArrowUpIconComponent={(style) => (
                <MaterialCommunityIcons
                  name="menu-up"
                  size={20}
                  color="black"
                  style={style.style}
                />
              )}
              labelStyle={{
                ...styles.textSelect,
                marginLeft: 10,
              }}
              listItemLabelStyle={{
                ...styles.approverItemText,
                marginLeft: 10,
              }}
              listItemContainerStyle={{
                ...styles.listItemContainer,
              }}
              multiple={true}
              // searchable={true}
              // placeholder="Select"
              // searchPlaceholder="Search"
              // searchContainerStyle={{
              //   padding: 0,
              //   borderColor: Colors.lightGrey,
              //   borderWidth: 0,
              //   backgroundColor: Colors.white,
              //   borderBottomWidth: 1,
              //   borderBottomColor: Colors.lightGrey,
              // }}
              // searchTextInputStyle={{
              //   borderRadius: 0,
              //   borderWidth: 0,
              //   borderColor: Colors.lightGrey,
              //   height: searchHeight,
              //   ...{
              //     color: Colors.lightGrey,
              //     fontFamily: typography.fonts.inter.normal,
              //     fontSize: 14,
              //     fontWeight: "400",
              //     lineHeight: 14,
              //   },
              // }}
              // searchTextInputProps={{
              //   placeholderTextColor: Colors.lightGrey,
              // }}
              itemSeparator={true}
              itemSeparatorStyle={{
                ...styles.line,
                marginHorizontal: 10,
              }}
              tickSide="LEFT"
              TickIconComponent={TickComponent}
              UnTickIconComponent={UnTickComponent}
              mode="BADGE"
              showBadgeDot={false}
              showArrowIcon={false}
              disabled={true}
              listBadgeContainerStyle={{
                alignItems: "stretch",
                alignContent: "stretch",
                paddingVertical: 10,
              }}
              listBadgeStyle={{
                flex: 1,
                maxHeight: 4 * searchItemHeigh + 3 * 5 + 20,
              }}
              badgeColors={[Colors.pinkPastel]}
              badgeTextStyle={{
                ...styles.approverSearchItemText,
                width: "91.5%",
              }}
              badgeStyle={{
                ...styles.badgeStyle,
              }}
              badgeTextProps={{
                numberOfLines: 1,
                ellipsizeMode: "tail",
              }}
              badgeSeparatorStyle={{
                height: 5,
              }}
              BadgeButtonComponent={ClearApproverButtonComponent}
              CustomComponent={<ClearComponent />}
              BottomButtonComponent={<SaveButtonComponent />}
            />
          </View>
          {/* <TouchableOpacity
            style={{
              width: "94.4444%",
              position: "absolute",
              ...Platform.select({
                ios: {
                  bottom: 0 + 30,
                },
                android: {
                  bottom: 25 + 30,
                },
              }),
              backgroundColor: isCanSave ? Colors.primary : Colors.lightGrey,
              alignItems: "center",
              alignSelf: "center",
              justifyContent: "center",
              borderRadius: 5,
              height: saveButtonHeight,
            }}
            onPress={() => {
              onSave()
            }}
            disabled={!isCanSave}
          >
            <Text
              style={{
                color: "#FFF",
                textAlign: "center",
                fontFamily: typography.fonts.inter.normal,
                fontSize: 16,
                fontStyle: "normal",
                fontWeight: "700",
                lineHeight: 24,
                
              }}
            >
              Save
            </Text>
          </TouchableOpacity> */}
          <NotifyModal
            message="Approval Flow has been updated"
            isModalVisible={isModalVisible}
            handleModelClose={() => {
              setModalVisible(false)
            }}
          />
        </>
      )}
    </>
  )
}

const styles = StyleSheet.create({
  textSelect: {
    fontFamily: typography.fonts.inter.normal,
    fontWeight: "400",
    fontSize: 14,
    lineHeight: 17,
    color: "#BCBEC0",
  },
  approverItemText: {
    color: Colors.grey,
    fontFamily: typography.fonts.inter.normal,
    fontSize: 14,
    fontWeight: "400",
    lineHeight: 14,
  },
  approverSearchItemText: {
    color: Colors.primary,
    fontFamily: typography.fonts.inter.normal,
    fontSize: 14,
    fontWeight: "400",
    lineHeight: 14,
  },
  badgeStyle: {
    height: 26,
    paddingHorizontal: 5,
    // flex: 1,
    borderRadius: 5,
  },
  tickStyle: {
    alignItems: "center",
    alignContent: "center",
    alignSelf: "center",
  },
  listItemContainer: {
    paddingHorizontal: 0,
    height: approverItemHeight,
    marginVertical: 5,
  },
  listItemLabelStyle: {
    ...{
      color: Colors.grey,
      fontFamily: typography.fonts.inter.normal,
      fontSize: 14,
      fontWeight: "400",
      lineHeight: 14,
    },
    marginLeft: 10,
  },
  line: {
    height: 1,
    backgroundColor: "#F5F5F5",
  },
  title: {
    color: Colors.black,
    fontFamily: typography.fonts.inter.normal,
    fontSize: 14,
    fontWeight: "400",
    lineHeight: 14,
    marginLeft: 10,
    marginBottom: 4,
    textAlignVertical: "center",
  },
})
