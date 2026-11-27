import { Instance, SnapshotOut, types } from "mobx-state-tree"
import { withSetPropAction } from "./helpers/withSetPropAction"
import { withGetPropAction } from "./helpers/withGetPropAction"
import { ApprovedListType, KeyApprovedListType } from "../types"

const ApprovedList = types
  .model("ApprovedList")
  .props({
    ProcessID: types.maybe(types.string),
    Dept: types.maybe(types.string),
    Section: types.maybe(types.string),
    Name: types.maybe(types.string),
    EmployeeID: types.maybe(types.string),
    Position: types.maybe(types.string),
    Prioritize: types.maybe(types.number),
    Code: types.maybe(types.string),
    Branch: types.maybe(types.string),
  })
  .actions((store) => ({
    setApprovedList(value?: ApprovedListType) {
      store = value
    },
    removeApprovedList() {
      store = undefined
    },
  }))

export const ApprovedListModel = types
  .model("ApprovedListStore")
  .props({
    approvedByList: types.optional(types.array(ApprovedList), []),
  })
  .actions((store) => ({
    setApprovedList(value) {
      store.approvedByList = value
    },
    removeApprovedList() {
      store.approvedByList = undefined
    },
  }))
export interface ApprovedListStore extends Instance<typeof ApprovedListModel> {}
export interface ApprovedListStoreSnapshot extends SnapshotOut<typeof ApprovedListModel> {}
