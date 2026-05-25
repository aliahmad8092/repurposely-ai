/**
 * Firebase Key Fixer Script
 * This will properly format your Firebase private key
 * 
 * HOW TO USE:
 * 1. Download your Firebase service account JSON
 * 2. Put it in the same folder as this script (c:\Repurposely AI\)
 * 3. Rename it to: firebase-key.json
 * 4. Run: node fix-firebase-key.js
 * 5. It will automatically update your .env.local file correctly!
 */

const fs = require('fs');
const path = require('path');

console.log('🔧 Firebase Admin Key Fixer\n');

// Check if firebase-key.json exists
const jsonPath = path.join(__dirname, 'firebase-key.json');
if (!fs.existsSync(jsonPath)) {
  console.error('❌ Error: firebase-key.json not found!');
  console.log('\n📝 Steps to fix:');
  console.log('1. Download your Firebase service account JSON from:');
  console.log('   https://console.firebase.google.com/ → Project Settings → Service Accounts');
  console.log('2. Save it as: firebase-key.json');
  console.log('3. Put it in: c:\\Repurposely AI\\');
  console.log('4. Run this script again: node fix-firebase-key.js\n');
  process.exit(1);
}

try {
  // Read the Firebase JSON
  console.log('📖 Reading firebase-key.json...');
  const serviceAccount = JSON.parse(fs.readFileSync(jsonPath, 'utf8'));

  // Extract the values
  const projectId = serviceAccount.project_id;
  const clientEmail = serviceAccount.client_email;
  const privateKey = serviceAccount.private_key;

  if (!projectId || !clientEmail || !privateKey) {
    throw new Error('Invalid service account JSON. Missing required fields.');
  }

  console.log('✅ JSON parsed successfully!');
  console.log('   Project ID:', projectId);
  console.log('   Client Email:', clientEmail);
  console.log('   Private Key Length:', privateKey.length, 'characters\n');

  // Read current .env.local
  const envPath = path.join(__dirname, '.env.local');
  let envContent = fs.readFileSync(envPath, 'utf8');

  // Replace the Firebase Admin values
  console.log('🔄 Updating .env.local...');

  // Replace project ID
  envContent = envContent.replace(
    /FIREBASE_ADMIN_PROJECT_ID=.*/,
    `FIREBASE_ADMIN_PROJECT_ID=${projectId}`
  );

  // Replace client email
  envContent = envContent.replace(
    /FIREBASE_ADMIN_CLIENT_EMAIL=.*/,
    `FIREBASE_ADMIN_CLIENT_EMAIL=${clientEmail}`
  );

  // Replace private key - this is the tricky part!
  // We need to keep \n as literal text (not actual newlines)
  const escapedKey = privateKey.replace(/\n/g, '\\n');
  
  // Find and replace the private key line(s)
  // It might span multiple lines if it was pasted incorrectly
  envContent = envContent.replace(
    /FIREBASE_ADMIN_PRIVATE_KEY=[\s\S]*?(?=\n#|NEXT_PUBLIC_OPENAI|$)/m,
    `FIREBASE_ADMIN_PRIVATE_KEY=${escapedKey}\n`
  );

  // Write back to .env.local
  fs.writeFileSync(envPath, envContent, 'utf8');

  console.log('✅ .env.local updated successfully!\n');
  console.log('📋 Updated values:');
  console.log('   ✓ FIREBASE_ADMIN_PROJECT_ID');
  console.log('   ✓ FIREBASE_ADMIN_CLIENT_EMAIL');
  console.log('   ✓ FIREBASE_ADMIN_PRIVATE_KEY (properly formatted)\n');

  console.log('🚀 Next steps:');
  console.log('1. Stop your dev server (Ctrl+C)');
  console.log('2. Run: npm run dev');
  console.log('3. Try generating content - it should work now!\n');

  console.log('✨ Done! Your Firebase Admin SDK is now properly configured.');

  // Optional: Delete the JSON file for security
  console.log('\n🔒 Security tip: Delete firebase-key.json after this completes');
  console.log('   (Keep the original in a safe place, not in your project folder)');

} catch (error) {
  console.error('\n❌ Error:', error.message);
  console.error('\nPlease make sure your firebase-key.json is valid.');
  process.exit(1);
}
