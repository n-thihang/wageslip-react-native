import { AuthenticationStoreModel } from "./AuthenticationStore"

const data = {
  authToken: "Token",
  authEmail: "Email@gmail.com",
}
const authenticationStore = AuthenticationStoreModel.create(data)
describe("AuthenticationStore", () => {
    test("check data", () => {
        expect(authenticationStore.authEmail).toBe(data.authEmail);
        expect(authenticationStore.authToken).toBe(data.authToken);
        expect(authenticationStore.isAuthenticated).toBe(true);
        expect(authenticationStore.validationError).toBe("");
    })
    test("check function", () => {
        authenticationStore.setAuthEmail("ád");
        expect(authenticationStore.authEmail).toBe("ád");
        expect(authenticationStore.validationError).toBe("Must be at least 6 characters");
        authenticationStore.setAuthEmail("");
        expect(authenticationStore.authEmail).toBe("");
        expect(authenticationStore.validationError).toBe("Cannot be blank");
        authenticationStore.setAuthToken(undefined)
        expect(authenticationStore.authToken).toBeUndefined();
        expect(authenticationStore.isAuthenticated).toBe(false);
        authenticationStore.setAuthToken("1111111")
        expect(authenticationStore.authToken).toBe("1111111");
        expect(authenticationStore.isAuthenticated).toBe(true);
        authenticationStore.removeAuthEmail()
        expect(authenticationStore.authEmail).toBe("");
        expect(authenticationStore.validationError).toBe("Cannot be blank");
        authenticationStore.removeAuthToken()
        expect(authenticationStore.authToken).toBeUndefined();
        expect(authenticationStore.isAuthenticated).toBe(false);
        authenticationStore.logout()
        expect(authenticationStore.authEmail).toBe("");
        expect(authenticationStore.validationError).toBe("Cannot be blank");
        expect(authenticationStore.authToken).toBeUndefined();
        expect(authenticationStore.isAuthenticated).toBe(false);
    })
})
