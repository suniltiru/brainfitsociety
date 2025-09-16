# Build & Development Scripts

## 📁 Structure

```
scripts/
├── build/           # Build scripts for production releases
│   ├── android.sh   # Android APK/AAB build
│   ├── ios.sh       # iOS build for devices
│   └── web.sh       # Web build for deployment
├── dev/             # Development scripts
│   ├── start.sh     # Start dev server with options
│   ├── tunnel.sh    # Start with tunnel for external devices
│   ├── lan.sh       # Start with LAN for local network
│   └── device.sh    # Quick device testing setup
└── utils/           # Utility scripts
    ├── clean.sh     # Clean cache and reset
    ├── setup.sh     # Initial project setup
    └── deps.sh      # Dependency management
```

## 🚀 Quick Commands

### Development
```bash
# Start with tunnel (external devices)
./scripts/dev/tunnel.sh

# Start with LAN (local network)
./scripts/dev/lan.sh

# Quick device setup
./scripts/dev/device.sh

# Full development server with options
./scripts/dev/start.sh
```

### Building
```bash
# Build Android APK
./scripts/build/android.sh

# Build iOS for device
./scripts/build/ios.sh

# Build web version
./scripts/build/web.sh
```

### Utilities
```bash
# Clean everything and reset
./scripts/utils/clean.sh

# Install/update dependencies
./scripts/utils/deps.sh

# Initial project setup
./scripts/utils/setup.sh
```

## 🎯 Features

- ✅ **One-click builds** for Android APK and iOS
- ✅ **Tunnel automation** for external device testing
- ✅ **LAN detection** with automatic IP configuration
- ✅ **Cache management** to avoid common issues
- ✅ **Environment detection** (dev/staging/prod)
- ✅ **Error handling** with helpful messages
- ✅ **Cross-platform** compatibility (Linux/macOS)

## 🔧 Configuration

Scripts automatically detect your environment and configure:
- Network interfaces for LAN mode
- Build configurations for different environments
- Device targets and signing configurations
- Tunnel URLs and QR codes

## 📱 Device Testing

The scripts handle:
- Automatic tunnel setup for external devices
- QR code generation for easy scanning
- Network IP detection for LAN testing
- Device-specific build configurations


🌐 No More Tunnel Hassles:
One command: npm run dev:tunnel
Auto-generates QR codes
Automatic error handling
Clear connection instructions
Works across different networks
📱 Smart Device Detection:
Interactive device setup: npm run dev:device
Network auto-detection
Step-by-step device instructions
Fallback options if network fails
🏗️ Professional Builds:
Android APK: npm run build:android (development)
Android AAB: npm run build:android:prod (Play Store)
iOS builds: npm run build:ios (with device detection)
Web builds: npm run build:web (with local serving)
🧹 Cache Management:
Smart cleaning: Fixes 90% of React Native issues
Interactive mode: Choose what to clean
Full reset option: Nuclear option for stubborn issues
Size analysis: See what's taking space