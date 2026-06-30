'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { storage, auth } from '@/lib/firebase';
import { ref, uploadBytes, getDownloadURL } from 'firebase/storage';
import { CheckCircle, XCircle, AlertCircle } from 'lucide-react';

export function FirebaseDebug() {
  const [results, setResults] = useState<any[]>([]);
  const [testing, setTesting] = useState(false);

  const runDiagnostics = async () => {
    setTesting(true);
    const testResults = [];

    // Test 1: Environment Variables
    testResults.push({
      test: 'Environment Variables',
      status: process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID ? 'pass' : 'fail',
      details: {
        'API Key': process.env.NEXT_PUBLIC_FIREBASE_API_KEY ? '✓ Set' : '❌ Missing',
        'Project ID': process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID || '❌ Missing',
        'Storage Bucket': process.env.NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET || '❌ Missing',
        'Auth Domain': process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN || '❌ Missing'
      }
    });

    // Test 2: Firebase Auth
    testResults.push({
      test: 'Firebase Authentication',
      status: auth.currentUser ? 'pass' : 'fail',
      details: {
        'User Signed In': auth.currentUser ? '✓ Yes' : '❌ No',
        'User ID': auth.currentUser?.uid || 'Not signed in',
        'User Email': auth.currentUser?.email || 'Not available'
      }
    });

    // Test 3: Firebase Storage Instance
    testResults.push({
      test: 'Firebase Storage Instance',
      status: storage ? 'pass' : 'fail',
      details: {
        'Storage Instance': storage ? '✓ Initialized' : '❌ Not initialized',
        'Storage App': storage?.app ? '✓ Connected to app' : '❌ Not connected',
        'Storage Bucket': storage?.app.options.storageBucket || '❌ No bucket'
      }
    });

    // Test 4: Storage Upload Test
    try {
      const testBlob = new Blob(['test'], { type: 'text/plain' });
      const testRef = ref(storage, `diagnostics/${Date.now()}.txt`);
      await uploadBytes(testRef, testBlob);
      const downloadURL = await getDownloadURL(testRef);
      
      testResults.push({
        test: 'Storage Upload Test',
        status: 'pass',
        details: {
          'Upload': '✓ Success',
          'Download URL': downloadURL ? '✓ Generated' : '❌ Failed',
          'Reference Path': testRef.fullPath
        }
      });
    } catch (error: any) {
      testResults.push({
        test: 'Storage Upload Test',
        status: 'fail',
        details: {
          'Upload': '❌ Failed',
          'Error Code': error.code || 'Unknown',
          'Error Message': error.message || 'Unknown error',
          'Suggestion': error.code === 'storage/unauthorized' ? 'Enable Firebase Storage and set rules' : 'Check Firebase configuration'
        }
      });
    }

    setResults(testResults);
    setTesting(false);
  };

  return (
    <Card className="max-w-4xl mx-auto">
      <CardHeader>
        <CardTitle className="flex items-center space-x-2">
          <span>🔥 Firebase Diagnostics</span>
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          <Button 
            onClick={runDiagnostics} 
            disabled={testing}
            className="w-full"
          >
            {testing ? 'Running Diagnostics...' : 'Run Firebase Diagnostics'}
          </Button>

          {results.length > 0 && (
            <div className="space-y-4">
              {results.map((result, index) => (
                <div key={index} className="border rounded-lg p-4">
                  <div className="flex items-center space-x-2 mb-2">
                    {result.status === 'pass' ? (
                      <CheckCircle className="h-5 w-5 text-green-500" />
                    ) : result.status === 'fail' ? (
                      <XCircle className="h-5 w-5 text-red-500" />
                    ) : (
                      <AlertCircle className="h-5 w-5 text-yellow-500" />
                    )}
                    <h3 className="font-semibold">{result.test}</h3>
                  </div>
                  <div className="ml-7 space-y-1">
                    {Object.entries(result.details).map(([key, value]) => (
                      <div key={key} className="flex justify-between text-sm">
                        <span className="text-gray-600">{key}:</span>
                        <span className="font-mono text-xs">{value as string}</span>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  );
}