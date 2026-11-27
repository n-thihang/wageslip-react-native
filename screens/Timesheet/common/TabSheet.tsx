import { Platform, StyleSheet, Text, View, ViewStyle, useWindowDimensions } from "react-native"
import React from "react"
import HeaderTable from "./HeaderTable"
import BodyTable from "./BodyTable"
import { iconRegistry } from "../../../components/icon/Icon"
import { TimeSheetType } from "../../../types/TimeSheet.types"
import { useStores } from "../../../models"

interface Props {
  data?: TimeSheetType
  icon: keyof typeof iconRegistry
  labelIcon: string
  containerBodyStyle?: ViewStyle
  testID?: string
  sex ?: string
  onHandle?:(value:any,type:any)=>void
}
const TabSheet: React.FC<Props> = ({
  data,
  containerBodyStyle,
  testID,
  icon,
  labelIcon,
  sex,
  onHandle,
  ...props
}) => {
  const {
    userStore: { Sex },
  } = useStores()
  if (!data) return;
  const { width } = useWindowDimensions();
  return (
    <View testID={testID} style={[$containerBody,{width: width - 20} ]}>
      <HeaderTable
        testID="HeaderTable"
        icon={icon}
        labelTx={"label.date"}
        label={labelIcon}
        dateNumber={(new Date(data.day).getDate()).toString()}
        dateString={data.downs}
      />
      <BodyTable key={Math.random()} onHandle={()=>{onHandle(data.day,"In time")}} labelTx={"label.inTime"} label="In time" value="00:00" testID="In time" data={data.ETIApp} type='active'/>
      <BodyTable key={Math.random()} onHandle={()=>{onHandle(data.day,"Out time")}} labelTx={"label.outTime"} label="Out time" value="00:00" testID="Out time"  data={data.ETOApp} type='active'/>
      <BodyTable key={Math.random()} labelTx={"label.workingTime"} label="Working time" value="00:00" testID="Working time" data={data.WorkingTime} type='negative'/>
      <BodyTable key={Math.random()} labelTx={"label.late"} label="Late" value="00:00" testID="Late" type='negative' data={data.LateTime}/>
      <BodyTable key={Math.random()} labelTx={"label.early"} label="Early" value="00:00" testID="Early" type='negative' data={data.EarlyTime}/>
      <BodyTable key={Math.random()} onHandle={()=>{onHandle(data.day,"Going out")}} labelTx={"label.goingOut"} label="Going out" value="00:00" testID="Going out"  data={data.GOApp} type='active'/>
      <BodyTable key={Math.random()} onHandle={()=>{onHandle(data.day,"Day Off")}} labelTx={"label.dayOff"} label="Day Off" value="0.0" testID="Day off" data={data.DOApp} type='active'/>
      <BodyTable key={Math.random()} onHandle={()=>{onHandle(data.day,"OT")}} labelTx={"label.overTime"} label="OT" value="00.00" testID="OT" type='active' data={data.OTApp}/>
      {
        sex === "1" &&
        <BodyTable key={Math.random()} onHandle={()=>{onHandle(data.day,"Menstrual Time")}} labelTx={"label.menstrual"} label="Menstrual" value="00:00" testID="Menstrual" type='active' data={data.MLApp}/>
      }
    </View>
  )
}
const $containerBody: ViewStyle = {
  flex:1,
  // marginVertical: 6,
  marginHorizontal:10,
  backgroundColor: "#FFF",
  borderRadius: 5,
  // shadowColor: "#000",
  // shadowOffset: { height: 10, width: 0 },
  // shadowOpacity: 0.07,
  // shadowRadius: 25.5,
  // elevation: 5,
  paddingVertical:2
}
export default React.memo(TabSheet);
