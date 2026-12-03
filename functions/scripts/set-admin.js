const admin = require('firebase-admin');

admin.initializeApp({
  credential: admin.credential.applicationDefault()
});

async function makeAdmin() {
  const uid = process.argv[2];

  if (!uid) {
    console.error('Usage: node scripts/set-admin.js FIREBASE_USER_UID');
    process.exit(1);
  }

  try {
    const user = await admin.auth().getUser(uid);

    await admin.auth().setCustomUserClaims(uid, {
      ...user.customClaims,
      admin: true
    });

    console.log(`Admin access granted to ${user.email || uid}`);
  } catch (error) {
    console.error('Error:', error.message);
    process.exit(1);
  }
}

makeAdmin();
