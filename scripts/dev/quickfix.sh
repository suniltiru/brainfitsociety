#!/bin/bash

# ===============================
# Quick Fix Script for Common Expo Errors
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

echo -e "${CYAN}🔧 Quick Fix for Expo Connection Issues${NC}"
echo -e "${CYAN}======================================${NC}\n"

# Script directory
SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
PROJECT_ROOT="$(cd "$SCRIPT_DIR/../.." && pwd)"

cd "$PROJECT_ROOT"

echo -e "${BLUE}Diagnosing common issues...${NC}"
echo ""

# Check 1: Java IOException - Failed to download remote update
echo -e "${YELLOW}🔍 Checking for common error patterns...${NC}"

echo -e "${RED}Issue: 'Failed to download remote update' error${NC}"
echo -e "${GREEN}This typically happens with:${NC}"
echo "   • Tunnel connections with large app bundles"
echo "   • Slow or unstable internet connections"
echo "   • Cached data conflicts"
echo ""

echo -e "${BLUE}💡 Applying fixes:${NC}"

# Fix 1: Clear all caches
echo -e "${BLUE}1. Clearing all caches...${NC}"
./scripts/utils/clean.sh --cache --yes > /dev/null 2>&1 && echo -e "${GREEN}✅ Cache cleared${NC}" || echo -e "${YELLOW}⚠️  Cache clearing skipped${NC}"

# Fix 2: Kill any running Metro processes
echo -e "${BLUE}2. Stopping any running development servers...${NC}"
pkill -f "expo start" > /dev/null 2>&1
pkill -f "metro" > /dev/null 2>&1
echo -e "${GREEN}✅ Processes stopped${NC}"

# Fix 3: Check network connectivity
echo -e "${BLUE}3. Checking network connectivity...${NC}"
if ping -c 1 8.8.8.8 > /dev/null 2>&1; then
    echo -e "${GREEN}✅ Internet connection working${NC}"
else
    echo -e "${YELLOW}⚠️  Internet connection may be unstable${NC}"
fi

# Fix 4: Detect local network
echo -e "${BLUE}4. Detecting local network...${NC}"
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
    echo -e "${GREEN}✅ Local IP detected: $LOCAL_IP${NC}"
    NETWORK_AVAILABLE=true
else
    echo -e "${YELLOW}⚠️  Local IP not detected${NC}"
    NETWORK_AVAILABLE=false
fi

echo ""
echo -e "${GREEN}🎯 Recommended Solution:${NC}"
echo ""

if [ "$NETWORK_AVAILABLE" = true ]; then
    echo -e "${GREEN}Use LAN mode instead of tunnel:${NC}"
    echo "   1. Make sure your phone is on the same WiFi network"
    echo "   2. Use LAN connection which is faster and more reliable"
    echo "   3. LAN mode prevents most 'download failed' errors"
    echo ""
    echo -e "${BLUE}Starting LAN development server with cache cleared...${NC}"
    echo ""
    
    read -p "Start LAN server now? (Y/n): " -n 1 -r
    echo
    if [[ ! $REPLY =~ ^[Nn]$ ]]; then
        echo -e "${GREEN}🚀 Starting optimized development server...${NC}"
        echo ""
        exec ./scripts/dev/lan.sh -c -q
    fi
else
    echo -e "${YELLOW}Network detection failed. Starting tunnel mode with optimizations...${NC}"
    echo ""
    
    read -p "Start tunnel server now? (Y/n): " -n 1 -r
    echo
    if [[ ! $REPLY =~ ^[Nn]$ ]]; then
        echo -e "${GREEN}🚀 Starting tunnel server...${NC}"
        echo ""
        exec ./scripts/dev/tunnel.sh -c -q
    fi
fi

echo ""
echo -e "${CYAN}📋 Additional Tips:${NC}"
echo ""
echo -e "${GREEN}If you still get errors:${NC}"
echo "   1. Close Expo Go app completely and reopen"
echo "   2. Try switching between WiFi networks"
echo "   3. Restart your router if on home network"
echo "   4. Use a different device to test"
echo ""
echo -e "${GREEN}For persistent issues:${NC}"
echo "   • Use development build instead of Expo Go"
echo "   • Check if antivirus/firewall is blocking connections"
echo "   • Try mobile hotspot as alternative network"
echo ""
echo -e "${BLUE}Quick commands for next time:${NC}"
echo "   • ${YELLOW}npm run dev:device${NC} - Interactive device setup"
echo "   • ${YELLOW}npm run dev:lan${NC} - Direct LAN mode"
echo "   • ${YELLOW}npm run clean${NC} - Clear caches"
echo ""
echo -e "${CYAN}Happy coding! 🚀${NC}"