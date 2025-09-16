#!/bin/bash

# ===============================
# Tunnel Script for External Devices
# BrainFit Society Mobile App
# ===============================

set -e  # Exit on any error

# Colors for output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
PURPLE='\033[0;35m'
NC='\033[0m' # No Color

# Script directory
SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
PROJECT_ROOT="$(cd "$SCRIPT_DIR/../.." && pwd)"

echo -e "${PURPLE}🌐 Tunnel Development Server${NC}"
echo -e "${PURPLE}============================${NC}\n"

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
    echo "  -p, --port          Port number [default: 8081]"
    echo "  -c, --clear-cache   Clear Metro cache before starting"
    echo "  -q, --qr-code       Generate QR code for easy scanning"
    echo "  -w, --web           Also start web development server"
    echo "  -d, --dev-client    Start with development client"
    echo "  -h, --help          Show this help message"
    echo ""
    echo "Examples:"
    echo "  $0                  # Start tunnel with default settings"
    echo "  $0 -c -q           # Start with cache clear and QR code"
    echo "  $0 --port 3000 -w  # Custom port with web server"
}

# Default values
PORT="8081"
CLEAR_CACHE=false
GENERATE_QR=false
START_WEB=false
DEV_CLIENT=false

# Parse command line arguments
while [[ $# -gt 0 ]]; do
    case $1 in
        -p|--port)
            PORT="$2"
            shift 2
            ;;
        -c|--clear-cache)
            CLEAR_CACHE=true
            shift
            ;;
        -q|--qr-code)
            GENERATE_QR=true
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

echo -e "${GREEN}📋 Tunnel Configuration${NC}"
echo -e "   Port:        ${YELLOW}$PORT${NC}"
echo -e "   Clear Cache: ${YELLOW}$CLEAR_CACHE${NC}"
echo -e "   QR Code:     ${YELLOW}$GENERATE_QR${NC}"
echo -e "   Web Server:  ${YELLOW}$START_WEB${NC}"
echo -e "   Dev Client:  ${YELLOW}$DEV_CLIENT${NC}"
echo ""

# Check if Expo CLI is installed
if ! command -v npx &> /dev/null; then
    echo -e "${RED}❌ npm/npx not found. Please install Node.js${NC}"
    exit 1
fi

# Check if qr-code generator is available (optional)
if [ "$GENERATE_QR" = true ] && ! command -v qr &> /dev/null; then
    echo -e "${YELLOW}⚠️  QR code generator not found. Installing...${NC}"
    if command -v npm &> /dev/null; then
        npm install -g qrcode-terminal
    else
        echo -e "${YELLOW}⚠️  Cannot install QR code generator. Continuing without it.${NC}"
        GENERATE_QR=false
    fi
fi

# Clear cache if requested
if [ "$CLEAR_CACHE" = true ]; then
    echo -e "${BLUE}🧹 Clearing cache...${NC}"
    
    # Clear Expo cache
    npx expo r -c || true
    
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

# Install dependencies if needed
if [ ! -d "node_modules" ]; then
    echo -e "${BLUE}📦 Installing dependencies...${NC}"
    if command -v yarn &> /dev/null; then
        yarn install
    else
        npm install
    fi
fi

# Function to cleanup on exit
cleanup() {
    echo -e "\n${YELLOW}🛑 Stopping servers...${NC}"
    # Kill any background processes
    jobs -p | xargs -r kill
    exit 0
}

# Set up trap for cleanup
trap cleanup SIGINT SIGTERM

# Start the tunnel server
echo -e "${BLUE}🚀 Starting tunnel server...${NC}"
echo -e "${BLUE}This will allow external devices to connect to your development server${NC}"
echo ""

# Construct the Expo start command
EXPO_CMD="npx expo start --tunnel --port $PORT"

if [ "$DEV_CLIENT" = true ]; then
    EXPO_CMD="$EXPO_CMD --dev-client"
fi

if [ "$CLEAR_CACHE" = true ]; then
    EXPO_CMD="$EXPO_CMD --clear"
fi

# Start web server in background if requested
if [ "$START_WEB" = true ]; then
    echo -e "${BLUE}🌐 Starting web server...${NC}"
    npx expo start --web --port 3000 > /dev/null 2>&1 &
    WEB_PID=$!
    echo -e "${GREEN}✅ Web server started at http://localhost:3000${NC}"
fi

# Function to show connection info
show_connection_info() {
    echo ""
    echo -e "${GREEN}🌐 Tunnel Connection Information${NC}"
    echo -e "${GREEN}=================================${NC}"
    echo -e "${GREEN}📱 Mobile Development:${NC}"
    echo -e "   • Download Expo Go app from App Store/Google Play"
    echo -e "   • Scan the QR code shown above with Expo Go"
    echo -e "   • Or enter the exp:// URL manually"
    echo ""
    echo -e "${GREEN}🔧 Alternative Connection Methods:${NC}"
    echo -e "   • ${BLUE}LAN:${NC} Use scripts/dev/lan.sh for local network"
    echo -e "   • ${BLUE}USB:${NC} Use adb/Xcode for direct device connection"
    echo ""
    if [ "$START_WEB" = true ]; then
        echo -e "${GREEN}🌐 Web Development:${NC}"
        echo -e "   • Web: ${BLUE}http://localhost:3000${NC}"
        echo ""
    fi
    echo -e "${YELLOW}💡 Tips:${NC}"
    echo -e "   • Make sure both devices are connected to internet"
    echo -e "   • Tunnel may be slower than LAN connection"
    echo -e "   • Use same Expo account on both devices"
    echo -e "   • Press 'r' to reload, 'm' to toggle menu"
    echo ""
    echo -e "${PURPLE}Press Ctrl+C to stop the server${NC}"
    echo ""
}

# Show connection info after a delay
(
    sleep 5
    show_connection_info
) &

# Start the main server
echo -e "${BLUE}Executing: ${YELLOW}$EXPO_CMD${NC}"
echo ""

# Run the expo command
if eval $EXPO_CMD; then
    echo -e "${GREEN}✅ Server stopped successfully${NC}"
else
    echo -e "${RED}❌ Server encountered an error${NC}"
    
    echo ""
    echo -e "${YELLOW}💡 Troubleshooting Tips:${NC}"
    echo -e "   1. Check your internet connection"
    echo -e "   2. Try running with --clear-cache flag"
    echo -e "   3. Verify Expo CLI installation: ${BLUE}npx expo --version${NC}"
    echo -e "   4. Check if port $PORT is available"
    echo -e "   5. Try using LAN mode instead: ${BLUE}./scripts/dev/lan.sh${NC}"
    echo -e "   6. Ensure you're logged into Expo: ${BLUE}npx expo login${NC}"
    echo ""
    
    cleanup
    exit 1
fi