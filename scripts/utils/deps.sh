#!/bin/bash

# ===============================
# Dependency Management Script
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

echo -e "${BLUE}📦 Dependency Management${NC}"
echo -e "${BLUE}=======================${NC}\n"

# Change to project directory
cd "$PROJECT_ROOT"

# Function to display help
show_help() {
    echo -e "${YELLOW}Usage: $0 [OPTIONS] [PACKAGES...]${NC}"
    echo ""
    echo "Actions:"
    echo "  -i, --install       Install dependencies (default)"
    echo "  -u, --update        Update dependencies"
    echo "  -a, --add          Add new packages"
    echo "  -r, --remove       Remove packages"
    echo "  -c, --check        Check for outdated packages"
    echo "  -A, --audit        Run security audit"
    echo ""
    echo "Package Manager:"
    echo "  -y, --yarn         Use Yarn (default if yarn.lock exists)"
    echo "  -n, --npm          Use npm (default if package-lock.json exists)"
    echo ""
    echo "Install Options:"
    echo "  -D, --dev          Install as dev dependency"
    echo "  -E, --exact        Install exact version"
    echo "  -g, --global       Install globally"
    echo ""
    echo "Other Options:"
    echo "  -f, --force        Force operation"
    echo "  -s, --silent       Silent mode"
    echo "  -h, --help         Show this help message"
    echo ""
    echo "Examples:"
    echo "  $0                         # Install dependencies"
    echo "  $0 -u                      # Update all dependencies"
    echo "  $0 -a react-native-vector-icons  # Add package"
    echo "  $0 -r lodash               # Remove package"
    echo "  $0 -c                      # Check outdated packages"
    echo "  $0 -A                      # Run security audit"
}

# Default values
ACTION="install"
PACKAGE_MANAGER=""
IS_DEV=false
EXACT_VERSION=false
GLOBAL_INSTALL=false
FORCE=false
SILENT=false
PACKAGES=()

# Parse command line arguments
while [[ $# -gt 0 ]]; do
    case $1 in
        -i|--install)
            ACTION="install"
            shift
            ;;
        -u|--update)
            ACTION="update"
            shift
            ;;
        -a|--add)
            ACTION="add"
            shift
            ;;
        -r|--remove)
            ACTION="remove"
            shift
            ;;
        -c|--check)
            ACTION="check"
            shift
            ;;
        -A|--audit)
            ACTION="audit"
            shift
            ;;
        -y|--yarn)
            PACKAGE_MANAGER="yarn"
            shift
            ;;
        -n|--npm)
            PACKAGE_MANAGER="npm"
            shift
            ;;
        -D|--dev)
            IS_DEV=true
            shift
            ;;
        -E|--exact)
            EXACT_VERSION=true
            shift
            ;;
        -g|--global)
            GLOBAL_INSTALL=true
            shift
            ;;
        -f|--force)
            FORCE=true
            shift
            ;;
        -s|--silent)
            SILENT=true
            shift
            ;;
        -h|--help)
            show_help
            exit 0
            ;;
        -*)
            echo -e "${RED}❌ Unknown option: $1${NC}"
            show_help
            exit 1
            ;;
        *)
            PACKAGES+=("$1")
            shift
            ;;
    esac
done

# Auto-detect package manager if not specified
if [ -z "$PACKAGE_MANAGER" ]; then
    if [ -f "yarn.lock" ]; then
        PACKAGE_MANAGER="yarn"
    elif [ -f "package-lock.json" ]; then
        PACKAGE_MANAGER="npm"
    else
        # Default to yarn if both are available, otherwise use what's available
        if command -v yarn &> /dev/null; then
            PACKAGE_MANAGER="yarn"
        elif command -v npm &> /dev/null; then
            PACKAGE_MANAGER="npm"
        else
            echo -e "${RED}❌ Neither npm nor yarn is installed${NC}"
            exit 1
        fi
    fi
fi

