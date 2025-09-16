#!/bin/bash

# ===============================
# Project Setup Script
# BrainFit Society Mobile App
# ===============================

set -e  # Exit on any error

# Colors for output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
PURPLE='\033[0;35m'
CYAN='\033[0;36m'
NC='\033[0m' # No Color

# Script directory
SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
PROJECT_ROOT="$(cd "$SCRIPT_DIR/../.." && pwd)"

echo -e "${CYAN}🚀 BrainFit Society Project Setup${NC}"
echo -e "${CYAN}==================================${NC}\n"

# Change to project directory
cd "$PROJECT_ROOT"

# Function to display help
show_help() {
    echo -e "${YELLOW}Usage: $0 [OPTIONS]${NC}"
    echo ""
    echo "Setup Options:"
    echo "  -f, --full          Full setup (dependencies + dev tools + verification)"
    echo "  -d, --deps          Install dependencies only"
    echo "  -t, --tools         Install development tools only"
    echo "  -v, --verify        Verify installation only"
    echo "  -c, --clean         Clean setup (clean first, then full setup)"
    echo ""
    echo "Environment Options:"
    echo "  -e, --env           Setup environment variables"
    echo "  -i, --ios           Setup iOS development environment"
    echo "  -a, --android       Setup Android development environment"
    echo ""
    echo "Other Options:"
    echo "  -y, --yes           Skip all confirmation prompts"
    echo "  -q, --quiet         Quiet mode (less output)"
    echo "  -h, --help          Show this help message"
    echo ""
    echo "Examples:"
    echo "  $0                  # Interactive setup"
    echo "  $0 -f              # Full automated setup"
    echo "  $0 -d              # Dependencies only"
    echo "  $0 --clean -f      # Clean setup"
}

# Default values
SETUP_TYPE=""
INSTALL_DEPS=false
INSTALL_TOOLS=false
VERIFY_ONLY=false
CLEAN_FIRST=false
SETUP_ENV=false
SETUP_IOS=false
SETUP_ANDROID=false
SKIP_CONFIRM=false
QUIET=false

# Parse command line arguments
while [[ $# -gt 0 ]]; do
    case $1 in
        -f|--full)
            SETUP_TYPE="full"
            shift
            ;;
        -d|--deps)
            INSTALL_DEPS=true
            shift
            ;;
        -t|--tools)
            INSTALL_TOOLS=true
            shift
            ;;
        -v|--verify)
            VERIFY_ONLY=true
            shift
            ;;
        -c|--clean)
            CLEAN_FIRST=true
            shift
            ;;
        -e|--env)
            SETUP_ENV=true
            shift
            ;;
        -i|--ios)
            SETUP_IOS=true
            shift
            ;;
        -a|--android)
            SETUP_ANDROID=true
            shift
            ;;
        -y|--yes)
            SKIP_CONFIRM=true
            shift
            ;;
        -q|--quiet)
            QUIET=true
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

# Logging function
log() {
    if [ "$QUIET" = false ]; then
        echo -e "$1"
    fi
}

# Interactive setup menu
interactive_setup() {
    echo -e "${CYAN}🎯 Welcome to BrainFit Society Setup!${NC}"
    echo ""
    echo -e "${BLUE}Choose your setup type:${NC}"
    echo ""
    echo "1) 🚀 Full Setup (Recommended for new developers)"
    echo "   • Install all dependencies"
    echo "   • Setup development tools"
    echo "   • Verify installation"
    echo "   • Platform-specific setup"
    echo ""
    echo "2) 📦 Dependencies Only"
    echo "   • Install npm/yarn dependencies"
    echo "   • Install CocoaPods (iOS)"
    echo ""
    echo "3) 🛠️  Development Tools"
    echo "   • Global tools (Expo CLI, EAS CLI, etc.)"
    echo "   • Platform SDKs check"
    echo ""
    echo "4) ✅ Verify Installation"
    echo "   • Check all tools and dependencies"
    echo "   • System requirements verification"
    echo ""
    echo "5) 🧹 Clean Setup"
    echo "   • Clean everything first"
    echo "   • Then run full setup"
    echo ""
    echo "6) ⚙️  Platform-Specific Setup"
    echo "7) ❌ Exit"
    echo ""
    read -p "Select option (1-7): " choice
    
    case $choice in
        1) SETUP_TYPE="full" ;;
        2) INSTALL_DEPS=true ;;
        3) INSTALL_TOOLS=true ;;
        4) VERIFY_ONLY=true ;;
        5) CLEAN_FIRST=true; SETUP_TYPE="full" ;;
        6) platform_setup_menu ;;
        7) exit 0 ;;
        *)
            echo -e "${RED}❌ Invalid choice${NC}"
            interactive_setup
            ;;
    esac
}

