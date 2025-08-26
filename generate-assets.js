const sharp = require('sharp');
const fs = require('fs');
const path = require('path');

const assetsDir = path.join(__dirname, 'assets');

// Define the required sizes for different assets
const iconSizes = {
  'icon.png': 1024,           // Main app icon
  'adaptive-icon.png': 1024,  // Android adaptive icon
  'favicon.png': 256,         // Web favicon
  'splash-icon.png': 1024     // Splash screen icon
};

// Function to convert SVG to PNG
async function convertSvgToPng(svgPath, outputPath, size) {
  try {
    await sharp(svgPath)
      .resize(size, size)
      .png()
      .toFile(outputPath);
    console.log(`✅ Created ${outputPath} (${size}x${size})`);
  } catch (error) {
    console.error(`❌ Error creating ${outputPath}:`, error.message);
  }
}

// Function to create splash screen
async function createSplashScreen() {
  try {
    // Create splash screen with proper dimensions (iPhone X and similar)
    await sharp(path.join(assetsDir, 'splash-design.svg'))
      .resize(1242, 2688)
      .png()
      .toFile(path.join(assetsDir, 'splash.png'));
    console.log('✅ Created splash.png (1242x2688)');
    
    // Also create a simple version with just the icon for splash-icon.png
    await sharp(path.join(assetsDir, 'icon-design.svg'))
      .resize(1024, 1024)
      .png()
      .toFile(path.join(assetsDir, 'splash-icon.png'));
    console.log('✅ Created splash-icon.png (1024x1024)');
  } catch (error) {
    console.error('❌ Error creating splash screen:', error.message);
  }
}

// Main function
async function generateAssets() {
  console.log('🎨 Generating app assets...\n');
  
  // Convert main icon
  await convertSvgToPng(
    path.join(assetsDir, 'icon-design.svg'),
    path.join(assetsDir, 'icon.png'),
    1024
  );
  
  // Convert adaptive icon
  await convertSvgToPng(
    path.join(assetsDir, 'adaptive-icon-design.svg'),
    path.join(assetsDir, 'adaptive-icon.png'),
    1024
  );
  
  // Convert favicon
  await convertSvgToPng(
    path.join(assetsDir, 'favicon-design.svg'),
    path.join(assetsDir, 'favicon.png'),
    256
  );
  
  // Create splash screens
  await createSplashScreen();
  
  console.log('\n🎉 All assets generated successfully!');
  console.log('\nGenerated files:');
  console.log('- icon.png (1024x1024) - Main app icon');
  console.log('- adaptive-icon.png (1024x1024) - Android adaptive icon');
  console.log('- favicon.png (256x256) - Web favicon');
  console.log('- splash.png (1242x2688) - Full splash screen');
  console.log('- splash-icon.png (1024x1024) - Splash icon');
}

// Run the generator
generateAssets().catch(console.error);
