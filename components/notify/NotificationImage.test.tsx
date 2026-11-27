import { render } from "@testing-library/react-native";
import imageLogo from "../../assets/images/logo/logo-login.png";
import { NotificationImage } from "./NotificationImage";
//import "@testing-library/jest-dom/extend-expect";
import React from "react";
import { StyleProp, ViewStyle } from "react-native";
describe("NotificationImage", () => {
	const txMessageHeader = "txMessageHeader";
	const txMesaageBody = "txMesaageBody";
	const styleBody = { color: "red" };
	const styleHeader = { color: "red" };
	it("renders correctly without default props", async () => {
		const { getByTestId, findByTestId } = render(
			<NotificationImage
			source={imageLogo}
				txMessageHeader={txMessageHeader}
				txMesaageBody={txMesaageBody}
			/>
		);
		expect(getByTestId("test-messageHeader")).toBeDefined();
		expect(getByTestId("test-messageBody")).toBeDefined();
		expect(getByTestId("container-image")).toBeDefined();
		expect(getByTestId("image")).toBeDefined();
	});

	it("renders correctly with default props", async () => {
		const { getByTestId, findByTestId } = render(
			<NotificationImage
				styleHeader={styleHeader as StyleProp<ViewStyle>}
				styleBody={styleBody as StyleProp<ViewStyle>}
				source={imageLogo}
				txMessageHeader={txMessageHeader}
				txMesaageBody={txMesaageBody}
			/>
		);
		expect(getByTestId("test-messageHeader")).toBeDefined();
		expect(getByTestId("test-messageBody")).toBeDefined();
		expect(getByTestId("container-image")).toBeDefined();
		expect(getByTestId("image")).toBeDefined();
	});
});
