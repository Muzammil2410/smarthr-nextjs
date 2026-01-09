const fs = require('fs');
const path = require('path');

// Path to original template assets
const sourceAssets = path.join(__dirname, '../../template/assets');
const destAssets = path.join(__dirname, '../public/assets');

console.log('Copying assets...');
console.log('Source:', sourceAssets);
console.log('Destination:', destAssets);

if (!fs.existsSync(sourceAssets)) {
  console.error('ERROR: Source assets folder not found at:', sourceAssets);
  console.error('Please ensure the original template folder is at: ../template/');
  process.exit(1);
}

// Create destination directory if it doesn't exist
if (!fs.existsSync(path.dirname(destAssets))) {
  fs.mkdirSync(path.dirname(destAssets), { recursive: true });
}

// Copy function
function copyRecursiveSync(src, dest) {
  const exists = fs.existsSync(src);
  const stats = exists && fs.statSync(src);
  const isDirectory = exists && stats.isDirectory();
  
  if (isDirectory) {
    if (!fs.existsSync(dest)) {
      fs.mkdirSync(dest, { recursive: true });
    }
    fs.readdirSync(src).forEach(childItemName => {
      copyRecursiveSync(
        path.join(src, childItemName),
        path.join(dest, childItemName)
      );
    });
  } else {
    fs.copyFileSync(src, dest);
  }
}

try {
  copyRecursiveSync(sourceAssets, destAssets);
  console.log('✅ Assets copied successfully!');
} catch (error) {
  console.error('❌ Error copying assets:', error);
  process.exit(1);
}

