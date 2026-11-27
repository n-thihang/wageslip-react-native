import { Instance, SnapshotOut, types } from "mobx-state-tree"
import { withSetPropAction } from "./helpers/withSetPropAction"
import { withGetPropAction } from "./helpers/withGetPropAction"

export type KeyReload = "TimeSheet" | "SendApplication" | "Events"

export const ReloadStoreModel = types
  .model("Reload")
  .props({
    TimeSheet: false,
    SendApplication: false,
    Events: false,
    RoomBooking:false,
    AdminAnnouncement:false,
  })
  .actions(withSetPropAction)
  .actions(withGetPropAction)
  .actions((store) => ({
    setReload(key: KeyReload) {
      store[key] = !store[key]
    },
  }))
  export interface ReloadStore extends Instance<typeof ReloadStoreModel> {}
  export interface ReloadStoreSnapshot extends SnapshotOut<typeof ReloadStoreModel> {}