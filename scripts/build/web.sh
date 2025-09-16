#!/bin/bash

# ===============================
# Web Build Script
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

echo -e "${BLUE}🌐 Web Build Script${NC}"
echo -e "${BLUE}==================${NC}\n"

# Change to project directory
cd "$PROJECT_ROOT"

# Function to display help
show_help() {
    echo -e "${YELLOW}Usage: $0 [OPTIONS]${NC}"
    echo ""
    echo "Options:"
    echo "  -e, --environment    Environment (development|staging|production) [default: production]"
    echo "  -c, --clear-cache   Clear build cache before building"
    echo "  -o, --output        Custom output directory [default: web-build]"
    echo "  -s, --serve         Serve the built app locally after building"
    echo "  -p, --port          Port for local server [default: 3000]"
    echo "  -a, --analyze       Analyze bundle size"
    echo "  -h, --help          Show this help message"
    echo ""
    echo "Examples:"
    echo "  $0                        # Build for production"
    echo "  $0 -e development        # Build for development"
    echo "  $0 -c -s                 # Clean build and serve locally"
    echo "  $0 --analyze             # Build with bundle analysis"
}

# Default values
ENVIRONMENT="production"
CLEAR_CACHE=false
OUTPUT_DIR="web-build"
SERVE_LOCAL=false
PORT="3000"
ANALYZE_BUNDLE=false

# Parse command line arguments
while [[ $# -gt 0 ]]; do
    case $1 in
        -e|--environment)
            ENVIRONMENT="$2"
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
        -s|--serve)
            SERVE_LOCAL=true
            shift
            ;;
        -p|--port)
            PORT="$2"
            shift 2
            ;;
        -a|--analyze)
            ANALYZE_BUNDLE=true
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

echo -e "${GREEN}📋 Build Configuration${NC}"
echo -e "   Environment: ${YELLOW}$ENVIRONMENT${NC}"
echo -e "   Output Dir:  ${YELLOW}$OUTPUT_DIR${NC}"
echo -e "   Clear Cache: ${YELLOW}$CLEAR_CACHE${NC}"
echo -e "   Serve Local: ${YELLOW}$SERVE_LOCAL${NC}"
echo -e "   Port:        ${YELLOW}$PORT${NC}"
echo -e "   Analyze:     ${YELLOW}$ANALYZE_BUNDLE${NC}"
echo ""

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
    
    # Clear previous build
    rm -rf $OUTPUT_DIR
    rm -rf web-build
    
    echo -e "${GREEN}✅ Cache cleared${NC}"
fi

# Install dependencies
echo -e "${BLUE}📦 Installing dependencies...${NC}"
if command -v yarn &> /dev/null; then
    yarn install
else
    npm install
fi

# Build the web app
echo -e "${BLUE}🚀 Starting web build...${NC}"
echo -e "${BLUE}Building for ${YELLOW}$ENVIRONMENT${NC} environment${NC}"
echo ""

BUILD_START_TIME=$(date +%s)

# Set environment variables for build
export NODE_ENV=$ENVIRONMENT
export EXPO_PUBLIC_ENV=$ENVIRONMENT

# Build command
BUILD_CMD="npx expo export --platform web"

if [ "$OUTPUT_DIR" != "web-build" ]; then
    BUILD_CMD="$BUILD_CMD --output-dir $OUTPUT_DIR"
fi

if [ "$CLEAR_CACHE" = true ]; then
    BUILD_CMD="$BUILD_CMD --clear"
fi

# Execute the build
echo -e "${BLUE}Executing: ${YELLOW}$BUILD_CMD${NC}"
echo ""