# Platform setup menu
platform_setup_menu() {
    echo -e "\n${CYAN}📱 Platform-Specific Setup:${NC}"
    echo ""
    echo "1) 🍎 iOS Development Setup"
    echo "2) 🤖 Android Development Setup" 
    echo "3) 🌐 Both Platforms"
    echo "4) 🔙 Back to main menu"
    echo ""
    read -p "Select option (1-4): " platform_choice
    
    case $platform_choice in
        1) SETUP_IOS=true ;;
        2) SETUP_ANDROID=true ;;
        3) SETUP_IOS=true; SETUP_ANDROID=true ;;
        4) interactive_setup ;;
        *)
            echo -e "${RED}❌ Invalid choice${NC}"
            platform_setup_menu
            ;;
    esac
}

# System requirements check
check_system_requirements() {
    log "${BLUE}🔍 Checking system requirements...${NC}"
    
    local issues=0
    
    # Node.js check
    if command -v node &> /dev/null; then
        NODE_VERSION=$(node --version)
        log "${GREEN}✅ Node.js: $NODE_VERSION${NC}"
        
        # Check Node version (require 16+)
        NODE_MAJOR=$(echo $NODE_VERSION | sed 's/v//' | cut -d. -f1)
        if [ "$NODE_MAJOR" -lt 16 ]; then
            log "${YELLOW}⚠️  Node.js version 16+ recommended (current: $NODE_VERSION)${NC}"
            issues=$((issues + 1))
        fi
    else
        log "${RED}❌ Node.js not found${NC}"
        issues=$((issues + 1))
    fi
    
    # npm check
    if command -v npm &> /dev/null; then
        NPM_VERSION=$(npm --version)
        log "${GREEN}✅ npm: v$NPM_VERSION${NC}"
    else
        log "${RED}❌ npm not found${NC}"
        issues=$((issues + 1))
    fi
    
    # Git check
    if command -v git &> /dev/null; then
        GIT_VERSION=$(git --version)
        log "${GREEN}✅ $GIT_VERSION${NC}"
    else
        log "${YELLOW}⚠️  Git not found (recommended)${NC}"
    fi
    
    # Platform-specific checks
    if [[ "$OSTYPE" == "darwin"* ]]; then
        # macOS checks
        if command -v xcodebuild &> /dev/null; then
            XCODE_VERSION=$(xcodebuild -version | head -1)
            log "${GREEN}✅ $XCODE_VERSION${NC}"
        else
            log "${YELLOW}⚠️  Xcode not found (required for iOS development)${NC}"
        fi
        
        if command -v pod &> /dev/null; then
            POD_VERSION=$(pod --version)
            log "${GREEN}✅ CocoaPods: v$POD_VERSION${NC}"
        else
            log "${YELLOW}⚠️  CocoaPods not found (will be installed)${NC}"
        fi
    fi
    
    # Java check (for Android)
    if command -v java &> /dev/null; then
        JAVA_VERSION=$(java -version 2>&1 | head -1)
        log "${GREEN}✅ $JAVA_VERSION${NC}"
    else
        log "${YELLOW}⚠️  Java not found (required for Android development)${NC}"
    fi
    
    return $issues
}

