# Firebase Storage Setup Guide

## 🔥 Enable Firebase Storage

1. **Go to Firebase Console**
   - Visit [Firebase Console](https://console.firebase.google.com/)
   - Select your project: `family-93a25`

2. **Enable Storage**
   - Click on **Storage** in the left sidebar
   - Click **Get Started**
   - Choose **Start in test mode** for now
   - Select a Cloud Storage location (choose closest to your users)
   - Click **Done**

## 🔒 Configure Storage Rules

Go to **Storage > Rules** and replace the default rules with:

```javascript
rules_version = '2';

service firebase.storage {
  match /b/{bucket}/o {
    // Allow authenticated users to read and write files
    match /{allPaths=**} {
      allow read, write: if request.auth != null;
    }
  }
}
```

## 🚀 Test Storage Access

After setting up, your file uploads should work. If you get errors:

### Common Error Fixes:

1. **"storage/unauthorized" Error:**
   - Make sure you're signed in with Google
   - Check that Storage rules allow authenticated users
   - Verify your Firebase project ID is correct

2. **"storage/unknown" Error:**
   - Ensure Firebase Storage is enabled in your project
   - Check if your Firebase config is correct
   - Verify the storage bucket exists

3. **"Permission denied" Error:**
   - Update Storage rules to allow read/write for authenticated users
   - Make sure the user is properly authenticated

## 🔧 Debug Steps

1. **Check Console Logs:**
   - Open browser Developer Tools (F12)
   - Go to Console tab
   - Try uploading a file and watch for error messages

2. **Verify Configuration:**
   - Check if `NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET` in `.env.local` matches your Firebase project
   - Should be: `family-93a25.firebasestorage.app`

3. **Test Authentication:**
   - Make sure Google sign-in works
   - Check if user is properly authenticated before uploading

## 📝 Current Configuration Check

Your current Firebase config:
- Project ID: `family-93a25`
- Storage Bucket: `family-93a25.firebasestorage.app`
- Auth Domain: `family-93a25.firebaseapp.com`

If file upload still doesn't work after enabling Storage, check the browser console for specific error messages.