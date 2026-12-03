KELVRIDO TEMP PRO — STARTER SOURCE PACKAGE

This is a starter project, not a deployed or production-ready service.

Before use:
1. Open public/firebase-config.example.js and copy it to public/firebase-config.js.
2. Fill in the Firebase web app configuration from Firebase Console.
3. Review firestore.rules and publish rules only after checking them against your final data model.
4. Set up a Twilio account and configure credentials as server-side secrets. Never put Twilio auth tokens in browser code.
5. Orange Money payments in this starter are manual: users submit a transaction reference and an administrator verifies it independently. It does not automatically verify Orange Money payments.
6. Deploying Cloud Functions may require Firebase Blaze billing. Twilio numbers and messages also cost money.

The supplied subscription prices have not been configured because the amounts previously supplied were in old SLL; confirm whether you mean old SLL or redenominated SLE before accepting payments.

This package is not yet connected to your Firebase project and is not live.
