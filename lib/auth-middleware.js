// Authentication middleware for API routes
import { NextResponse } from 'next/server';
import { verifyToken } from './db-utils';

export function withAuth(handler) {
  return async (request, context) => {
    try {
      // Get token from cookie
      const token = request.cookies.get('auth-token')?.value;

      if (!token) {
        return NextResponse.json(
          { success: false, error: 'Authentication required' },
          { status: 401 }
        );
      }

      // Verify token
      const decoded = verifyToken(token);
      if (!decoded) {
        return NextResponse.json(
          { success: false, error: 'Invalid or expired token' },
          { status: 401 }
        );
      }

      // Add user ID to request context
      request.userId = decoded.userId;

      // Call the original handler
      return await handler(request, context);

    } catch (error) {
      console.error('Auth middleware error:', error);
      return NextResponse.json(
        { success: false, error: 'Authentication failed' },
        { status: 401 }
      );
    }
  };
}

// Middleware for optional authentication (doesn't fail if no token)
export function withOptionalAuth(handler) {
  return async (request, context) => {
    try {
      const token = request.cookies.get('auth-token')?.value;

      if (token) {
        const decoded = verifyToken(token);
        if (decoded) {
          request.userId = decoded.userId;
        }
      }

      return await handler(request, context);

    } catch (error) {
      console.error('Optional auth middleware error:', error);
      // Continue without authentication
      return await handler(request, context);
    }
  };
}
