import { KeyUserType, UserType } from "../types/User.types"
import { Instance, SnapshotOut, types } from "mobx-state-tree"
import { withSetPropAction } from "./helpers/withSetPropAction"
import { withGetPropAction } from "./helpers/withGetPropAction"

export const TimerStoreModel = types
  .model("TimerStore")
  .props({
    timer: types.maybe(types.Date),
  })
  .actions(withSetPropAction)
  .actions(withGetPropAction)
  .actions((store) => ({
    setTime(value?: Date) {
      store.timer = value
    },
  }))
export interface TimerStore extends Instance<typeof TimerStoreModel> {}
export interface TimerStoreSnapshot extends SnapshotOut<typeof TimerStoreModel> {}
