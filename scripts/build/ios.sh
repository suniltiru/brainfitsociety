#!/bin/bash

# ===============================
# iOS Build Script
# BrainFit Society Mobile App
# ===============================

set -e  # Exit on any error

# Colors for output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
NC='\033[0m' # No Color

# Script directory
SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
PROJECT_ROOT="$(cd "$SCRIPT_DIR/../.." && pwd)"

echo -e "${BLUE}🍎 iOS Build Script${NC}"
echo -e "${BLUE}==================${NC}\n"

# Change to project directory
cd "$PROJECT_ROOT"

# Check if we're on macOS
if [[ "$OSTYPE" != "darwin"* ]]; then
    echo -e "${RED}❌ Error: iOS builds require macOS${NC}"
    echo -e "${YELLOW}💡 You can only build iOS apps on macOS with Xcode installed${NC}"
    exit 1
fi

# Check if we're in an Expo project
if [ ! -f "app.json" ]; then
    echo -e "${RED}❌ Error: app.json not found. Are you in the correct directory?${NC}"
    exit 1
fi

# Function to display help
show_help() {
    echo -e "${YELLOW}Usage: $0 [OPTIONS]${NC}"
    echo ""
    echo "Options:"
    echo "  -e, --environment    Environment (development|staging|production) [default: development]"
    echo "  -t, --type          Build type (simulator|device) [default: device]"
    echo "  -p, --profile       Build profile [default: development]"
    echo "  -c, --clear-cache   Clear build cache before building"
    echo "  -o, --output        Custom output directory"
    echo "  -d, --device-id     Specific device UDID for device builds"
    echo "  -h, --help          Show this help message"
    echo ""
    echo "Examples:"
    echo "  $0                                    # Build for device (development)"
    echo "  $0 -t simulator                      # Build for iOS Simulator"
    echo "  $0 -e production -t device           # Build production for device"
    echo "  $0 --device-id 00008030-123456789ABC # Build for specific device"
}

# Default values
ENVIRONMENT="development"
BUILD_TYPE="device"
PROFILE="development"
CLEAR_CACHE=false
OUTPUT_DIR=""
DEVICE_ID=""

# Parse command line arguments
while [[ $# -gt 0 ]]; do
    case $1 in
        -e|--environment)
            ENVIRONMENT="$2"
            shift 2
            ;;
        -t|--type)
            BUILD_TYPE="$2"
            shift 2
            ;;
        -p|--profile)
            PROFILE="$2"
            shift 2
            ;;
        -c|--clear-cache)
            CLEAR_CACHE=true
            shift
            ;;
        -o|--output)
            OUTPUT_DIR="$2"
            shift 2
            ;;
        -d|--device-id)
            DEVICE_ID="$2"
            shift 2
            ;;
        -h|--help)
            show_help
            exit 0
            ;;
        *)
            echo -e "${RED}❌ Unknown option: $1${NC}"
            show_help
            exit 1
            ;;
    esac
done

# Validate environment
case $ENVIRONMENT in
    development|staging|production)
        ;;
    *)
        echo -e "${RED}❌ Invalid environment: $ENVIRONMENT${NC}"
        echo -e "${YELLOW}Valid options: development, staging, production${NC}"
        exit 1
        ;;
esac

# Validate build type
case $BUILD_TYPE in
    simulator|device)
        ;;
    *)
        echo -e "${RED}❌ Invalid build type: $BUILD_TYPE${NC}"
        echo -e "${YELLOW}Valid options: simulator, device${NC}"
        exit 1
        ;;
esac

echo -e "${GREEN}📋 Build Configuration${NC}"
echo -e "   Environment: ${YELLOW}$ENVIRONMENT${NC}"
echo -e "   Build Type:  ${YELLOW}$BUILD_TYPE${NC}"
echo -e "   Profile:     ${YELLOW}$PROFILE${NC}"
echo -e "   Clear Cache: ${YELLOW}$CLEAR_CACHE${NC}"
if [ -n "$OUTPUT_DIR" ]; then
    echo -e "   Output Dir:  ${YELLOW}$OUTPUT_DIR${NC}"
