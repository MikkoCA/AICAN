module.exports = function(api) {
  api.cache(true);
  return {
    presets: ['babel-preset-expo'],
    // No need for the react-native-dotenv plugin
  };
}; 