/**
 * @param {object} params
 * @param {import('expo/config').ExpoConfig} params.config
 * @returns {import('expo/config').ExpoConfig}
 */
module.exports = ({ config }) => {
  // This is needed for cannary runtimes to work in development versions of future Expo Go releases.
  // E.g. 55.0.0-canary -> sdkVersion: 55.0.0 won't work in Expo Go until 55.0.0 is released.
  config.sdkVersion = 'UNVERSIONED';

  return config;
};
