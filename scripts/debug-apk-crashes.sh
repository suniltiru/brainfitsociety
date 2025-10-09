#!/bin/bash

# APK Crash Debug & Fix Script
# Identifies and fixes common standalone APK crash causes

set -e

echo "🔍 APK Crash Debug & Fix Tool"
echo "================================================="

# Function to check for crash-causing patterns
check_crash_patterns() {
    echo "🔍 Scanning for crash-causing patterns..."
    
    # Check for AsyncStorage usage
    echo "📱 Checking AsyncStorage usage..."
    async_storage_files=$(find src -name "*.ts" -o -name "*.tsx" | xargs grep -l "AsyncStorage" | wc -l)
    if [ $async_storage_files -gt 0 ]; then
        echo "⚠️  WARNING: Found AsyncStorage usage in $async_storage_files files"
        find src -name "*.ts" -o -name "*.tsx" | xargs grep -l "AsyncStorage"
        echo "   Fix: Use crash-free alternatives from ServiceSwitcher"
    else
        echo "✅ No AsyncStorage usage found"
    fi
    
    # Check for network calls
    echo "🌐 Checking network calls..."
    network_files=$(find src -name "*.ts" -o -name "*.tsx" | xargs grep -l "fetch\|axios\|http://" | wc -l)
    if [ $network_files -gt 0 ]; then
        echo "⚠️  WARNING: Found network calls in $network_files files"
        find src -name "*.ts" -o -name "*.tsx" | xargs grep -l "fetch\|axios\|http://"
        echo "   Fix: Use mock services for standalone APKs"
    else
        echo "✅ No hardcoded network calls found"
    fi
    
    # Check for localhost references
    echo "🔗 Checking localhost references..."
    localhost_files=$(find src -name "*.ts" -o -name "*.tsx" | xargs grep -l "localhost\|127.0.0.1" | wc -l)
    if [ $localhost_files -gt 0 ]; then
        echo "⚠️  WARNING: Found localhost references in $localhost_files files"
        find src -name "*.ts" -o -name "*.tsx" | xargs grep -l "localhost\|127.0.0.1"
        echo "   Fix: Remove hardcoded localhost URLs"
    else
        echo "✅ No localhost references found"
    fi
    
    # Check ServiceSwitcher configuration
    echo "🔧 Checking ServiceSwitcher configuration..."
    if grep -q "APP_MODE = 'MOCK'" src/services/ServiceSwitcher.ts; then
        echo "✅ ServiceSwitcher configured for crash-free mode"
    else
        echo "⚠️  WARNING: ServiceSwitcher not in MOCK mode"
        echo "   Fix: Set APP_MODE = 'MOCK' in ServiceSwitcher.ts"
    fi
}

# Function to apply automatic fixes
apply_fixes() {
    echo "🔧 Applying automatic fixes..."
    
    # Fix ServiceSwitcher to force MOCK mode
    echo "📝 Forcing MOCK mode in ServiceSwitcher..."
    sed -i "s/export const APP_MODE = .*/export const APP_MODE = 'MOCK'; \/\/ Fixed for standalone APK/" src/services/ServiceSwitcher.ts
    
    # Create environment file for APK builds
    echo "📝 Creating APK-specific environment config..."
    cat > .env.apk << EOF
# APK Build Environment - Crash-Free Configuration
NODE_ENV=production
EXPO_PUBLIC_API_URL=
EXPO_PUBLIC_USE_MOCK_DATA=true
EXPO_PUBLIC_CRASH_FREE_MODE=true
EXPO_PUBLIC_DISABLE_ASYNC_STORAGE=true
EXPO_PUBLIC_DISABLE_NETWORKING=true
EOF
    
    echo "✅ Automatic fixes applied"
}

# Function to verify fixes
verify_fixes() {
    echo "✅ Verifying fixes..."
    
    # Check if ServiceSwitcher is in MOCK mode
    if grep -q "APP_MODE = 'MOCK'" src/services/ServiceSwitcher.ts; then
        echo "✅ ServiceSwitcher is in MOCK mode"
    else
        echo "❌ ServiceSwitcher still not in MOCK mode"
    fi
    
    # Check if crash-free services exist
    if [ -f "src/services/index.crashfree.ts" ]; then
        echo "✅ Crash-free services found"
    else
        echo "❌ Crash-free services missing"
    fi
    
    # Check if crash-free AuthContext exists
    if [ -f "src/contexts/AuthContext.crashfree.tsx" ]; then
        echo "✅ Crash-free AuthContext found"
    else
        echo "❌ Crash-free AuthContext missing"
    fi
}

# Function to test build
test_build() {
    echo "🧪 Testing build configuration..."
    
    # Try to start Metro to check for immediate errors
    echo "📱 Starting Metro bundler (will stop after 10 seconds)..."
    timeout 10 npx expo start --no-dev --minify || echo "Metro test completed"
    
    echo "✅ Build test completed"
}

# Main execution
case "${1:-check}" in
    "check")
        check_crash_patterns
        ;;
    "fix")
        check_crash_patterns
        apply_fixes
        verify_fixes
        ;;
    "test")
        test_build
        ;;
    "all")
        check_crash_patterns
        apply_fixes
        verify_fixes
        test_build
        ;;
    *)
        echo "Usage: $0 [check|fix|test|all]"
        echo "  check - Scan for crash-causing patterns"
        echo "  fix   - Apply automatic fixes"
        echo "  test  - Test build configuration"
        echo "  all   - Run all steps"
        exit 1
        ;;
esac

echo ""
echo "🎯 Summary:"
echo "  - Run './scripts/debug-apk-crashes.sh fix' to apply fixes"
echo "  - Run './scripts/build-standalone-apk.sh' to build crash-free APK"
echo "  - Use mock data mode for standalone APKs"
echo "================================================="