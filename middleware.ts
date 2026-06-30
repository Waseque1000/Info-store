import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

export function middleware(request: NextRequest) {
  // This is a client-side auth check placeholder
  // In a real app, you'd verify the Firebase token here
  return NextResponse.next();
}

export const config = {
  matcher: ['/dashboard/:path*', '/group/:path*'],
};