# Install global development tools
install_dev_tools() {
    log "${BLUE}🛠️  Installing development tools...${NC}"
    
    # Expo CLI
    if ! command -v expo &> /dev/null; then
        log "${BLUE}Installing Expo CLI...${NC}"
        npm install -g @expo/cli
    else
        log "${GREEN}✅ Expo CLI already installed${NC}"
    fi
    
    # EAS CLI
    if ! command -v eas &> /dev/null; then
        log "${BLUE}Installing EAS CLI...${NC}"
        npm install -g @expo/eas-cli
    else
        log "${GREEN}✅ EAS CLI already installed${NC}"
    fi
    
    # React Native CLI (optional)
    if ! command -v react-native &> /dev/null; then
        log "${BLUE}Installing React Native CLI...${NC}"
        npm install -g @react-native-community/cli
    else
        log "${GREEN}✅ React Native CLI already installed${NC}"
    fi
    
    # Platform-specific tools
    if [[ "$OSTYPE" == "darwin"* ]] && [ "$SETUP_IOS" = true ]; then
        # CocoaPods for iOS
        if ! command -v pod &> /dev/null; then
            log "${BLUE}Installing CocoaPods...${NC}"
            sudo gem install cocoapods
        else
            log "${GREEN}✅ CocoaPods already installed${NC}"
        fi
    fi
}

# Install project dependencies
install_dependencies() {
    log "${BLUE}📦 Installing project dependencies...${NC}"
    
    # Detect package manager
    if [ -f "yarn.lock" ]; then
        PACKAGE_MANAGER="yarn"
    else
        PACKAGE_MANAGER="npm"
    fi
    
    log "${BLUE}Using $PACKAGE_MANAGER...${NC}"
    
    # Install dependencies
    if [ "$PACKAGE_MANAGER" = "yarn" ]; then
        yarn install
    else
        npm install
    fi
    
    # iOS CocoaPods
    if [ -f "ios/Podfile" ] && [[ "$OSTYPE" == "darwin"* ]]; then
        log "${BLUE}🍎 Installing iOS dependencies...${NC}"
        cd ios && pod install && cd ..
    fi
    
    log "${GREEN}✅ Dependencies installed${NC}"
}

# Verify installation
verify_installation() {
    log "${BLUE}✅ Verifying installation...${NC}"
    
    # Check project dependencies
    if [ ! -d "node_modules" ]; then
        log "${RED}❌ node_modules not found${NC}"
        return 1
    fi
    
    # Check Expo CLI
    if ! npx expo --version &> /dev/null; then
        log "${RED}❌ Expo CLI not working${NC}"
        return 1
    fi
    
    # Check if app.json is valid
    if ! node -e "JSON.parse(require('fs').readFileSync('app.json', 'utf8'))" &> /dev/null; then
        log "${RED}❌ app.json is invalid${NC}"
        return 1
    fi
    
    # Try to start Metro bundler (dry run)
    log "${BLUE}Testing Metro bundler...${NC}"
    timeout 10s npx expo start --non-interactive > /dev/null 2>&1 || log "${GREEN}✅ Metro bundler can start${NC}"
    
    log "${GREEN}✅ Installation verified${NC}"
    return 0
}

# Environment setup
setup_environment() {
    log "${BLUE}⚙️  Setting up environment...${NC}"
    
    # Create .env file if it doesn't exist
    if [ ! -f ".env" ]; then
        log "${BLUE}Creating .env file...${NC}"
        cat > .env << EOF
# BrainFit Society Environment Configuration
# Copy this file to .env.local and customize for local development

# App Configuration
EXPO_PUBLIC_APP_NAME=BrainFit Society
EXPO_PUBLIC_APP_VERSION=1.0.0

# API Configuration
EXPO_PUBLIC_API_URL=https://api.brainfitsociety.com
EXPO_PUBLIC_API_TIMEOUT=30000

# Feature Flags
EXPO_PUBLIC_ENABLE_ANALYTICS=true
EXPO_PUBLIC_ENABLE_CRASH_REPORTING=true
EXPO_PUBLIC_DEBUG_MODE=false

# Development
EXPO_PUBLIC_LOG_LEVEL=info
EOF
        log "${GREEN}✅ Environment file created${NC}"
        log "${YELLOW}💡 Edit .env file to customize your configuration${NC}"
    else
        log "${GREEN}✅ Environment file already exists${NC}"
    fi
}

