import { AuthLogo } from "./AuthLogo";
import { render } from "@testing-library/react-native";
import React from "react";
import imageLogo from "../../assets/images/logo/logo-login.png";
describe("AuthLogo", () => {
	const txHeader = "Header";
	const txInfo = "Info";

	it("renders correctly with default props", () => {
		const { getByTestId } = render(
			<AuthLogo source={imageLogo} txHeader={txHeader} txInfo={txInfo} />
		);

		expect(getByTestId("container-image")).toBeDefined();
		expect(getByTestId("image")).toBeDefined();
		expect(getByTestId("test-header")).toBeDefined();
		expect(getByTestId("test-info")).toBeDefined();
	});

	it("renders correctly without optional text components", () => {
		const { getByTestId, queryByTestId } = render(
			<AuthLogo
				source={imageLogo}
				txHeader={txHeader}
				txInfo={txInfo}
				showtx={false}
			/>
		);

		expect(getByTestId("container-image")).toBeDefined();
		expect(getByTestId("image")).toBeDefined();
		expect(queryByTestId("test-header")).toBeNull();
		expect(queryByTestId("test-info")).toBeNull();
	});
});
