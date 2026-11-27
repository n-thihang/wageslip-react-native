module.exports = {
    preset: 'jest-expo',
    setupFilesAfterEnv: ['@testing-library/jest-native/extend-expect'],
    transformIgnorePatterns: [
      'node_modules/(?!(jest-)?react-native|@react-native-async-storage/async-storage|expo(nent)?|@expo(nent)?/.*|@expo-google-fonts/.*|expo-font/.*|@unimodules/.*|unimodules|sentry-expo|native-base|@react-native|@react-navigation|@react-navigation/.*|react-navigation.*)',
    ],
    moduleFileExtensions: ['ts', 'tsx', 'js', 'jsx', 'json', 'node'],
    setupFiles: ['./jest.setup.js'],
    testEnvironment: "jsdom",
    testPathIgnorePatterns: [
			'<rootDir>/models/Episode.test.ts',
			'<rootDir>/services/api/apiProblem.test.ts',
			'<rootDir>/utils/storage/storage.test.ts',
			'<rootDir>/components/__tests__/StyledText-test.js'
		]
  };