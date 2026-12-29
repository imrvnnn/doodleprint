// 1. In Firebase: Project settings (gear icon) > Your apps.
// 2. Copy ONLY the lines inside  firebaseConfig = { ... }
// 3. Paste them between the braces below, replacing the "paste here" line.
window.FIREBASE_CONFIG = {
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /drawings/{id} {
      allow read, write: if request.auth != null
        && request.auth.token.email_verified
        && request.auth.token.email in [
          'muhdimran51@gmail.com',
          'trainer2@gmail.com',
          'trainer3@gmail.com'
        ];
    }
  }
}
};
