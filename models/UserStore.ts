import { KeyUserType, UserType } from "../types/User.types"
import { Instance, SnapshotOut, types } from "mobx-state-tree"
import { withSetPropAction } from "./helpers/withSetPropAction"
import { withGetPropAction } from "./helpers/withGetPropAction"

export const UserStoreModel = types
	.model("UserStore")
	.props({
		EmployeeID: types.maybe(types.string),
		Name: types.maybe(types.string),
		Code: types.maybe(types.string),
		DOB: types.maybe(types.string),
		Sex: types.maybe(types.string),
		Identify: types.maybe(types.string),
		Pastport: types.maybe(types.string),
		POB: types.maybe(types.string),
		Nation: types.maybe(types.string),
		TaxCode: types.maybe(types.string),
		Phone1: types.maybe(types.string),
		Address1: types.maybe(types.string),
		Picture: types.maybe(types.string),
		Email: types.maybe(types.string),
		Dept: types.maybe(types.string),
		Position: types.maybe(types.string),
		SectionID: types.maybe(types.string),
		PositionID: types.maybe(types.string),
		Status: types.maybe(types.string),
		UpdateDate: types.maybe(types.string),
		Pass: types.maybe(types.number),
		Location: types.maybe(types.number),
		ShowTimeSheet: types.maybe(types.number),
	})
	.actions(withSetPropAction)
	.actions(withGetPropAction)
	.actions((store) => ({
		setUser(value?: UserType) {
			if (value)
				Object.keys(value).forEach((key: string) => {
					store.setProp(
						key as KeyUserType,
						value[key as KeyUserType]
					);
				});
		},
		getUser(){
			const {
			  EmployeeID,
			  Name,
			  Code,
			  DOB,
			  Sex,
			  Identify,
			  Pastport,
			  POB,
			  Nation,
			  TaxCode,
			  Phone1,
			  Address1,
			  Picture,
			  Email,
			  Dept,
			  Position,
			  SectionID,
			  PositionID,
			  Status,
			  UpdateDate,
			  Pass,
			  Location,
			  ShowTimeSheet
			} = store;
		  
			const userData: UserType = {
			  EmployeeID,
			  Name,
			  Code,
			  DOB,
			  Sex,
			  Identify,
			  Pastport,
			  POB,
			  Nation,
			  TaxCode,
			  Phone1,
			  Address1,
			  Picture,
			  Email,
			  Dept,
			  Position,
			  SectionID,
			  PositionID,
			  Status,
			  UpdateDate,
			  Pass: Pass !== undefined ? Pass.toString() : undefined,
			  Location: Location !== undefined ? Location.toString() : undefined,
			  ShowTimeSheet: ShowTimeSheet !== undefined ? ShowTimeSheet.toString() : undefined,
			};
		  
			return userData;
		},
		removeUser() {
			Object.keys(store).forEach((element: string) => {
				store.setProp(element as KeyUserType, undefined);
			});
		},
		setPicture(imagePath: any) {
			store.setProp('Picture', imagePath);
		},
	}));
export interface UserStore extends Instance<typeof UserStoreModel> {}
export interface UserStoreSnapshot extends SnapshotOut<typeof UserStoreModel> {}
