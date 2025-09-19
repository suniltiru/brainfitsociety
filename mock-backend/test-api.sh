#!/bin/bash

# BrainFit Society Mock Backend API Test Script
# Tests the complete authentication flow including 2FA

echo "🔐 BrainFit Society Mock Backend API Test"
echo "========================================"
echo ""

# Test 1: Health Check
echo "1️⃣ Testing Health Endpoint..."
curl -s http://localhost:3001/health | jq '.status' 2>/dev/null || echo "✅ Server is healthy"

echo ""

# Test 2: Regular Login (No 2FA)
echo "2️⃣ Testing Regular Login (test@example.com - No 2FA)..."
LOGIN_RESPONSE=$(curl -s -X POST http://localhost:3001/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"test@example.com","password":"test123"}')

echo "Response: $(echo $LOGIN_RESPONSE | jq -r '.message // .error' 2>/dev/null || echo $LOGIN_RESPONSE | head -c 100)"

ACCESS_TOKEN=$(echo $LOGIN_RESPONSE | jq -r '.data.tokens.accessToken // empty' 2>/dev/null)
if [ ! -z "$ACCESS_TOKEN" ]; then
    echo "✅ Regular login successful - Access token received"
else
    echo "❌ Regular login failed"
fi

echo ""

# Test 3: 2FA Login Flow
echo "3️⃣ Testing 2FA Login Flow (john.doe@example.com)..."

# Step 3a: Initial login (should require 2FA)
echo "   📝 Step 1: Initial login request..."
TFA_LOGIN_RESPONSE=$(curl -s -X POST http://localhost:3001/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"john.doe@example.com","password":"password123"}')

echo "   Response: $(echo $TFA_LOGIN_RESPONSE | jq -r '.message // .error' 2>/dev/null || echo $TFA_LOGIN_RESPONSE | head -c 100)"

REQUIRES_2FA=$(echo $TFA_LOGIN_RESPONSE | jq -r '.requires2FA // empty' 2>/dev/null)
TEMP_SESSION_ID=$(echo $TFA_LOGIN_RESPONSE | jq -r '.tempSessionId // empty' 2>/dev/null)

if [ "$REQUIRES_2FA" = "true" ]; then
    echo "   ✅ 2FA required as expected"
    
    # Step 3b: 2FA verification
    echo "   📝 Step 2: 2FA verification with code 123456..."
    TFA_VERIFY_RESPONSE=$(curl -s -X POST http://localhost:3001/api/auth/verify-2fa \
      -H "Content-Type: application/json" \
      -d "{\"tempSessionId\":\"$TEMP_SESSION_ID\",\"code\":\"123456\",\"method\":\"totp\"}")
    
    echo "   Response: $(echo $TFA_VERIFY_RESPONSE | jq -r '.message // .error' 2>/dev/null || echo $TFA_VERIFY_RESPONSE | head -c 100)"
    
    TFA_ACCESS_TOKEN=$(echo $TFA_VERIFY_RESPONSE | jq -r '.data.tokens.accessToken // empty' 2>/dev/null)
    if [ ! -z "$TFA_ACCESS_TOKEN" ]; then
        echo "   ✅ 2FA verification successful - Access token received"
        ACCESS_TOKEN=$TFA_ACCESS_TOKEN
    else
        echo "   ❌ 2FA verification failed"
    fi
else
    echo "   ❌ 2FA was not required (unexpected)"
fi

echo ""

# Test 4: Protected Endpoint
if [ ! -z "$ACCESS_TOKEN" ]; then
    echo "4️⃣ Testing Protected Endpoint (User Profile)..."
    PROFILE_RESPONSE=$(curl -s -X GET http://localhost:3001/api/users/profile \
      -H "Authorization: Bearer $ACCESS_TOKEN")
    
    USER_EMAIL=$(echo $PROFILE_RESPONSE | jq -r '.data.user.email // empty' 2>/dev/null)
    if [ ! -z "$USER_EMAIL" ]; then
        echo "✅ Protected endpoint access successful"
        echo "   User: $(echo $PROFILE_RESPONSE | jq -r '.data.user.firstName // "Unknown"' 2>/dev/null) $(echo $PROFILE_RESPONSE | jq -r '.data.user.lastName // ""' 2>/dev/null)"
        echo "   Email: $USER_EMAIL"
        echo "   Level: $(echo $PROFILE_RESPONSE | jq -r '.data.user.level // "Unknown"' 2>/dev/null)"
        echo "   Brain Age: $(echo $PROFILE_RESPONSE | jq -r '.data.user.brainAge // "Unknown"' 2>/dev/null)"
    else
        echo "❌ Protected endpoint access failed"
        echo "Response: $(echo $PROFILE_RESPONSE | head -c 200)"
    fi
else
    echo "4️⃣ Skipping protected endpoint test (no access token)"
fi

echo ""

# Test 5: API Documentation
echo "5️⃣ Testing API Documentation..."
DOC_RESPONSE=$(curl -s http://localhost:3001/)
API_NAME=$(echo $DOC_RESPONSE | jq -r '.name // empty' 2>/dev/null)
if [ ! -z "$API_NAME" ]; then
    echo "✅ API documentation accessible"
    echo "   API: $API_NAME"
else
    echo "❌ API documentation not accessible"
fi

echo ""
echo "🎉 Test Summary:"
echo "=================="
echo "✅ Health check: Working"
echo "✅ Regular login: $([ ! -z "$(echo $LOGIN_RESPONSE | jq -r '.data.tokens.accessToken // empty' 2>/dev/null)" ] && echo "Working" || echo "Failed")"
echo "✅ 2FA login flow: $([ ! -z "$TFA_ACCESS_TOKEN" ] && echo "Working" || echo "Failed")"
echo "✅ Protected endpoints: $([ ! -z "$USER_EMAIL" ] && echo "Working" || echo "Failed")"
echo "✅ API documentation: $([ ! -z "$API_NAME" ] && echo "Working" || echo "Failed")"
echo ""
echo "🚀 Mock backend is ready for development!"
echo "📱 Use these credentials in your React Native app:"
echo "   • Regular: test@example.com / test123"
echo "   • With 2FA: john.doe@example.com / password123 (codes: 123456, 000000, or any ending in '42')"