echo -e "${GREEN}📋 Configuration${NC}"
echo -e "   Package Manager: ${YELLOW}$PACKAGE_MANAGER${NC}"
echo -e "   Action:          ${YELLOW}$ACTION${NC}"
if [ ${#PACKAGES[@]} -gt 0 ]; then
    echo -e "   Packages:        ${YELLOW}${PACKAGES[*]}${NC}"
fi
if [ "$IS_DEV" = true ]; then
    echo -e "   Type:            ${YELLOW}Development${NC}"
fi
echo ""

# Verify package manager is available
if ! command -v $PACKAGE_MANAGER &> /dev/null; then
    echo -e "${RED}❌ $PACKAGE_MANAGER is not installed${NC}"
    echo -e "${YELLOW}Please install $PACKAGE_MANAGER first${NC}"
    exit 1
fi

# Function to run command with proper flags
run_package_command() {
    local cmd="$1"
    local flags=""
    
    # Add common flags based on options
    if [ "$SILENT" = true ]; then
        if [ "$PACKAGE_MANAGER" = "yarn" ]; then
            flags="$flags --silent"
        else
            flags="$flags --silent"
        fi
    fi
    
    if [ "$FORCE" = true ]; then
        if [ "$PACKAGE_MANAGER" = "yarn" ]; then
            flags="$flags --force"
        else
            flags="$flags --force"
        fi
    fi
    
    # Execute command
    echo -e "${BLUE}Executing: ${YELLOW}$PACKAGE_MANAGER $cmd $flags${NC}"
    eval "$PACKAGE_MANAGER $cmd $flags"
}

# Handle different actions
case $ACTION in
    "install")
        echo -e "${BLUE}📦 Installing dependencies...${NC}"
        if [ "$PACKAGE_MANAGER" = "yarn" ]; then
            run_package_command "install"
        else
            run_package_command "install"
        fi
        
        # Install CocoaPods for iOS if needed
        if [ -f "ios/Podfile" ] && [[ "$OSTYPE" == "darwin"* ]]; then
            echo -e "${BLUE}🍎 Installing CocoaPods dependencies...${NC}"
            cd ios && pod install && cd ..
        fi
        ;;
        
    "update")
        echo -e "${BLUE}⬆️  Updating dependencies...${NC}"
        if [ "$PACKAGE_MANAGER" = "yarn" ]; then
            run_package_command "upgrade"
        else
            run_package_command "update"
        fi
        
        # Update CocoaPods if needed
        if [ -f "ios/Podfile" ] && [[ "$OSTYPE" == "darwin"* ]]; then
            echo -e "${BLUE}🍎 Updating CocoaPods dependencies...${NC}"
            cd ios && pod update && cd ..
        fi
        ;;
        
    "add")
        if [ ${#PACKAGES[@]} -eq 0 ]; then
            echo -e "${RED}❌ No packages specified to add${NC}"
            exit 1
        fi
        
        echo -e "${BLUE}➕ Adding packages: ${YELLOW}${PACKAGES[*]}${NC}"
        
        # Build add command
        if [ "$PACKAGE_MANAGER" = "yarn" ]; then
            cmd="add"
            if [ "$IS_DEV" = true ]; then
                cmd="$cmd --dev"
            fi
            if [ "$EXACT_VERSION" = true ]; then
                cmd="$cmd --exact"
            fi
        else
            cmd="install"
            if [ "$IS_DEV" = true ]; then
                cmd="$cmd --save-dev"
            else
                cmd="$cmd --save"
            fi
            if [ "$EXACT_VERSION" = true ]; then
                cmd="$cmd --save-exact"
            fi
            if [ "$GLOBAL_INSTALL" = true ]; then
                cmd="$cmd --global"
            fi
        fi
        
        run_package_command "$cmd ${PACKAGES[*]}"
        ;;
        
    "remove")
        if [ ${#PACKAGES[@]} -eq 0 ]; then
            echo -e "${RED}❌ No packages specified to remove${NC}"
            exit 1
        fi
        
        echo -e "${BLUE}➖ Removing packages: ${YELLOW}${PACKAGES[*]}${NC}"
        
        if [ "$PACKAGE_MANAGER" = "yarn" ]; then
            run_package_command "remove ${PACKAGES[*]}"
        else
            run_package_command "uninstall ${PACKAGES[*]}"
        fi
        ;;
        
    "check")
        echo -e "${BLUE}🔍 Checking for outdated packages...${NC}"
        
        if [ "$PACKAGE_MANAGER" = "yarn" ]; then
            run_package_command "outdated"
        else
            run_package_command "outdated"
        fi
        ;;
        
    "audit")
        echo -e "${BLUE}🔒 Running security audit...${NC}"
        
        if [ "$PACKAGE_MANAGER" = "yarn" ]; then
            if yarn audit --version &> /dev/null; then
                run_package_command "audit"
            else
                echo -e "${YELLOW}⚠️  yarn audit not available, using npm audit${NC}"
                npm audit
            fi
        else
            run_package_command "audit"
        fi
        
        echo ""
        echo -e "${BLUE}💡 To fix vulnerabilities automatically:${NC}"
        if [ "$PACKAGE_MANAGER" = "yarn" ]; then
            echo -e "   Run: ${YELLOW}yarn audit --fix${NC}"
        else
            echo -e "   Run: ${YELLOW}npm audit fix${NC}"
        fi
        ;;
        
    *)
        echo -e "${RED}❌ Unknown action: $ACTION${NC}"
        show_help
        exit 1
        ;;
esac

echo ""
echo -e "${GREEN}✅ Operation completed successfully!${NC}"

# Show helpful next steps
case $ACTION in
    "install"|"update"|"add")
        echo ""
        echo -e "${BLUE}📋 Next steps:${NC}"
        echo -e "   • Start development: ${YELLOW}./scripts/dev/start.sh${NC}"
        echo -e "   • Clean start: ${YELLOW}./scripts/utils/clean.sh -c && ./scripts/dev/start.sh${NC}"
        if [ -f "ios/Podfile" ]; then
            echo -e "   • iOS: CocoaPods dependencies updated"
        fi
        ;;
    "check")
        echo ""
        echo -e "${BLUE}💡 To update outdated packages:${NC}"
        echo -e "   Run: ${YELLOW}$0 --update${NC}"
        ;;
    "audit")
        echo ""
        echo -e "${BLUE}💡 Review the audit results above${NC}"
        echo -e "   Fix vulnerabilities with appropriate tools"
        ;;
esac