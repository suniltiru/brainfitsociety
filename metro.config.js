// Metro config for APK compatibility
const { getDefaultConfig } = require('expo/metro-config');

/** @type {import('expo/metro-config').MetroConfig} */
const config = getDefaultConfig(__dirname);

// Ensure proper bundle loading for APK
config.resolver.platforms = ['native', 'android', 'ios', 'web'];

module.exports = config;