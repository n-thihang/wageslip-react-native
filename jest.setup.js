jest.mock('@react-native-async-storage/async-storage', () =>
  require('@react-native-async-storage/async-storage/jest/async-storage-mock')
);
jest.mock('expo-asset', () => ({
  ...jest.requireActual('expo-asset'),
  Asset: {
    ...jest.requireActual('expo-asset').Asset,
    loadAsync: jest.fn(() => Promise.resolve()),
  },
}));
global.setImmediate = (callback) => {
  setTimeout(callback, 0);
};