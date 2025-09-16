#!/bin/bash

# ===============================
# Clean & Reset Utility Script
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

echo -e "${BLUE}🧹 Clean & Reset Utility${NC}"
echo -e "${BLUE}========================${NC}\n"

# Change to project directory
cd "$PROJECT_ROOT"

# Function to display help
show_help() {
    echo -e "${YELLOW}Usage: $0 [OPTIONS]${NC}"
    echo ""
    echo "Clean Options:"
    echo "  -a, --all           Clean everything (cache, node_modules, builds)"
    echo "  -c, --cache         Clean only cache files"
    echo "  -n, --node-modules  Clean node_modules and lockfiles"
    echo "  -b, --builds        Clean build outputs and derived data"
    echo "  -m, --metro         Clean only Metro cache"
    echo "  -e, --expo          Clean only Expo cache"
    echo ""
    echo "Reset Options:"
    echo "  -r, --reset         Full reset (clean + reinstall dependencies)"
    echo "  -i, --interactive   Interactive mode - choose what to clean"
    echo ""
    echo "Utility Options:"
    echo "  -y, --yes           Skip confirmation prompts"
    echo "  -s, --size          Show cache sizes before cleaning"
    echo "  -h, --help          Show this help message"
    echo ""
    echo "Examples:"
    echo "  $0                  # Interactive mode"
    echo "  $0 -c              # Clean cache only"
    echo "  $0 -a -y           # Clean everything without prompts"
    echo "  $0 --reset         # Full reset with dependency reinstall"
}

# Default values
CLEAN_ALL=false
CLEAN_CACHE=false
CLEAN_NODE_MODULES=false
CLEAN_BUILDS=false
CLEAN_METRO=false
CLEAN_EXPO=false
FULL_RESET=false
INTERACTIVE=false
SKIP_CONFIRM=false
SHOW_SIZE=false

# Parse command line arguments
while [[ $# -gt 0 ]]; do
    case $1 in
        -a|--all)
            CLEAN_ALL=true
            shift
            ;;
        -c|--cache)
            CLEAN_CACHE=true
            shift
            ;;
        -n|--node-modules)
            CLEAN_NODE_MODULES=true
            shift
            ;;
        -b|--builds)
            CLEAN_BUILDS=true
            shift
            ;;
        -m|--metro)
            CLEAN_METRO=true
            shift
            ;;
        -e|--expo)
            CLEAN_EXPO=true
            shift
            ;;
        -r|--reset)
            FULL_RESET=true
            shift
            ;;
        -i|--interactive)
            INTERACTIVE=true
            shift
            ;;
        -y|--yes)
            SKIP_CONFIRM=true
            shift
            ;;
        -s|--size)
            SHOW_SIZE=true
            shift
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

# Function to get directory size
get_size() {
    local path="$1"
    if [ -d "$path" ]; then
        du -sh "$path" 2>/dev/null | cut -f1 || echo "Unknown"
    else
        echo "Not found"
    fi
}

# Function to show current cache sizes
show_cache_sizes() {
    echo -e "${BLUE}📊 Current Cache Sizes:${NC}"
    echo -e "   Node modules:    ${YELLOW}$(get_size "node_modules")${NC}"
    echo -e "   Expo cache:      ${YELLOW}$(get_size ".expo")${NC}"
    echo -e "   Expo user cache: ${YELLOW}$(get_size "$HOME/.expo")${NC}"
    echo -e "   Metro cache:     ${YELLOW}$(get_size ".metro-cache")${NC}"
    echo -e "   Build cache:     ${YELLOW}$(get_size "node_modules/.cache")${NC}"
    if [[ "$OSTYPE" == "darwin"* ]]; then
        echo -e "   Xcode data:      ${YELLOW}$(get_size "$HOME/Library/Developer/Xcode/DerivedData")${NC}"
    fi
    if [ -d "android" ]; then
        echo -e "   Android build:   ${YELLOW}$(get_size "android/build")${NC}"
        echo -e "   Android gradle:  ${YELLOW}$(get_size "android/.gradle")${NC}"
    fi
    if [ -d "ios" ]; then
        echo -e "   iOS build:       ${YELLOW}$(get_size "ios/build")${NC}"
    fi
    echo ""
}

