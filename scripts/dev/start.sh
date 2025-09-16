#!/bin/bash

# ===============================
# Comprehensive Development Server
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

echo -e "${CYAN}🚀 BrainFit Society Development Server${NC}"
echo -e "${CYAN}=====================================${NC}\n"

# Change to project directory
cd "$PROJECT_ROOT"

# Function to display help
show_help() {
    echo -e "${YELLOW}Usage: $0 [OPTIONS]${NC}"
    echo ""
    echo -e "${GREEN}Connection Options:${NC}"
    echo "  -m, --mode          Connection mode (lan|tunnel|localhost) [default: interactive]"
    echo "  -p, --port          Port number [default: 8081]"
    echo "  -i, --ip            Specify IP address manually (for LAN mode)"
    echo ""
    echo -e "${GREEN}Development Options:${NC}"
    echo "  -c, --clear-cache   Clear all caches before starting"
    echo "  -w, --web           Also start web development server"
    echo "  -d, --dev-client    Start with development client"
    echo "  -q, --qr-code       Generate QR code for easy scanning"
    echo ""
    echo -e "${GREEN}Utility Options:${NC}"
    echo "  -s, --setup         Run initial project setup"
    echo "  -r, --reset         Reset everything (cache, dependencies, etc.)"
    echo "  -h, --help          Show this help message"
    echo ""
    echo -e "${CYAN}Examples:${NC}"
    echo "  $0                        # Interactive mode - choose connection type"
    echo "  $0 -m lan -c             # LAN mode with cache clear"
    echo "  $0 -m tunnel -w -q       # Tunnel with web server and QR code"
    echo "  $0 --reset --setup       # Full reset and setup"
    echo ""
    echo -e "${PURPLE}Quick Commands:${NC}"
    echo "  ./scripts/dev/lan.sh     # Direct LAN mode"
    echo "  ./scripts/dev/tunnel.sh  # Direct tunnel mode"
    echo "  ./scripts/dev/device.sh  # Quick device setup"
}

# Default values
MODE=""
PORT="8081"
MANUAL_IP=""
CLEAR_CACHE=false
START_WEB=false
DEV_CLIENT=false
GENERATE_QR=false
RUN_SETUP=false
RESET_ALL=false

# Parse command line arguments
while [[ $# -gt 0 ]]; do
    case $1 in
        -m|--mode)
            MODE="$2"
            shift 2
            ;;
        -p|--port)
            PORT="$2"
            shift 2
            ;;
        -i|--ip)
            MANUAL_IP="$2"
            shift 2
            ;;
        -c|--clear-cache)
            CLEAR_CACHE=true
            shift
            ;;
        -w|--web)
            START_WEB=true
            shift
            ;;
        -d|--dev-client)
            DEV_CLIENT=true
            shift
            ;;
        -q|--qr-code)
            GENERATE_QR=true
            shift
            ;;
        -s|--setup)
            RUN_SETUP=true
            shift
            ;;
        -r|--reset)
            RESET_ALL=true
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

# Function to show interactive menu
show_menu() {
    echo -e "${CYAN}🎯 Choose Development Mode:${NC}"
    echo ""
    echo "1) 🏠 LAN Mode (Same WiFi network - Fast)"
    echo "2) 🌐 Tunnel Mode (External devices - Slower)"
    echo "3) 💻 Localhost Mode (Local development only)"
    echo "4) 🔧 Setup & Configuration"
    echo "5) 📱 Quick Device Testing"
    echo "6) ❌ Exit"
    echo ""
    read -p "Select option (1-6): " choice
    
    case $choice in
        1) MODE="lan" ;;
        2) MODE="tunnel" ;;
        3) MODE="localhost" ;;
        4) show_setup_menu ;;
        5) MODE="device" ;;
        6) exit 0 ;;
        *) 
            echo -e "${RED}❌ Invalid choice${NC}"
            show_menu
            ;;
    esac
}

# Function to show setup menu
show_setup_menu() {
    echo -e "\n${CYAN}🔧 Setup & Configuration:${NC}"
    echo ""
    echo "1) 🧹 Clear all caches"
    echo "2) 📦 Reinstall dependencies"
    echo "3) 🔄 Full reset (cache + dependencies)"
    echo "4) ⚙️  Initial project setup"
    echo "5) 🔙 Back to main menu"
    echo ""
    read -p "Select option (1-5): " setup_choice
    
    case $setup_choice in
        1) CLEAR_CACHE=true; MODE="setup" ;;
        2) MODE="reinstall" ;;
        3) RESET_ALL=true; MODE="setup" ;;
        4) RUN_SETUP=true; MODE="setup" ;;
        5) show_menu ;;
        *)
            echo -e "${RED}❌ Invalid choice${NC}"
            show_setup_menu
            ;;
    esac
}

# Setup mode logic
if [ -z "$MODE" ]; then
    show_menu
fi

