#!/bin/bash

# ===============================
# LAN Development Server Script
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

echo -e "${BLUE}🏠 LAN Development Server${NC}"
echo -e "${BLUE}=========================${NC}\n"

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
    echo "  -i, --ip            Specify IP address manually"
    echo "  -h, --help          Show this help message"
    echo ""
    echo "Examples:"
    echo "  $0                     # Start LAN with auto-detected IP"
    echo "  $0 -c -q              # Start with cache clear and QR code"
    echo "  $0 --ip 192.168.1.100 # Use specific IP address"
}

# Default values
PORT="8081"
CLEAR_CACHE=false
GENERATE_QR=false
START_WEB=false
DEV_CLIENT=false
MANUAL_IP=""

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
        -i|--ip)
            MANUAL_IP="$2"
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

# Function to detect local IP address
detect_ip() {
    local ip=""
    
    # Try different methods to get IP address
    if [ -n "$MANUAL_IP" ]; then
        ip="$MANUAL_IP"
        echo -e "${BLUE}📍 Using manual IP: ${YELLOW}$ip${NC}"
    elif command -v ip &> /dev/null; then
        # Linux with ip command
        ip=$(ip route get 8.8.8.8 | grep -oP 'src \K[0-9.]+' | head -1)
    elif command -v ifconfig &> /dev/null; then
        # macOS/Linux with ifconfig
        if [[ "$OSTYPE" == "darwin"* ]]; then
            # macOS
            ip=$(ifconfig | grep "inet " | grep -v 127.0.0.1 | head -1 | awk '{print $2}')
        else
            # Linux
            ip=$(ifconfig | grep -Eo 'inet (addr:)?([0-9]*\.){3}[0-9]*' | grep -v 127.0.0.1 | head -1 | awk '{print $2}' | sed 's/addr://')
        fi
    elif command -v hostname &> /dev/null; then
        # Fallback using hostname
        ip=$(hostname -I | awk '{print $1}')
    fi
    
    # Validate IP address
    if [[ $ip =~ ^[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}$ ]]; then
        echo "$ip"
    else
        echo ""
    fi
}

echo -e "${GREEN}📋 LAN Configuration${NC}"
echo -e "   Port:        ${YELLOW}$PORT${NC}"
echo -e "   Clear Cache: ${YELLOW}$CLEAR_CACHE${NC}"
echo -e "   QR Code:     ${YELLOW}$GENERATE_QR${NC}"
echo -e "   Web Server:  ${YELLOW}$START_WEB${NC}"
echo -e "   Dev Client:  ${YELLOW}$DEV_CLIENT${NC}"
echo ""

# Detect IP address
echo -e "${BLUE}🔍 Detecting network configuration...${NC}"
LOCAL_IP=$(detect_ip)

if [ -n "$LOCAL_IP" ]; then
    echo -e "${GREEN}✅ Local IP detected: ${YELLOW}$LOCAL_IP${NC}"
else
    echo -e "${YELLOW}⚠️  Could not detect IP address automatically${NC}"
    echo -e "${YELLOW}You may need to specify it manually with --ip flag${NC}"
    LOCAL_IP="localhost"
fi

# Check if port is available
if command -v lsof &> /dev/null; then
    if lsof -i :$PORT &> /dev/null; then
        echo -e "${YELLOW}⚠️  Port $PORT is already in use${NC}"
        echo -e "${YELLOW}The server will try to use an alternative port${NC}"
    fi
fi

# Show available network interfaces
echo -e "${BLUE}🌐 Available network interfaces:${NC}"
if command -v ip &> /dev/null; then
    ip addr show | grep -E '^[0-9]+:' | awk -F': ' '{print "   • " $2}'
elif command -v ifconfig &> /dev/null; then
    ifconfig | grep -E '^[a-zA-Z]' | awk '{print "   • " $1}'
fi

# Clear cache if requested
if [ "$CLEAR_CACHE" = true ]; then
    echo -e "\n${BLUE}🧹 Clearing cache...${NC}"
    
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

# Start the LAN server
echo -e "\n${BLUE}🚀 Starting LAN development server...${NC}"
echo -e "${BLUE}Devices on the same network can connect using the QR code${NC}"
echo ""

# Construct the Expo start command
EXPO_CMD="npx expo start --lan --port $PORT"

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
    echo -e "${GREEN}✅ Web server started at http://$LOCAL_IP:3000${NC}"
fi

# Function to show connection info
show_connection_info() {
    echo ""
    echo -e "${GREEN}🏠 LAN Connection Information${NC}"
    echo -e "${GREEN}=============================${NC}"
    echo -e "${GREEN}📱 Mobile Development:${NC}"
    echo -e "   • Connect your device to the same WiFi network"
    echo -e "   • Download Expo Go app from App Store/Google Play"
    echo -e "   • Scan the QR code shown above with Expo Go"
    echo -e "   • Or enter the exp:// URL manually"
    echo ""
    echo -e "${GREEN}🌐 Network Information:${NC}"
    echo -e "   • Local IP: ${YELLOW}$LOCAL_IP${NC}"
    echo -e "   • Port: ${YELLOW}$PORT${NC}"
    echo -e "   • Metro: ${BLUE}http://$LOCAL_IP:$PORT${NC}"
    if [ "$START_WEB" = true ]; then
        echo -e "   • Web: ${BLUE}http://$LOCAL_IP:3000${NC}"
    fi
    echo ""
    echo -e "${GREEN}🔧 Alternative Connection Methods:${NC}"
    echo -e "   • ${BLUE}Tunnel:${NC} Use scripts/dev/tunnel.sh for external access"
    echo -e "   • ${BLUE}USB:${NC} Use adb/Xcode for direct device connection"
    echo ""
    echo -e "${YELLOW}💡 Tips:${NC}"
    echo -e "   • Ensure both devices are on the same WiFi network"
    echo -e "   • LAN connection is faster than tunnel"
    echo -e "   • Check firewall settings if connection fails"
    echo -e "   • Press 'r' to reload, 'm' to toggle menu"
    echo ""
    echo -e "${PURPLE}Press Ctrl+C to stop the server${NC}"
    echo ""
}

# Show connection info after a delay
(
    sleep 3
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
    echo -e "   1. Check your network connection"
    echo -e "   2. Ensure devices are on the same WiFi network"
    echo -e "   3. Try running with --clear-cache flag"
    echo -e "   4. Check firewall settings"
    echo -e "   5. Verify Expo CLI installation: ${BLUE}npx expo --version${NC}"
    echo -e "   6. Check if port $PORT is available"
    echo -e "   7. Try tunnel mode instead: ${BLUE}./scripts/dev/tunnel.sh${NC}"
    echo -e "   8. Restart your router/network connection"
    echo ""
    
    cleanup
    exit 1
fi