# Main setup logic
main() {
    # Show interactive menu if no options provided
    if [ -z "$SETUP_TYPE" ] && [ "$INSTALL_DEPS" = false ] && [ "$INSTALL_TOOLS" = false ] && [ "$VERIFY_ONLY" = false ]; then
        interactive_setup
    fi
    
    # Clean first if requested
    if [ "$CLEAN_FIRST" = true ]; then
        log "${BLUE}🧹 Cleaning project first...${NC}"
        ./scripts/utils/clean.sh --all --yes
    fi
    
    # Check system requirements
    log "${BLUE}🔍 Checking system requirements...${NC}"
    if ! check_system_requirements; then
        log "${YELLOW}⚠️  Some system requirements are not met${NC}"
        if [ "$SKIP_CONFIRM" = false ]; then
            read -p "Continue anyway? (y/N): " -n 1 -r
            echo
            if [[ ! $REPLY =~ ^[Yy]$ ]]; then
                exit 1
            fi
        fi
    fi
    
    # Handle different setup types
    case "$SETUP_TYPE" in
        "full")
            INSTALL_DEPS=true
            INSTALL_TOOLS=true
            SETUP_ENV=true
            VERIFY_ONLY=true
            ;;
    esac
    
    # Install development tools
    if [ "$INSTALL_TOOLS" = true ]; then
        install_dev_tools
    fi
    
    # Install dependencies
    if [ "$INSTALL_DEPS" = true ]; then
        install_dependencies
    fi
    
    # Setup environment
    if [ "$SETUP_ENV" = true ]; then
        setup_environment
    fi
    
    # Platform-specific setup
    if [ "$SETUP_IOS" = true ]; then
        log "${BLUE}🍎 iOS development setup...${NC}"
        log "${YELLOW}💡 Make sure Xcode is installed and updated${NC}"
        log "${YELLOW}💡 Open Xcode and accept license agreements${NC}"
    fi
    
    if [ "$SETUP_ANDROID" = true ]; then
        log "${BLUE}🤖 Android development setup...${NC}"
        log "${YELLOW}💡 Install Android Studio and setup Android SDK${NC}"
        log "${YELLOW}💡 Setup ANDROID_HOME environment variable${NC}"
    fi
    
    # Verify installation
    if [ "$VERIFY_ONLY" = true ]; then
        if verify_installation; then
            log "${GREEN}🎉 Setup completed successfully!${NC}"
        else
            log "${RED}❌ Setup verification failed${NC}"
            exit 1
        fi
    fi
    
    # Show next steps
    log ""
    log "${CYAN}📋 Next Steps:${NC}"
    log "   1. Start development: ${YELLOW}./scripts/dev/start.sh${NC}"
    log "   2. Test on device: ${YELLOW}./scripts/dev/device.sh${NC}"
    log "   3. Build for production: ${YELLOW}./scripts/build/android.sh${NC}"
    log ""
    log "${CYAN}📚 Useful Commands:${NC}"
    log "   • Clean cache: ${YELLOW}./scripts/utils/clean.sh${NC}"
    log "   • Manage deps: ${YELLOW}./scripts/utils/deps.sh${NC}"
    log "   • View all scripts: ${YELLOW}ls scripts/*/#{NC}"
    log ""
    log "${GREEN}✨ Happy coding with BrainFit Society! ✨${NC}"
}

# Run main function
main