const fs = require('fs');
const path = require('path');

/**
 * Firebase Admin SDK Key Formatter
 * 
 * This script reads your Firebase service account JSON file
 * and outputs the correctly formatted values for .env.local
 * 
 * Usage:
 *   node format-firebase-key.js path/to/your/service-account.json
 */

const jsonFilePath = process.argv[2];

if (!jsonFilePath) {
  console.error('❌ Error: Please provide the path to your Firebase service account JSON file');
  console.log('\nUsage:');
  console.log('  node format-firebase-key.js path/to/service-account.json');
  console.log('\nExample:');
  console.log('  node format-firebase-key.js C:\\Users\\YourName\\Downloads\\repurposely-ai-key.json');
  process.exit(1);
}

try {
  // Read the JSON file
  const fullPath = path.resolve(jsonFilePath);
  
  if (!fs.existsSync(fullPath)) {
    console.error(`❌ Error: File not found: ${fullPath}`);
    process.exit(1);
  }

  const jsonContent = fs.readFileSync(fullPath, 'utf8');
  const serviceAccount = JSON.parse(jsonContent);

  // Extract the required fields
  const projectId = serviceAccount.project_id;
  const clientEmail = serviceAccount.client_email;
  const privateKey = serviceAccount.private_key;

  if (!projectId || !clientEmail || !privateKey) {
    console.error('❌ Error: Invalid service account JSON. Missing required fields.');
    process.exit(1);
  }

  console.log('\n✅ Firebase Service Account JSON parsed successfully!\n');
  console.log('═══════════════════════════════════════════════════════════');
  console.log('📋 COPY THESE VALUES TO YOUR .env.local FILE');
  console.log('═══════════════════════════════════════════════════════════\n');
  
  console.log('FIREBASE_ADMIN_PROJECT_ID=' + projectId);
  console.log('FIREBASE_ADMIN_CLIENT_EMAIL=' + clientEmail);
  console.log('FIREBASE_ADMIN_PRIVATE_KEY=' + privateKey.replace(/\n/g, '\\n'));
  
  console.log('\n═══════════════════════════════════════════════════════════');
  console.log('✅ DONE! Copy the lines above to your .env.local file');
  console.log('⚠️  Make sure to replace the existing Firebase Admin values');
  console.log('🔄 After updating, restart your dev server: npm run dev');
  console.log('═══════════════════════════════════════════════════════════\n');

} catch (error) {
  console.error('❌ Error reading or parsing the JSON file:');
  console.error(error.message);
  process.exit(1);
}
