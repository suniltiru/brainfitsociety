#!/bin/bash

# Build Standalone APK - Crash-Free Configuration
# This script ensures your APK builds without network dependencies

set -e

echo "🚀 Building Crash-Free Standalone APK..."
echo "================================================="

# Set environment variables for standalone build
export NODE_ENV=production
export EXPO_PUBLIC_API_URL=""  # Disable API URL for standalone builds

# Log configuration
echo "📱 Build Configuration:"
echo "   - Mode: Standalone APK"
echo "   - Environment: Production"
echo "   - Mock Data: Enabled"
echo "   - Network Dependencies: Disabled"
echo "   - AsyncStorage: Disabled"
echo ""

# Ensure crash-free mode is enabled
echo "🔧 Configuring crash-free mode..."

# Create a temporary file to force crash-free mode
cat > src/config/build.config.js << EOF
// Auto-generated build configuration for standalone APK
export const BUILD_CONFIG = {
  FORCE_CRASH_FREE_MODE: true,
  DISABLE_ASYNC_STORAGE: true,
  DISABLE_NETWORKING: true,
  USE_MOCK_DATA: true,
  BUILD_TYPE: 'standalone-apk'
};
EOF

echo "✅ Crash-free mode configured"

# Clear cache to ensure clean build
echo "🧹 Clearing cache..."
npx expo r -c || echo "Cache clear failed, continuing..."

# Build standalone APK
echo "🔨 Building APK..."
case "${1:-production-apk}" in
  "debug")
    echo "Building debug APK..."
    npx eas build --platform android --profile development --local
    ;;
  "staging")
    echo "Building staging APK..."
    npx eas build --platform android --profile staging --local
    ;;
  "production-apk"|*)
    echo "Building production APK..."
    npx eas build --platform android --profile production-apk --local
    ;;
esac

# Cleanup temporary config
rm -f src/config/build.config.js

echo ""
echo "✅ Standalone APK Build Complete!"
echo "================================================="
echo "📦 Your crash-free APK should be ready for sharing"
echo "🔄 The APK includes:"
echo "   ✅ All mock data and services"
echo "   ✅ No network dependencies" 
echo "   ✅ No AsyncStorage crashes"
echo "   ✅ Fully offline functionality"
echo ""
echo "📱 Test the APK on different devices to ensure it works standalone"
echo "🚀 Ready for distribution!"