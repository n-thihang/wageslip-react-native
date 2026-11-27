module.exports = function (api) {
	api.cache(true);
	return {
		presets: ["babel-preset-expo"],
		plugins: [
			require.resolve("expo-router/babel"),
			[
				"react-native-reanimated/plugin",
			],
			["@babel/plugin-transform-export-namespace-from"],
			['module-resolver', {
				root: ['./'],
				alias: {
					'react-native-webview': 'react-native-webview'
				}
			}]
		],
	};
};
