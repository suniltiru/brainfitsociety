#!/bin/bash

# Mock Services Demo Script
# Demonstrates the comprehensive mock services system

echo "🚀 BrainFitSociety Mock Services Demo"
echo "======================================"
echo ""

echo "📁 Mock Services Directory Structure:"
echo "src/services/mock/"
echo "├── index.ts                    # Main service factory"
echo "├── base/"
echo "│   └── BaseMockService.ts      # Foundation service class"
echo "├── data/"
echo "│   └── MockDataGenerator.ts    # Realistic data generation"
echo "├── auth/"
echo "│   └── MockAuthService.ts      # Authentication & login"
echo "├── user/"
echo "│   └── MockUserService.ts      # User management & profiles"
echo "└── fitness/"
echo "    └── MockFitnessService.ts   # Workouts & exercise tracking"
echo ""

echo "✨ Key Features:"
echo "• 🔄 ServiceFactory pattern for easy real/mock switching"
echo "• 🎭 Realistic data generation with proper relationships"
echo "• ⏱️  Network delay simulation (800ms default)"
echo "• ❌ Random error simulation (2% failure rate)"
echo "• 📊 Comprehensive logging for all operations"
echo "• 📄 Paginated responses with proper metadata"
echo "• 🔐 Complete 2FA authentication flow"
echo "• 👤 Full user profile management"
echo "• 💪 Workout sessions and progress tracking"
echo ""

echo "🛠️  Usage Examples:"
echo ""

echo "// Import the service factory"
echo "import { ServiceFactory } from '@/services/mock';"
echo ""

echo "// Get services (automatically uses mock in development)"
echo "const authService = ServiceFactory.getAuthService();"
echo "const userService = ServiceFactory.getUserService();"
echo "const fitnessService = ServiceFactory.getFitnessService();"
echo ""

echo "// Use services exactly like real APIs"
echo "const loginResult = await authService.login({"
echo "  email: 'demo@brainfitsociety.com',"
echo "  password: 'demo123'"
echo "});"
echo ""

echo "const userProfile = await userService.getUserProfile('demo-user-123');"
echo "const workouts = await fitnessService.getWorkouts();"
echo ""

echo "🎯 Demo User Credentials:"
echo "• Email: demo@brainfitsociety.com"
echo "• Password: demo123"
echo "• Features: Premium subscription with 2FA support"
echo ""

echo "🔧 Environment Configuration:"
echo "• Set EXPO_USE_MOCK_SERVICES=true to force mock mode"
echo "• Development mode automatically uses mocks"
echo "• Production mode requires real service implementations"
echo ""

echo "🚀 Benefits:"
echo "• ✅ Complete app testing before APIs are ready"
echo "• ✅ Consistent data for development and testing"
echo "• ✅ Easy switching between mock and real services"
echo "• ✅ No scattered dummy data throughout codebase"
echo "• ✅ Professional enterprise-level architecture"
echo ""

echo "📝 Next Steps:"
echo "1. Import ServiceFactory in your components"
echo "2. Replace direct API calls with service methods"
echo "3. Test complete user flows with realistic data"
echo "4. When real APIs are ready, just update the ServiceFactory"
echo ""

echo "💡 Service Factory Status:"
if [ "$NODE_ENV" = "development" ]; then
    echo "   Mode: 🧪 Development (Mock Services Active)"
else
    echo "   Mode: 🚀 Production (Real Services Required)"
fi

echo ""
echo "🎉 Mock Services System Ready!"
echo "   Your complete API testing environment is set up and ready to use."
echo ""