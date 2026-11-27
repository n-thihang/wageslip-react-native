import React from "react"
import { NavigationProp, ParamListBase, RouteProp, useIsFocused } from "@react-navigation/native"
import { ApplicationType } from "../../types"
import EditTimeModal from "./common/EditTimeModal"
import GoingOutModal from "./common/GoingOutModal"
import DayOffModal from "./common/DayOffModal"
import OverTimeModal from "./common/OverTimeModal"
import MenstrualModal from "./common/MenstrualModal"
import { Platform, View } from "react-native"

type ParamList = {
  EditTime: { date: string; data: ApplicationType[]; type: string; code: string } | undefined
}
export interface PropsNaviagtion {
  navigation: NavigationProp<ParamListBase>
  route: RouteProp<ParamList, "EditTime">
}
interface Props extends PropsNaviagtion {
  type?: string
}

const EditTimeScreen: React.FC<Props> = ({ type, ...props }) => {

  const [mode, setMode] = React.useState<string>(
    type
      ? type
      : props?.route?.params && props.route.params?.type
      ? props?.route?.params.type
      : "In time",
  )

  if (props?.route?.params && props.route.params.code) {
    props.navigation.setOptions({
      title: `${mode} - (Replace)`,
    })
  }

  React.useEffect(() => {
    setMode(
      type
        ? type
        : props?.route?.params && props.route.params?.type
        ? props?.route?.params.type
        : "In time",
    )
  }, [mode, props.route])

  const handleCancel = React.useCallback(() => {
    // props.navigation.navigate("TimeSheetScreen")
    props.navigation.goBack()
    // props.navigation.goBack()
  }, [])

  return (
    <View style={{flex:1,borderRadius:5,}}>
      {(mode === "In time" || mode === "Out time") && (
        <EditTimeModal
          code={+props.route.params?.code}
          date={props.route.params?.date}
          onCancel={handleCancel}
          mode={mode}
          {...props}
        />
      )}

      {mode === "Going out" && (
        <GoingOutModal
          code={+props.route.params?.code}
          date={props.route.params?.date}
          onCancel={handleCancel}
          {...props}
        />
      )}

      {mode === "Day Off" && (
        <DayOffModal
          code={+props.route.params?.code}
          date={props.route.params?.date}
          onCancel={handleCancel}
          {...props}
        />
      )}

      {mode === "OT" && (
        <OverTimeModal
          code={+props.route.params?.code}
          date={props.route.params?.date}
          onCancel={handleCancel}
          {...props}
        />
      )}

      {mode === "Menstrual Time" && (
        <MenstrualModal
          code={+props.route.params?.code}
          date={props.route.params?.date}
          onCancel={handleCancel}
          {...props}
        />
      )}
    </View>
  )
}

export default EditTimeScreen
