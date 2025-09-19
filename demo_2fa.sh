#!/bin/bash

# Two-Factor Authentication Demo Script
# Demonstrates the 2FA functionality in BrainFit Society app

echo "🔐 Two-Factor Authentication Demo"
echo "================================="
echo ""

echo "📱 This demo shows how the 2FA flow works:"
echo "1. User attempts login with 2FA-enabled account"
echo "2. System returns 2FA challenge"
echo "3. User enters 2FA code"
echo "4. System verifies and completes login"
echo ""

echo "👥 Test Users:"
echo "   📧 john.doe@example.com (password: password123) - 2FA ENABLED"
echo "   📧 demo@brainfitsociety.com (password: demo123) - 2FA ENABLED"  
echo "   📧 test@example.com (password: test123) - NO 2FA"
echo ""

echo "🔑 Valid 2FA Codes for Testing:"
echo "   - 123456 (always works)"
echo "   - 000000 (always works)"
echo "   - Any 6-digit code ending in '42' (e.g., 999942)"
echo ""

echo "📱 To test 2FA in your app:"
echo "1. Try logging in with john.doe@example.com"
echo "2. You should see a 2FA verification screen"
echo "3. Enter one of the valid codes above"
echo "4. Login should complete successfully"
echo ""

echo "🚀 Starting the Expo development server..."
echo "Once the app loads, try the 2FA flow with the credentials above."
echo ""
echo "Press Ctrl+C to stop the server when done testing."
echo ""

# Start the development server
npm start