fi
if [ -n "$DEVICE_ID" ]; then
    echo -e "   Device ID:   ${YELLOW}$DEVICE_ID${NC}"
fi
echo ""

# Check required tools
echo -e "${BLUE}🔧 Checking requirements...${NC}"

# Check Xcode
if ! command -v xcodebuild &> /dev/null; then
    echo -e "${RED}❌ Xcode not found. Please install Xcode from the App Store.${NC}"
    exit 1
fi

XCODE_VERSION=$(xcodebuild -version | head -n 1)
echo -e "${GREEN}✅ $XCODE_VERSION${NC}"

# Check Xcode Command Line Tools
if ! xcode-select -p &> /dev/null; then
    echo -e "${RED}❌ Xcode Command Line Tools not installed.${NC}"
    echo -e "${YELLOW}Run: xcode-select --install${NC}"
    exit 1
fi

echo -e "${GREEN}✅ Xcode Command Line Tools installed${NC}"

# Check if EAS CLI is installed
if ! command -v eas &> /dev/null; then
    echo -e "${YELLOW}⚠️  EAS CLI not found. Installing...${NC}"
    npm install -g @expo/eas-cli
fi

# Check iOS Simulator (if simulator build)
if [ "$BUILD_TYPE" = "simulator" ]; then
    if ! command -v xcrun &> /dev/null || ! xcrun simctl list devices &> /dev/null; then
        echo -e "${RED}❌ iOS Simulator not available${NC}"
        exit 1
    fi
    echo -e "${GREEN}✅ iOS Simulator available${NC}"
fi

# Login check
echo -e "${BLUE}🔐 Checking Expo authentication...${NC}"
if ! eas whoami &> /dev/null; then
    echo -e "${YELLOW}⚠️  Not logged into Expo. You may need to login for some features.${NC}"
    read -p "Do you want to login now? (y/N): " -n 1 -r
    echo
    if [[ $REPLY =~ ^[Yy]$ ]]; then
        eas login
    fi
fi

# Clear cache if requested
if [ "$CLEAR_CACHE" = true ]; then
    echo -e "${BLUE}🧹 Clearing cache...${NC}"
    
    # Clear Expo cache
    expo r -c || npx expo r -c || true
    
    # Clear npm/yarn cache
    if command -v yarn &> /dev/null; then
        yarn cache clean
    else
        npm cache clean --force
    fi
    
    # Clear Metro cache
    rm -rf node_modules/.cache
    rm -rf .expo
    rm -rf $HOME/.expo
    
    # Clear Xcode derived data
    rm -rf ~/Library/Developer/Xcode/DerivedData
    
    echo -e "${GREEN}✅ Cache cleared${NC}"
fi

# Install dependencies
echo -e "${BLUE}📦 Installing dependencies...${NC}"
if command -v yarn &> /dev/null; then
    yarn install
else
    npm install
fi

# Install CocoaPods dependencies if needed
if [ -f "ios/Podfile" ]; then
    echo -e "${BLUE}📦 Installing CocoaPods dependencies...${NC}"
    cd ios && pod install && cd ..
fi

# Check if eas.json exists
if [ ! -f "eas.json" ]; then
    echo -e "${YELLOW}⚠️  eas.json not found. Creating default configuration...${NC}"
    cat > eas.json << EOF
{
  "cli": {
    "version": ">= 3.0.0"
  },
  "build": {
    "development": {
      "developmentClient": true,
      "distribution": "internal",
      "ios": {
        "buildConfiguration": "Debug"
      }
    },
    "staging": {
      "distribution": "internal",
      "ios": {
        "buildConfiguration": "Release"
      }
    },
    "production": {
      "ios": {
        "buildConfiguration": "Release"
      }
    }
  },
  "submit": {
    "production": {}
  }
}
EOF
    echo -e "${GREEN}✅ Created default eas.json${NC}"
