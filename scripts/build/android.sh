#!/bin/bash

# ===============================
# Android APK Build Script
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

echo -e "${BLUE}🤖 Android APK Build Script${NC}"
echo -e "${BLUE}=============================${NC}\n"

# Change to project directory
cd "$PROJECT_ROOT"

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
    echo "  -t, --type          Build type (apk|app-bundle) [default: apk]"
    echo "  -p, --profile       Build profile (development|staging|production|production-apk) [default: auto]"
    echo "  -c, --clear-cache   Clear build cache before building"
    echo "  -o, --output        Custom output directory"
    echo "  -h, --help          Show this help message"
    echo ""
    echo "Examples:"
    echo "  $0                                    # Build development APK"
    echo "  $0 -e production -p production-apk   # Build production APK (shareable)"
    echo "  $0 -e staging -c                     # Build staging APK with cache clear"
    echo "  $0 --environment production --type app-bundle --profile production"
}

# Default values
ENVIRONMENT="development"
BUILD_TYPE="apk"
PROFILE="auto"
CLEAR_CACHE=false
OUTPUT_DIR=""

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
    apk|aab|app-bundle)
        ;;
    *)
        echo -e "${RED}❌ Invalid build type: $BUILD_TYPE${NC}"
        echo -e "${YELLOW}Valid options: apk, aab, app-bundle${NC}"
        exit 1
        ;;
esac

# Smart profile selection if set to auto
if [ "$PROFILE" = "auto" ]; then
    if [ "$ENVIRONMENT" = "production" ] && [ "$BUILD_TYPE" = "apk" ]; then
        PROFILE="production-apk"
    else
        PROFILE="$ENVIRONMENT"
    fi
fi

echo -e "${GREEN}📋 Build Configuration${NC}"
echo -e "   Environment: ${YELLOW}$ENVIRONMENT${NC}"
echo -e "   Build Type:  ${YELLOW}$BUILD_TYPE${NC}"
echo -e "   Profile:     ${YELLOW}$PROFILE${NC}"
echo -e "   Clear Cache: ${YELLOW}$CLEAR_CACHE${NC}"
if [ -n "$OUTPUT_DIR" ]; then
    echo -e "   Output Dir:  ${YELLOW}$OUTPUT_DIR${NC}"
fi
echo ""

# Check if EAS CLI is installed
if ! command -v eas &> /dev/null; then
    echo -e "${YELLOW}⚠️  EAS CLI not found. Installing...${NC}"
    npm install -g @expo/eas-cli
fi

# Login check (optional - user can skip)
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
    
    echo -e "${GREEN}✅ Cache cleared${NC}"
fi

# Install dependencies
echo -e "${BLUE}📦 Installing dependencies...${NC}"
if command -v yarn &> /dev/null; then
    yarn install
else
    npm install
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
      "android": {
        "buildType": "apk",
        "gradleCommand": ":app:assembleDebug"
      },
      "ios": {
        "buildConfiguration": "Debug"
      }
    },
    "staging": {
      "android": {
        "buildType": "apk"
      },
      "ios": {
        "buildConfiguration": "Release"
      }
    },
    "production": {
      "android": {
        "buildType": "app-bundle"
      },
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

# Build the app
echo -e "${BLUE}🚀 Starting build...${NC}"
echo -e "${BLUE}Building ${YELLOW}$BUILD_TYPE${NC} for ${YELLOW}$ENVIRONMENT${NC} environment${NC}"
echo ""

BUILD_START_TIME=$(date +%s)

# Construct the EAS build command
EAS_CMD="eas build --platform android --profile $PROFILE"

# For APK builds, use local build when possible to speed up the process
if [ "$BUILD_TYPE" = "apk" ] && [ "$ENVIRONMENT" != "production" ]; then
    echo -e "${YELLOW}💡 Using local build for faster APK generation...${NC}"
    EAS_CMD="$EAS_CMD --local"
fi

# Add output directory if specified
if [ -n "$OUTPUT_DIR" ]; then
    EAS_CMD="$EAS_CMD --output $OUTPUT_DIR"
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
    if [ "$BUILD_TYPE" = "apk" ] && [ -d "dist" ]; then
        APK_FILE=$(find dist -name "*.apk" -type f | head -1)
        if [ -n "$APK_FILE" ]; then
            APK_SIZE=$(du -h "$APK_FILE" | cut -f1)
            echo -e "${GREEN}📱 APK Location: ${YELLOW}$APK_FILE${NC}"
            echo -e "${GREEN}📊 APK Size: ${YELLOW}$APK_SIZE${NC}"
        fi
    fi
    
    echo ""
    echo -e "${BLUE}📋 Next Steps:${NC}"
    if [ "$BUILD_TYPE" = "apk" ]; then
        echo -e "   1. Install APK on your Android device"
        echo -e "   2. Test the application thoroughly"
        echo -e "   3. Share APK with testers if needed"
    else
        echo -e "   1. Upload AAB to Google Play Console"
        echo -e "   2. Create a new release"
        echo -e "   3. Submit for review"
    fi
    
else
    echo ""
    echo -e "${RED}❌ Build failed!${NC}"
    echo ""
    echo -e "${YELLOW}💡 Troubleshooting Tips:${NC}"
    echo -e "   1. Run with --clear-cache flag"
    echo -e "   2. Check your eas.json configuration"
    echo -e "   3. Verify your Android development environment"
    echo -e "   4. Check Expo CLI version: ${BLUE}eas --version${NC}"
    echo -e "   5. Review build logs for specific errors"
    echo ""
    exit 1
fi