# Run setup if requested
if [ "$RUN_SETUP" = true ] || [ "$MODE" = "setup" ]; then
    echo -e "${BLUE}⚙️  Running project setup...${NC}"
    
    # Check Node.js version
    if command -v node &> /dev/null; then
        NODE_VERSION=$(node --version)
        echo -e "${GREEN}✅ Node.js: $NODE_VERSION${NC}"
    else
        echo -e "${RED}❌ Node.js not found. Please install Node.js${NC}"
        exit 1
    fi
    
    # Check Expo CLI
    if ! command -v npx &> /dev/null; then
        echo -e "${RED}❌ npx not found. Please install npm${NC}"
        exit 1
    fi
fi

# Reset everything if requested
if [ "$RESET_ALL" = true ]; then
    echo -e "${YELLOW}⚠️  This will delete node_modules and all caches. Continue? (y/N)${NC}"
    read -n 1 -r
    echo
    if [[ $REPLY =~ ^[Yy]$ ]]; then
        echo -e "${BLUE}🗑️  Resetting project...${NC}"
        
        # Remove node_modules
        rm -rf node_modules
        rm -rf package-lock.json yarn.lock
        
        # Clear all caches
        rm -rf .expo
        rm -rf $HOME/.expo
        rm -rf node_modules/.cache
        rm -rf .metro-cache
        
        # Clear npm/yarn cache
        if command -v yarn &> /dev/null; then
            yarn cache clean
        else
            npm cache clean --force
        fi
        
        echo -e "${GREEN}✅ Reset complete${NC}"
    else
        echo -e "${YELLOW}Reset cancelled${NC}"
    fi
fi

# Handle setup/reinstall modes
if [ "$MODE" = "setup" ] || [ "$MODE" = "reinstall" ]; then
    if [ "$MODE" = "reinstall" ] || [ ! -d "node_modules" ]; then
        echo -e "${BLUE}📦 Installing dependencies...${NC}"
        if command -v yarn &> /dev/null; then
            yarn install
        else
            npm install
        fi
    fi
    
    if [ "$CLEAR_CACHE" = true ]; then
        echo -e "${BLUE}🧹 Clearing caches...${NC}"
        npx expo r -c || true
    fi
    
    echo -e "${GREEN}✅ Setup complete! Run the script again to start development.${NC}"
    exit 0
fi

# Quick device mode
if [ "$MODE" = "device" ]; then
    echo -e "${PURPLE}📱 Quick Device Testing Setup${NC}"
    echo ""
    echo -e "${BLUE}Choose the fastest option for your setup:${NC}"
    echo "1) 🏠 Same WiFi (Recommended - Fast)"
    echo "2) 🌐 External/Different Network (Slower)"
    echo ""
    read -p "Select (1-2): " device_choice
    
    case $device_choice in
        1) MODE="lan" ;;
        2) MODE="tunnel" ;;
        *)
            echo -e "${RED}❌ Invalid choice, using LAN mode${NC}"
            MODE="lan"
            ;;
    esac
    
    GENERATE_QR=true
fi

# Build command based on mode
case $MODE in
    "lan")
        SCRIPT_CMD="./scripts/dev/lan.sh"
        ;;
    "tunnel")
        SCRIPT_CMD="./scripts/dev/tunnel.sh"
        ;;
    "localhost")
        SCRIPT_CMD="npx expo start --localhost"
        ;;
    *)
        echo -e "${RED}❌ Unknown mode: $MODE${NC}"
        exit 1
        ;;
esac

# Add flags to the command
if [ "$CLEAR_CACHE" = true ]; then
    SCRIPT_CMD="$SCRIPT_CMD -c"
fi

if [ "$START_WEB" = true ]; then
    SCRIPT_CMD="$SCRIPT_CMD -w"
fi

if [ "$GENERATE_QR" = true ]; then
    SCRIPT_CMD="$SCRIPT_CMD -q"
fi

if [ "$DEV_CLIENT" = true ]; then
    SCRIPT_CMD="$SCRIPT_CMD -d"
fi

if [ "$PORT" != "8081" ]; then
    SCRIPT_CMD="$SCRIPT_CMD --port $PORT"
fi

if [ -n "$MANUAL_IP" ]; then
    SCRIPT_CMD="$SCRIPT_CMD --ip $MANUAL_IP"
fi

# Show final configuration
echo -e "${GREEN}📋 Starting Development Server${NC}"
echo -e "   Mode:        ${YELLOW}$MODE${NC}"
echo -e "   Port:        ${YELLOW}$PORT${NC}"
echo -e "   Clear Cache: ${YELLOW}$CLEAR_CACHE${NC}"
echo -e "   Web Server:  ${YELLOW}$START_WEB${NC}"
echo -e "   QR Code:     ${YELLOW}$GENERATE_QR${NC}"
if [ -n "$MANUAL_IP" ]; then
    echo -e "   Manual IP:   ${YELLOW}$MANUAL_IP${NC}"
fi
echo ""

# Execute the command
if [ "$MODE" = "localhost" ]; then
    echo -e "${BLUE}Executing: ${YELLOW}$SCRIPT_CMD${NC}"
    eval $SCRIPT_CMD
else
    echo -e "${BLUE}Executing: ${YELLOW}$SCRIPT_CMD${NC}"
    eval $SCRIPT_CMD
fi