fi

# Show connected devices if building for device
if [ "$BUILD_TYPE" = "device" ]; then
    echo -e "${BLUE}📱 Checking connected iOS devices...${NC}"
    
    if command -v idevice_id &> /dev/null; then
        CONNECTED_DEVICES=$(idevice_id -l)
        if [ -n "$CONNECTED_DEVICES" ]; then
            echo -e "${GREEN}📱 Connected iOS devices:${NC}"
            echo "$CONNECTED_DEVICES" | while read -r device; do
                if [ -n "$device" ]; then
                    echo -e "   ${YELLOW}$device${NC}"
                fi
            done
        else
            echo -e "${YELLOW}⚠️  No connected iOS devices found${NC}"
        fi
    else
        echo -e "${YELLOW}⚠️  libimobiledevice not installed. Install with: brew install libimobiledevice${NC}"
    fi
fi

# Build the app
echo -e "${BLUE}🚀 Starting build...${NC}"
echo -e "${BLUE}Building for ${YELLOW}$BUILD_TYPE${NC} in ${YELLOW}$ENVIRONMENT${NC} environment${NC}"
echo ""

BUILD_START_TIME=$(date +%s)

# Construct the EAS build command
EAS_CMD="eas build --platform ios --profile $PROFILE"

if [ "$BUILD_TYPE" = "simulator" ]; then
    EAS_CMD="$EAS_CMD --local"
fi

if [ -n "$OUTPUT_DIR" ]; then
    EAS_CMD="$EAS_CMD --output $OUTPUT_DIR"
fi

if [ -n "$DEVICE_ID" ] && [ "$BUILD_TYPE" = "device" ]; then
    EAS_CMD="$EAS_CMD --device-id $DEVICE_ID"
fi

# Execute the build
echo -e "${BLUE}Executing: ${YELLOW}$EAS_CMD${NC}"
echo ""

if eval $EAS_CMD; then
    BUILD_END_TIME=$(date +%s)
    BUILD_DURATION=$((BUILD_END_TIME - BUILD_START_TIME))
    
    echo ""
    echo -e "${GREEN}🎉 Build completed successfully!${NC}"
    echo -e "${GREEN}⏱️  Build time: $(($BUILD_DURATION / 60))m $(($BUILD_DURATION % 60))s${NC}"
    
    # Try to find and show the output file
    if [ "$BUILD_TYPE" = "simulator" ] && [ -d "dist" ]; then
        IPA_FILE=$(find dist -name "*.app" -o -name "*.ipa" | head -1)
        if [ -n "$IPA_FILE" ]; then
            echo -e "${GREEN}📱 Build Location: ${YELLOW}$IPA_FILE${NC}"
        fi
    fi
    
    echo ""
    echo -e "${BLUE}📋 Next Steps:${NC}"
    if [ "$BUILD_TYPE" = "simulator" ]; then
        echo -e "   1. Install in iOS Simulator"
        echo -e "   2. Test the application thoroughly"
        echo -e "   3. Run: ${BLUE}npx expo run:ios${NC} for direct installation"
    else
        echo -e "   1. Download and install on your iOS device"
        echo -e "   2. Trust the developer certificate in Settings > General > Device Management"
        echo -e "   3. Test the application thoroughly"
        echo -e "   4. Share with TestFlight testers if needed"
    fi
    
else
    echo ""
    echo -e "${RED}❌ Build failed!${NC}"
    echo ""
    echo -e "${YELLOW}💡 Troubleshooting Tips:${NC}"
    echo -e "   1. Run with --clear-cache flag"
    echo -e "   2. Check your eas.json configuration"
    echo -e "   3. Verify your iOS development certificates"
    echo -e "   4. Check Xcode and iOS SDK versions"
    echo -e "   5. Ensure device UDID is registered (for device builds)"
    echo -e "   6. Check Apple Developer account status"
    echo -e "   7. Review build logs for specific errors"
    echo ""
    exit 1
fi