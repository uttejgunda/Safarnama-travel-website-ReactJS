// API route for Google OAuth login
import { NextResponse } from 'next/server';
import { findOrCreateSocialUser, generateToken } from '@/lib/db-utils';

export async function POST(request) {
  try {
    const { idToken, user: googleUser } = await request.json();

    // Validate required data
    if (!googleUser || !googleUser.email) {
      return NextResponse.json(
        { success: false, error: 'Invalid Google user data' },
        { status: 400 }
      );
    }

    // Create or find user
    const user = await findOrCreateSocialUser({
      email: googleUser.email,
      name: googleUser.displayName || googleUser.email.split('@')[0],
      providerId: googleUser.uid,
      provider: 'google',
      avatar: googleUser.photoURL
    });

    // Generate JWT token
    const token = generateToken(user.id);

    // Set cookie with token
    const response = NextResponse.json({
      success: true,
      user,
      message: 'Google login successful'
    });

    response.cookies.set('auth-token', token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'strict',
      maxAge: 7 * 24 * 60 * 60 // 7 days
    });

    return response;

  } catch (error) {
    console.error('Google login error:', error);
    
    return NextResponse.json(
      { success: false, error: 'Google login failed. Please try again.' },
      { status: 500 }
    );
  }
}
