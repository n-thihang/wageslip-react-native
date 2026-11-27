import { types, Instance, SnapshotOut } from "mobx-state-tree"
import { ApplicationType } from "../types"

const ApplicationItem = types
  .model("ApplicationItem")
  .props({
    RequestCode: types.maybe(types.number),
    Title: types.maybe(types.string),
    DateRequest: types.maybe(types.string),
    DatEffect: types.maybe(types.string),
    CurrentState: types.maybe(types.string),
    Value: types.maybe(types.string),
    ValueText: types.maybe(types.string),
    Reason: types.maybeNull(types.string),
    Project: types.maybe(types.string),
    AppType: types.maybeNull(types.string),
    StatusSH: types.maybeNull(types.string),
    Location: types.maybe(types.number),
  })
  .actions((store) => ({
    setApplicationItem(value?: ApplicationType | any) {
      store = value
    },
    removeApplicationItem() {
      store = undefined
    },
  }))

export const ApplicationListStoreModel = types
  .model("ApplicationListStore")
  .props({
    applicationList: types.optional(types.array(ApplicationItem), []),
  })
  .actions((store) => ({
    setApplications(value : any) {
      try {
        store.applicationList = value
      } catch (error) {
        console.log(`41 ApplicationListStore: `,error)
      }
    },
    removeApplications() {
      try {
        store.applicationList = types.array(ApplicationItem).create([])
      } catch (error) {
        console.log(error)
      }
    },
    updateApplications(index, value) {
      try {
        store.applicationList[index] = value
        return store.applicationList
      } catch (error) {
        console.log(error)
      }
    },
  }))

export interface ApplicationStore extends Instance<typeof ApplicationListStoreModel> {}
export interface ApplicationStoreSnapshot extends SnapshotOut<typeof ApplicationListStoreModel> {}
