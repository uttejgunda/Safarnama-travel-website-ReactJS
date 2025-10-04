// Database utility functions for user operations
import connectDB from './mongodb.js';
import User from '../models/User.js';
import jwt from 'jsonwebtoken';

const JWT_SECRET = process.env.JWT_SECRET || 'your-fallback-jwt-secret-change-in-production';

// Generate JWT token
export function generateToken(userId) {
  return jwt.sign({ userId }, JWT_SECRET, { expiresIn: '7d' });
}

// Verify JWT token
export function verifyToken(token) {
  try {
    return jwt.verify(token, JWT_SECRET);
  } catch (error) {
    return null;
  }
}

// Create a new user
export async function createUser(userData) {
  try {
    await connectDB();
    
    const { name, email, password, provider = 'local', providerId = null, avatar = null } = userData;
    
    // Check if user already exists
    const existingUser = await User.findByEmail(email);
    if (existingUser) {
      throw new Error('User with this email already exists');
    }
    
    // Create new user
    const user = new User({
      name,
      email,
      password,
      provider,
      providerId,
      avatar,
      isVerified: provider !== 'local' // Auto-verify social logins
    });
    
    await user.save();
    return user.getPublicProfile();
  } catch (error) {
    throw error;
  }
}

// Authenticate user with email and password
export async function authenticateUser(email, password) {
  try {
    await connectDB();
    
    // Find user and include password field
    const user = await User.findByEmail(email).select('+password');
    if (!user) {
      throw new Error('Invalid email or password');
    }
    
    // Check password
    const isPasswordValid = await user.comparePassword(password);
    if (!isPasswordValid) {
      throw new Error('Invalid email or password');
    }
    
    // Update last login
    user.lastLogin = new Date();
    await user.save();
    
    return user.getPublicProfile();
  } catch (error) {
    throw error;
  }
}

// Find or create user for social login
export async function findOrCreateSocialUser(socialData) {
  try {
    await connectDB();
    
    const { email, name, providerId, provider, avatar } = socialData;
    
    // First, try to find user by provider ID
    let user = await User.findByProviderId(providerId, provider);
    
    if (!user) {
      // If not found by provider ID, try to find by email
      user = await User.findByEmail(email);
      
      if (user) {
        // User exists with same email but different provider
        // Update provider info
        user.providerId = providerId;
        user.provider = provider;
        if (avatar) user.avatar = avatar;
        user.lastLogin = new Date();
        await user.save();
      } else {
        // Create new user
        user = new User({
          name,
          email,
          provider,
          providerId,
          avatar,
          isVerified: true // Social logins are pre-verified
        });
        await user.save();
      }
    } else {
      // Update last login and avatar if provided
      user.lastLogin = new Date();
      if (avatar) user.avatar = avatar;
      await user.save();
    }
    
    return user.getPublicProfile();
  } catch (error) {
    throw error;
  }
}

// Get user by ID
export async function getUserById(userId) {
  try {
    await connectDB();
    const user = await User.findById(userId);
    return user ? user.getPublicProfile() : null;
  } catch (error) {
    throw error;
  }
}

// Update user profile
export async function updateUserProfile(userId, updateData) {
  try {
    await connectDB();
    
    const allowedUpdates = ['name', 'avatar', 'preferences'];
    const updates = {};
    
    // Filter allowed updates
    Object.keys(updateData).forEach(key => {
      if (allowedUpdates.includes(key)) {
        updates[key] = updateData[key];
      }
    });
    
    const user = await User.findByIdAndUpdate(
      userId,
      updates,
      { new: true, runValidators: true }
    );
    
    return user ? user.getPublicProfile() : null;
  } catch (error) {
    throw error;
  }
}

// Change user password
export async function changeUserPassword(userId, currentPassword, newPassword) {
  try {
    await connectDB();
    
    const user = await User.findById(userId).select('+password');
    if (!user) {
      throw new Error('User not found');
    }
    
    // Verify current password
    const isCurrentPasswordValid = await user.comparePassword(currentPassword);
    if (!isCurrentPasswordValid) {
      throw new Error('Current password is incorrect');
    }
    
    // Update password
    user.password = newPassword;
    await user.save();
    
    return { success: true };
  } catch (error) {
    throw error;
  }
}

// Get user statistics (for admin purposes)
export async function getUserStats() {
  try {
    await connectDB();
    
    const stats = await User.aggregate([
      {
        $group: {
          _id: '$provider',
          count: { $sum: 1 }
        }
      }
    ]);
    
    const totalUsers = await User.countDocuments();
    const verifiedUsers = await User.countDocuments({ isVerified: true });
    
    return {
      totalUsers,
      verifiedUsers,
      providerStats: stats
    };
  } catch (error) {
    throw error;
  }
}
