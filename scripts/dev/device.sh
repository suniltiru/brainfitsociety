#!/bin/bash

# ===============================
# Quick Device Setup Script
# BrainFit Society Mobile App
# ===============================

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

echo -e "${PURPLE}📱 Quick Device Testing Setup${NC}"
echo -e "${PURPLE}=============================${NC}\n"

# Change to project directory
cd "$PROJECT_ROOT"

# Function to detect network setup
detect_network_setup() {
    echo -e "${BLUE}🔍 Analyzing your network setup...${NC}"
    echo ""
    
    # Check if we can detect local IP
    if command -v ip &> /dev/null; then
        LOCAL_IP=$(ip route get 8.8.8.8 | grep -oP 'src \K[0-9.]+' | head -1)
    elif command -v ifconfig &> /dev/null; then
        if [[ "$OSTYPE" == "darwin"* ]]; then
            LOCAL_IP=$(ifconfig | grep "inet " | grep -v 127.0.0.1 | head -1 | awk '{print $2}')
        else
            LOCAL_IP=$(ifconfig | grep -Eo 'inet (addr:)?([0-9]*\.){3}[0-9]*' | grep -v 127.0.0.1 | head -1 | awk '{print $2}' | sed 's/addr://')
        fi
    fi
    
    if [ -n "$LOCAL_IP" ]; then
        echo -e "${GREEN}✅ Network detected${NC}"
        echo -e "   Local IP: ${YELLOW}$LOCAL_IP${NC}"
        return 0
    else
        echo -e "${YELLOW}⚠️  Could not detect network automatically${NC}"
        return 1
    fi
}

# Function to show device instructions
show_device_instructions() {
    echo -e "${CYAN}📱 Device Setup Instructions${NC}"
    echo -e "${CYAN}============================${NC}"
    echo ""
    
    echo -e "${GREEN}Step 1: Prepare Your Device${NC}"
    echo "  📱 Download 'Expo Go' app:"
    echo "     • iOS: App Store"
    echo "     • Android: Google Play Store"
    echo ""
    
    echo -e "${GREEN}Step 2: Network Connection${NC}"
    if [ "$1" = "lan" ]; then
        echo "  🏠 Connect your device to the same WiFi network as this computer"
        if [ -n "$LOCAL_IP" ]; then
            echo "     • Computer IP: $LOCAL_IP"
        fi
        echo "     • Both devices must be on the same network"
        echo ""
        echo -e "${GREEN}✅ LAN Benefits:${NC}"
        echo "     • Faster loading and hot reloading"
        echo "     • More stable connection"
        echo "     • Fewer network-related errors"
    else
        echo "  🌐 Your device can be on any network with internet connection"
        echo "     • Tunnel mode works across different networks"
        echo "     • May be slower than LAN connection"
        echo ""
        echo -e "${YELLOW}⚠️  Tunnel Limitations:${NC}"
        echo "     • Can be slower to load"
        echo "     • May timeout with large bundles"
        echo "     • Sometimes shows 'Failed to download' errors"
    fi
    echo ""
    
    echo -e "${GREEN}Step 3: Connect to App${NC}"
    echo "  📷 Open Expo Go and scan the QR code that will appear"
    echo "  🔗 Or copy the exp:// URL to Expo Go manually"
    echo ""
    
    echo -e "${YELLOW}💡 Troubleshooting Common Issues:${NC}"
    echo "  • ${RED}'Failed to download remote update'${NC} error:"
    echo "    → Try LAN mode instead: Choose option 1"
    echo "    → Clear cache: Use 'Advanced Options' → 'Clear cache'"
    echo "    → Restart both Expo Go and development server"
    echo ""
    echo "  • ${RED}Connection timeout${NC} error:"
    echo "    → Switch to LAN mode if on same network"
    echo "    → Check both devices have stable internet"
    echo "    → Try closing and reopening Expo Go"
    echo ""
    echo "  • ${RED}QR code won't scan${NC}:"
    echo "    → Copy the exp:// URL manually"
    echo "    → Type it in Expo Go's 'Enter URL manually'"
    echo "    → Ensure camera permissions are granted"
    echo ""
    echo "  • ${RED}Bundle loading stuck${NC}:"
    echo "    → Press 'r' in terminal to reload"
    echo "    → Clear cache and try again"
    echo "    → Switch connection mode"
    echo ""
}

# Main interactive setup
echo -e "${BLUE}Welcome! Let's get your mobile device connected quickly.${NC}"
echo ""

# Detect network
if detect_network_setup; then
    NETWORK_OK=true
else
    NETWORK_OK=false
fi

echo ""
echo -e "${CYAN}🎯 Choose the best connection method for your setup:${NC}"
echo ""