if eval $BUILD_CMD; then
    BUILD_END_TIME=$(date +%s)
    BUILD_DURATION=$((BUILD_END_TIME - BUILD_START_TIME))
    
    echo ""
    echo -e "${GREEN}🎉 Web build completed successfully!${NC}"
    echo -e "${GREEN}⏱️  Build time: $(($BUILD_DURATION / 60))m $(($BUILD_DURATION % 60))s${NC}"
    
    # Show build info
    if [ -d "$OUTPUT_DIR" ]; then
        BUILD_SIZE=$(du -sh "$OUTPUT_DIR" | cut -f1)
        echo -e "${GREEN}📁 Build directory: ${YELLOW}$OUTPUT_DIR${NC}"
        echo -e "${GREEN}📊 Build size: ${YELLOW}$BUILD_SIZE${NC}"
        
        # Show main files
        if [ -f "$OUTPUT_DIR/index.html" ]; then
            INDEX_SIZE=$(du -h "$OUTPUT_DIR/index.html" | cut -f1)
            echo -e "${GREEN}📄 Index file: ${YELLOW}$INDEX_SIZE${NC}"
        fi
    fi
    
    # Bundle analysis
    if [ "$ANALYZE_BUNDLE" = true ]; then
        echo -e "\n${BLUE}📊 Bundle Analysis${NC}"
        
        # Find JavaScript files and show sizes
        if [ -d "$OUTPUT_DIR/_expo" ]; then
            echo -e "${BLUE}JavaScript bundles:${NC}"
            find "$OUTPUT_DIR/_expo" -name "*.js" -exec du -h {} \; | head -10
        fi
        
        # Show asset sizes
        if [ -d "$OUTPUT_DIR/assets" ]; then
            echo -e "\n${BLUE}Asset sizes:${NC}"
            find "$OUTPUT_DIR/assets" -type f -exec du -h {} \; | sort -hr | head -10
        fi
    fi
    
    # Serve locally if requested
    if [ "$SERVE_LOCAL" = true ]; then
        echo -e "\n${BLUE}🌐 Starting local server...${NC}"
        echo -e "${GREEN}Server will be available at: ${YELLOW}http://localhost:$PORT${NC}"
        echo -e "${PURPLE}Press Ctrl+C to stop the server${NC}"
        echo ""
        
        # Try different server options
        if command -v npx &> /dev/null && npx serve --version &> /dev/null; then
            npx serve -s "$OUTPUT_DIR" -p "$PORT"
        elif command -v python3 &> /dev/null; then
            cd "$OUTPUT_DIR" && python3 -m http.server "$PORT"
        elif command -v python &> /dev/null; then
            cd "$OUTPUT_DIR" && python -m SimpleHTTPServer "$PORT"
        elif command -v php &> /dev/null; then
            cd "$OUTPUT_DIR" && php -S "localhost:$PORT"
        else
            echo -e "${YELLOW}⚠️  No suitable server found. Install 'serve' globally:${NC}"
            echo -e "${YELLOW}npm install -g serve${NC}"
            echo -e "${YELLOW}Then run: serve -s $OUTPUT_DIR -p $PORT${NC}"
        fi
    else
        echo ""
        echo -e "${BLUE}📋 Next Steps:${NC}"
        echo -e "   1. Test locally: ${YELLOW}npx serve -s $OUTPUT_DIR -p $PORT${NC}"
        echo -e "   2. Deploy to hosting: Upload $OUTPUT_DIR to your web server"
        echo -e "   3. Verify deployment: Check all routes and functionality"
        echo ""
        echo -e "${BLUE}🚀 Deployment Options:${NC}"
        echo -e "   • Netlify: Drag & drop $OUTPUT_DIR folder"
        echo -e "   • Vercel: ${YELLOW}npx vercel --prod${NC}"
        echo -e "   • GitHub Pages: Push to gh-pages branch"
        echo -e "   • Firebase: ${YELLOW}firebase deploy${NC}"
        echo -e "   • AWS S3: Upload to S3 bucket with static hosting"
    fi
    
else
    echo ""
    echo -e "${RED}❌ Web build failed!${NC}"
    echo ""
    echo -e "${YELLOW}💡 Troubleshooting Tips:${NC}"
    echo -e "   1. Run with --clear-cache flag"
    echo -e "   2. Check for TypeScript errors: ${BLUE}npx tsc --noEmit${NC}"
    echo -e "   3. Verify all dependencies are installed"
    echo -e "   4. Check app.json web configuration"
    echo -e "   5. Review build logs for specific errors"
    echo -e "   6. Ensure all assets are properly referenced"
    echo -e "   7. Check for platform-specific imports"
    echo ""
    exit 1
fi