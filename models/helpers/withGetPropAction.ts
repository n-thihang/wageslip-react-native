import { IAnyType, IStateTreeNode, SnapshotIn } from "mobx-state-tree"

export const withGetPropAction = <T extends IStateTreeNode<IAnyType>>(mstInstance: T) => ({
  getProp<K extends keyof SnapshotIn<T>>(field: K) {
    return mstInstance[field as keyof T];
  }
});