if [ "$NETWORK_OK" = true ]; then
    echo "1) 🏠 Same WiFi Network (${GREEN}RECOMMENDED${NC} - Fast & Reliable)"
    echo "   ✅ Your computer IP: $LOCAL_IP"
    echo "   📱 Connect your device to the same WiFi"
    echo "   ${GREEN}✅ Prevents 'Failed to download' errors${NC}"
    echo ""
fi

echo "2) 🌐 Internet Tunnel (Works from anywhere - Slower)"
echo "   🌍 Works across different networks"
echo "   📱 Your device can be on any network"
echo "   ${YELLOW}⚠️  May show download errors with large apps${NC}"
echo ""

echo "3) ⚙️  Advanced Options & Troubleshooting"
echo "4) 🔄 Having connection issues? (Troubleshoot)"
echo "5) ❌ Exit"
echo ""

read -p "Select the best option (1-5): " choice

case $choice in
    1)
        if [ "$NETWORK_OK" = true ]; then
            CONNECTION_MODE="lan"
        else
            echo -e "${RED}❌ Network detection failed. Using tunnel mode instead.${NC}"
            CONNECTION_MODE="tunnel"
        fi
        ;;
    2)
        CONNECTION_MODE="tunnel"
        ;;
    3)
        echo -e "\n${CYAN}🔧 Advanced Options:${NC}"
        echo "1) Clear cache before starting (fixes most issues)"
        echo "2) Start web version too"
        echo "3) Use development client build"
        echo "4) Specify custom IP address"
        echo "5) Back to main menu"
        echo ""
        read -p "Select option (1-5): " advanced_choice
        
        case $advanced_choice in
            1)
                CONNECTION_MODE="lan"
                EXTRA_FLAGS="-c"
                ;;
            2)
                CONNECTION_MODE="lan"
                EXTRA_FLAGS="-w"
                ;;
            3)
                CONNECTION_MODE="lan"
                EXTRA_FLAGS="-d"
                ;;
            4)
                read -p "Enter IP address: " CUSTOM_IP
                CONNECTION_MODE="lan"
                EXTRA_FLAGS="--ip $CUSTOM_IP"
                ;;
            5)
                exec $0
                ;;
            *)
                echo -e "${RED}❌ Invalid choice, using default LAN mode${NC}"
                CONNECTION_MODE="lan"
                ;;
        esac
        ;;
    4)
        echo -e "\n${CYAN}🔧 Connection Troubleshooting${NC}"
        echo ""
        echo -e "${YELLOW}Common Issues & Solutions:${NC}"
        echo ""
        echo -e "${RED}1. 'Failed to download remote update' error:${NC}"
        echo "   → This usually happens with tunnel connections"
        echo "   → ${GREEN}Solution: Use LAN mode (option 1)${NC}"
        echo "   → Clear cache: Run with -c flag"
        echo ""
        echo -e "${RED}2. App loads forever or gets stuck:${NC}"
        echo "   → Clear all caches first"
        echo "   → Restart Expo Go app completely"
        echo "   → ${GREEN}Solution: Choose LAN mode + clear cache${NC}"
        echo ""
        echo -e "${RED}3. Cannot connect to development server:${NC}"
        echo "   → Make sure devices are on same WiFi"
        echo "   → Check firewall settings"
        echo "   → Try turning WiFi off/on on mobile device"
        echo ""
        echo -e "${GREEN}Recommended Quick Fix:${NC}"
        echo "Choose LAN mode (option 1) with cache clearing"
        echo ""
        read -p "Press Enter to continue with recommended setup..."
        CONNECTION_MODE="lan"
        EXTRA_FLAGS="-c"
        ;;
    5)
        exit 0
        ;;
    *)
        echo -e "${RED}❌ Invalid choice, using LAN mode${NC}"
        CONNECTION_MODE="lan"
        ;;
esac

# Show instructions for chosen mode
echo ""
show_device_instructions "$CONNECTION_MODE"

# Confirm to proceed
read -p "Ready to start the development server? (Y/n): " -n 1 -r
echo
if [[ $REPLY =~ ^[Nn]$ ]]; then
    echo -e "${YELLOW}Setup cancelled${NC}"
    exit 0
fi

# Start the appropriate server
echo -e "\n${BLUE}🚀 Starting development server...${NC}"
echo ""

case $CONNECTION_MODE in
    "lan")
        if [ -n "$EXTRA_FLAGS" ]; then
            exec ./scripts/dev/lan.sh -q $EXTRA_FLAGS
        else
            exec ./scripts/dev/lan.sh -q
        fi
        ;;
    "tunnel")
        if [ -n "$EXTRA_FLAGS" ]; then
            exec ./scripts/dev/tunnel.sh -q $EXTRA_FLAGS
        else
            exec ./scripts/dev/tunnel.sh -q
        fi
        ;;
    *)
        echo -e "${RED}❌ Unknown connection mode${NC}"
        exit 1
        ;;
esac