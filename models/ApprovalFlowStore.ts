import { types, Instance, SnapshotOut } from "mobx-state-tree"
import { ApprovalFlowApplicationType } from "./../types/ApprovalFlow.type"

const ApprovalFlowItem = types
  .model("ApprovalFlowItem")
  .props({
    Location: types.maybe(types.number),
    RequestCode: types.maybe(types.number),
    Title: types.maybe(types.string),
    DateRequest: types.maybe(types.string),
    DatEffect: types.maybe(types.string),
    CurrentState: types.maybe(types.string),
    Value: types.maybeNull(types.string),
    ValueText: types.maybe(types.string),
    Reason: types.maybeNull(types.string),
    Project: types.maybe(types.string),
    Status: types.maybe(types.string),
    Name: types.maybe(types.string),
    Code: types.maybe(types.string),
    SectionID: types.maybe(types.string),
    CancelReason: types.maybe(types.frozen()),
    AppType: types.maybeNull(types.string),
  })
  .actions((store) => ({
    setApprovalFlow(value?: ApprovalFlowApplicationType | any) {
      store = value
    },
    removeApprovalFlow() {
      store = undefined
    },
  }))

export const ApprovalFlowListStoreModel = types
  .model("ApprovalFlowStore")
  .props({
    approvalFlowList: types.optional(types.array(ApprovalFlowItem), []),
  })
  .actions((store) => ({
    setApprovalFlowList(value) {
      try {
        store.approvalFlowList = value
      } catch (error) {
        console.error(error)
      }
    },
    removeApprovalFlowList() {
      // remove all items from approvalFlowList
      store.approvalFlowList = undefined
    },
    updateApprovalFlowList(index, value) {
      // update item in approvalFlowList
      store.approvalFlowList[index] = value
      return store.approvalFlowList
    }
  }))

export interface ApprovalFlowLStore extends Instance<typeof ApprovalFlowListStoreModel> {}
export interface ApprovalFlowStoreSnapshot extends SnapshotOut<typeof ApprovalFlowListStoreModel> {}
