import { Instance, SnapshotOut, types } from "mobx-state-tree"
import { AuthenticationStoreModel } from "./AuthenticationStore" // @demo remove-current-line
import { EpisodeStoreModel } from "./EpisodeStore" // @demo remove-current-line
import { UserStoreModel } from "./UserStore"
import { ApprovedListModel } from "./ApprovedListStore"
import { ProjectListModel } from "./ProjectListStore"
import { TimerStoreModel } from "./Timer"
import { ReloadStoreModel } from "./Reload"
import { ApprovalFlowListStoreModel } from './ApprovalFlowStore';
import { ApplicationListStoreModel } from './ApplicationStore';
/**
 * A RootStore model.
 */
export const RootStoreModel = types.model("RootStore").props({
  authenticationStore: types.optional(AuthenticationStoreModel, {}), // @demo remove-current-line
  episodeStore: types.optional(EpisodeStoreModel, {}), // @demo remove-current-line
  userStore: types.optional(UserStoreModel, {}),
  approvedListStore: types.optional(ApprovedListModel, {}),
  projectList: types.optional(ProjectListModel, {}),
  timerStore: types.optional(TimerStoreModel, {timer:new Date()}),
  reloadStore:  types.optional(ReloadStoreModel, {SendApplication:false,TimeSheet:false,Events:false,AdminAnnouncement:false}),
  approvalFlowStore: types.optional(ApprovalFlowListStoreModel, {}),
  applicationStore: types.optional(ApplicationListStoreModel, {}),
})

/**
 * The RootStore instance.
 */
export interface RootStore extends Instance<typeof RootStoreModel> {}
/**
 * The data of a RootStore.
 */
export interface RootStoreSnapshot extends SnapshotOut<typeof RootStoreModel> {}