# Interactive mode function
interactive_mode() {
    echo -e "${BLUE}🎯 Interactive Clean Mode${NC}"
    echo ""
    
    if [ "$SHOW_SIZE" = true ]; then
        show_cache_sizes
    fi
    
    echo -e "${YELLOW}What would you like to clean?${NC}"
    echo ""
    echo "1) 🧹 Cache only (Metro, Expo, npm/yarn)"
    echo "2) 📦 Node modules and lock files"
    echo "3) 🏗️  Build outputs and derived data"
    echo "4) 🔥 Everything (cache + node_modules + builds)"
    echo "5) 🔄 Full reset (everything + reinstall)"
    echo "6) 📊 Show cache sizes"
    echo "7) ❌ Exit"
    echo ""
    read -p "Select option (1-7): " choice
    
    case $choice in
        1) CLEAN_CACHE=true ;;
        2) CLEAN_NODE_MODULES=true ;;
        3) CLEAN_BUILDS=true ;;
        4) CLEAN_ALL=true ;;
        5) FULL_RESET=true ;;
        6) show_cache_sizes; interactive_mode ;;
        7) exit 0 ;;
        *)
            echo -e "${RED}❌ Invalid choice${NC}"
            interactive_mode
            ;;
    esac
}

# Set defaults if no specific options
if [ "$CLEAN_ALL" = false ] && [ "$CLEAN_CACHE" = false ] && [ "$CLEAN_NODE_MODULES" = false ] && [ "$CLEAN_BUILDS" = false ] && [ "$CLEAN_METRO" = false ] && [ "$CLEAN_EXPO" = false ] && [ "$FULL_RESET" = false ]; then
    INTERACTIVE=true
fi

# Run interactive mode if requested or no options given
if [ "$INTERACTIVE" = true ]; then
    interactive_mode
fi

# Show sizes if requested
if [ "$SHOW_SIZE" = true ]; then
    show_cache_sizes
fi

# Set all flags if clean all is requested
if [ "$CLEAN_ALL" = true ] || [ "$FULL_RESET" = true ]; then
    CLEAN_CACHE=true
    CLEAN_NODE_MODULES=true
    CLEAN_BUILDS=true
fi

# Build action list
ACTIONS=()
if [ "$CLEAN_EXPO" = true ] || [ "$CLEAN_CACHE" = true ]; then
    ACTIONS+=("Clean Expo cache")
fi
if [ "$CLEAN_METRO" = true ] || [ "$CLEAN_CACHE" = true ]; then
    ACTIONS+=("Clean Metro cache")
fi
if [ "$CLEAN_CACHE" = true ]; then
    ACTIONS+=("Clean npm/yarn cache")
    ACTIONS+=("Clean build cache")
fi
if [ "$CLEAN_NODE_MODULES" = true ]; then
    ACTIONS+=("Remove node_modules")
    ACTIONS+=("Remove lock files")
fi
if [ "$CLEAN_BUILDS" = true ]; then
    ACTIONS+=("Clean build outputs")
    if [[ "$OSTYPE" == "darwin"* ]]; then
        ACTIONS+=("Clean Xcode derived data")
    fi
fi
if [ "$FULL_RESET" = true ]; then
    ACTIONS+=("Reinstall dependencies")
fi

