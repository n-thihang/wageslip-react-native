import { Instance, SnapshotOut, types } from "mobx-state-tree"
import { withSetPropAction } from "./helpers/withSetPropAction"
import { withGetPropAction } from "./helpers/withGetPropAction"
import { ProjectListType } from "../types"

const ProjectList = types
  .model("ProjectList")
  .props({
    ProjectID: types.maybe(types.string),
    Name: types.maybe(types.string),
  })
  .actions((store) => ({
    setApprovedList(value?: ProjectListType) {
      store = value
    },
    removeApprovedList() {
      store = undefined
    },
  }))
export const ProjectListModel = types
  .model("ProjetListStore")
  .props({
    projectList: types.optional(types.array(ProjectList), []),
  })
  .actions((store) => ({
    setProjectList(value) {
      store.projectList = value
    },
    removeProjectList() {
      store.projectList = undefined
    },
  }))
export interface ProjectListStore extends Instance<typeof ProjectListModel> {}
export interface ProjectListStoreSnapshot extends SnapshotOut<typeof ProjectListModel> {}
