'use client';

import { FirebaseDebug } from '@/components/FirebaseDebug';
import { useAuth } from '@/hooks/useAuth';
import { Button } from '@/components/ui/button';
import { useRouter } from 'next/navigation';
import { ArrowLeft } from 'lucide-react';

export default function DebugPage() {
  const { user, loading } = useAuth();
  const router = useRouter();

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-16 w-16 border-4 border-blue-600 border-t-transparent"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50 p-6">
      <div className="max-w-4xl mx-auto">
        <div className="mb-6 flex items-center space-x-4">
          <Button
            variant="outline"
            onClick={() => router.back()}
            className="flex items-center space-x-2"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>Back</span>
          </Button>
          <h1 className="text-2xl font-bold text-gray-900">Firebase Upload Debug</h1>
        </div>

        {!user ? (
          <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4 mb-6">
            <p className="text-yellow-800">
              ⚠️ You need to sign in first to test Firebase Storage uploads.
            </p>
            <Button 
              onClick={() => router.push('/')} 
              className="mt-2"
            >
              Go Sign In
            </Button>
          </div>
        ) : (
          <div className="bg-green-50 border border-green-200 rounded-lg p-4 mb-6">
            <p className="text-green-800">
              ✅ Signed in as: {user.displayName} ({user.email})
            </p>
          </div>
        )}

        <FirebaseDebug />

        <div className="mt-8 bg-blue-50 border border-blue-200 rounded-lg p-6">
          <h2 className="text-lg font-semibold text-blue-900 mb-3">Next Steps if Upload Fails:</h2>
          <div className="space-y-2 text-blue-800">
            <p>1. <strong>Enable Firebase Storage:</strong> Go to Firebase Console → Storage → Get Started</p>
            <p>2. <strong>Set Storage Rules:</strong> Allow authenticated users to read/write</p>
            <p>3. <strong>Check Environment Variables:</strong> Make sure all Firebase config is correct</p>
            <p>4. <strong>Verify Project ID:</strong> Ensure you're using the right Firebase project</p>
          </div>
        </div>
      </div>
    </div>
  );
}