# Show what will be done
if [ ${#ACTIONS[@]} -gt 0 ]; then
    echo -e "${YELLOW}📋 Actions to perform:${NC}"
    for action in "${ACTIONS[@]}"; do
        echo -e "   • $action"
    done
    echo ""
fi

# Confirm before proceeding
if [ "$SKIP_CONFIRM" = false ]; then
    read -p "Continue with these actions? (y/N): " -n 1 -r
    echo
    if [[ ! $REPLY =~ ^[Yy]$ ]]; then
        echo -e "${YELLOW}Cancelled${NC}"
        exit 0
    fi
fi

echo -e "${BLUE}🧹 Starting cleanup...${NC}"

# Clean Expo cache
if [ "$CLEAN_EXPO" = true ] || [ "$CLEAN_CACHE" = true ]; then
    echo -e "${BLUE}Cleaning Expo cache...${NC}"
    rm -rf .expo
    rm -rf $HOME/.expo
    npx expo r -c || true
    echo -e "${GREEN}✅ Expo cache cleaned${NC}"
fi

# Clean Metro cache
if [ "$CLEAN_METRO" = true ] || [ "$CLEAN_CACHE" = true ]; then
    echo -e "${BLUE}Cleaning Metro cache...${NC}"
    rm -rf .metro-cache
    rm -rf $TMPDIR/metro-*
    echo -e "${GREEN}✅ Metro cache cleaned${NC}"
fi

# Clean npm/yarn cache
if [ "$CLEAN_CACHE" = true ]; then
    echo -e "${BLUE}Cleaning package manager cache...${NC}"
    if command -v yarn &> /dev/null; then
        yarn cache clean
    fi
    if command -v npm &> /dev/null; then
        npm cache clean --force
    fi
    echo -e "${GREEN}✅ Package manager cache cleaned${NC}"
fi

# Clean build cache
if [ "$CLEAN_CACHE" = true ]; then
    echo -e "${BLUE}Cleaning build cache...${NC}"
    rm -rf node_modules/.cache
    echo -e "${GREEN}✅ Build cache cleaned${NC}"
fi

# Clean node_modules
if [ "$CLEAN_NODE_MODULES" = true ]; then
    echo -e "${BLUE}Removing node_modules...${NC}"
    rm -rf node_modules
    echo -e "${GREEN}✅ node_modules removed${NC}"
    
    echo -e "${BLUE}Removing lock files...${NC}"
    rm -f package-lock.json yarn.lock
    echo -e "${GREEN}✅ Lock files removed${NC}"
fi

# Clean build outputs
if [ "$CLEAN_BUILDS" = true ]; then
    echo -e "${BLUE}Cleaning build outputs...${NC}"
    
    # Android builds
    if [ -d "android" ]; then
        rm -rf android/build
        rm -rf android/.gradle
        rm -rf android/app/build
        echo -e "${GREEN}✅ Android build outputs cleaned${NC}"
    fi
    
    # iOS builds
    if [ -d "ios" ]; then
        rm -rf ios/build
        rm -rf ios/Pods
        echo -e "${GREEN}✅ iOS build outputs cleaned${NC}"
    fi
    
    # Xcode derived data (macOS only)
    if [[ "$OSTYPE" == "darwin"* ]]; then
        echo -e "${BLUE}Cleaning Xcode derived data...${NC}"
        rm -rf ~/Library/Developer/Xcode/DerivedData
        echo -e "${GREEN}✅ Xcode derived data cleaned${NC}"
    fi
    
    # Web builds
    rm -rf dist
    rm -rf web-build
    echo -e "${GREEN}✅ Web build outputs cleaned${NC}"
fi

# Reinstall dependencies if full reset
if [ "$FULL_RESET" = true ]; then
    echo -e "${BLUE}Reinstalling dependencies...${NC}"
    if command -v yarn &> /dev/null; then
        yarn install
    else
        npm install
    fi
    echo -e "${GREEN}✅ Dependencies reinstalled${NC}"
    
    # Reinstall pods if iOS project exists
    if [ -f "ios/Podfile" ]; then
        echo -e "${BLUE}Reinstalling CocoaPods...${NC}"
        cd ios && pod install && cd ..
        echo -e "${GREEN}✅ CocoaPods reinstalled${NC}"
    fi
fi

echo ""
echo -e "${GREEN}🎉 Cleanup completed successfully!${NC}"

if [ "$FULL_RESET" = true ]; then
    echo -e "${GREEN}💡 Your project has been fully reset and is ready for development${NC}"
elif [ "$CLEAN_NODE_MODULES" = true ]; then
    echo -e "${YELLOW}💡 Remember to run 'npm install' or 'yarn install' before starting development${NC}"
else
    echo -e "${GREEN}💡 Your caches have been cleared. Development should be faster now.${NC}"
fi

echo ""
echo -e "${BLUE}📋 Next steps:${NC}"
if [ "$FULL_RESET" = false ] && [ "$CLEAN_NODE_MODULES" = true ]; then
    echo -e "   1. Run: ${YELLOW}npm install${NC} or ${YELLOW}yarn install${NC}"
    echo -e "   2. Start development: ${YELLOW}./scripts/dev/start.sh${NC}"
else
    echo -e "   1. Start development: ${YELLOW}./scripts/dev/start.sh${NC}"
    echo -e "   2. Test on your device: ${YELLOW}./scripts/dev/device.sh${NC}"
fi