export const askAsync = jest.fn(async (permissionType) => {
    return { status: "granted" }; // Mocking the permission status as granted
  });