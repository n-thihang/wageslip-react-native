import React, { useMemo, useCallback, memo } from "react"

import { Text, TouchableOpacity } from "react-native"

import { LIST_MODE } from "../constants"

function RenderListItem({
  rtl,
  item,
  label,
  value,
  parent,
  selectable,
  disabled,
  props,
  labelProps,
  custom,
  isSelected,
  IconComponent,
  TickIconComponent,
  UnTickIconComponent,
  listItemContainerStyle,
  listItemLabelStyle,
  listChildContainerStyle,
  listParentContainerStyle,
  listChildLabelStyle,
  listParentLabelStyle,
  customItemContainerStyle,
  customItemLabelStyle,
  selectedItemContainerStyle,
  selectedItemLabelStyle,
  deselectedItemContainerStyle,
  deselectedItemLabelStyle,
  disabledItemContainerStyle,
  disabledItemLabelStyle,
  containerStyle,
  labelStyle,
  categorySelectable,
  onPress,
  setPosition,
  THEME,
  tickSide,
}) {
  /**
   * The tick icon component.
   * @returns {JSX|null}
   */
  const _TickIconComponent = useMemo(
    () => (isSelected ? <TickIconComponent /> : <UnTickIconComponent />),
    [isSelected, TickIconComponent, UnTickIconComponent],
  )

  /**
   * The list category container style.
   * @returns {object}
   */
  const _listParentChildContainerStyle = useMemo(
    () =>
      parent !== null
        ? [THEME.listChildContainer, ...[listChildContainerStyle].flat()]
        : [THEME.listParentContainer, ...[listParentContainerStyle].flat()],
    [THEME, rtl, listChildContainerStyle, listParentContainerStyle, parent],
  )

  /**
   * The selected item container style.
   * @returns {object}
   */
  const _selectedItemContainerStyle = useMemo(
    () => isSelected && selectedItemContainerStyle,
    [isSelected, selectedItemContainerStyle],
  )

  /**
   * The deselected item container style.
   * @returns {object}
   */
  const _deselectedItemContainerStyle = useMemo(
    () => !isSelected && deselectedItemContainerStyle,
    [isSelected, deselectedItemContainerStyle],
  )

  /**
   * The disabled item container style.
   * @returns {object}
   */
  const _disabledItemContainerStyle = useMemo(
    () => disabled && disabledItemContainerStyle,
    [disabled, disabledItemContainerStyle],
  )

  /**
   * The custom container item style.
   * @returns {JSX}
   */
  const _customItemContainerStyle = useMemo(
    () => custom && [THEME.customItemContainer, ...[customItemContainerStyle].flat()],
    [THEME, custom, customItemContainerStyle],
  )

  /**
   * The list item container style.
   * @returns {object}
   */
  const _listItemContainerStyle = useMemo(
    () => [
      ...[listItemContainerStyle].flat(),
      ...[_listParentChildContainerStyle].flat(),
      ...[containerStyle].flat(),
      ...[_selectedItemContainerStyle].flat(),
      ...[_deselectedItemContainerStyle].flat(),
      ...[_customItemContainerStyle].flat(),
      ...[_disabledItemContainerStyle].flat(),
    ],
    [
      listItemContainerStyle,
      _listParentChildContainerStyle,
      _selectedItemContainerStyle,
      _deselectedItemContainerStyle,
      _customItemContainerStyle,
      _disabledItemContainerStyle,
      containerStyle,
    ],
  )

  /**
   * The list category label style.
   * @returns {object}
   */
  const _listParentChildLabelStyle = useMemo(
    () =>
      parent !== null
        ? [THEME.listChildLabel, ...[listChildLabelStyle].flat()]
        : [THEME.listParentLabel, ...[listParentLabelStyle].flat()],
    [THEME, listChildLabelStyle, listParentLabelStyle, parent],
  )

  /**
   * The selected item label style.
   * @returns {object}
   */
  const _selectedItemLabelStyle = useMemo(
    () => isSelected && selectedItemLabelStyle,
    [isSelected, selectedItemLabelStyle],
  )

  /**
   * The deselected item label style.
   * @returns {object}
   */
  const _deselectedItemLabelStyle = useMemo(
    () => !isSelected && deselectedItemLabelStyle,
    [isSelected, deselectedItemLabelStyle],
  )

  /**
   * The disabled item label style.
   * @returns {object}
   */
  const _disabledItemLabelStyle = useMemo(
    () => disabled && disabledItemLabelStyle,
    [disabled, disabledItemLabelStyle],
  )

  /**
   * The custom label item style.
   * @returns {JSX}
   */
  const _customItemLabelStyle = useMemo(
    () => custom && [THEME.customItemLabel, ...[customItemLabelStyle].flat()],
    [THEME, custom, customItemLabelStyle],
  )

  /**
   * The list item label style.
   * @returns {object}
   */
  const _listItemLabelStyle = useMemo(
    () => [
      ...[listItemLabelStyle].flat(),
      ...[_listParentChildLabelStyle].flat(),
      ...[labelStyle].flat(),
      ...[_selectedItemLabelStyle].flat(),
      ...[_deselectedItemLabelStyle].flat(),
      ...[_customItemLabelStyle].flat(),
      ...[_disabledItemLabelStyle].flat(),
    ],
    [
      listItemLabelStyle,
      _listParentChildLabelStyle,
      _selectedItemLabelStyle,
      _deselectedItemLabelStyle,
      _customItemLabelStyle,
      _disabledItemLabelStyle,
      labelStyle,
    ],
  )

  /**
   * onPress.
   */
  const __onPress = useCallback(() => {
    if (parent === null && !categorySelectable && selectable !== true) {
      return
    }

    onPress(item, custom)
  }, [onPress, parent, categorySelectable, custom])

  /**
   * onLayout.
   */
  const onLayout = useCallback(
    ({
      nativeEvent: {
        layout: { y },
      },
    }) => {
      setPosition(value, y)
    },
    [value],
  )

  return (
    <TouchableOpacity
      style={_listItemContainerStyle}
      onPress={__onPress}
      onLayout={onLayout}
      {...props}
      disabled={selectable === false || disabled}
      testID={item.testID}
    >
      {tickSide === "LEFT" && _TickIconComponent}
      {IconComponent}
      <Text style={_listItemLabelStyle} {...labelProps}>
        {label}
      </Text>
      {tickSide === "RIGHT" && _TickIconComponent}
    </TouchableOpacity>
  )
}

const areEqual = (nextProps, prevProps) => {
  if (nextProps.label !== prevProps.label) return false
  if (nextProps.value !== prevProps.value) return false
  if (nextProps.parent !== prevProps.parent) return false
  if (nextProps.selectable !== prevProps.selectable) return false
  if (nextProps.disabled !== prevProps.disabled) return false
  if (nextProps.custom !== prevProps.custom) return false
  if (nextProps.isSelected !== prevProps.isSelected) return false
  if (nextProps.categorySelectable !== prevProps.categorySelectable) return false
  if (nextProps.rtl !== prevProps.rtl) return false
  if (nextProps.theme !== prevProps.theme) return false

  return true
}

export default memo(RenderListItem, areEqual)
