import bcrypt from 'bcryptjs';
import { getDatabase } from './mongodb';
import { IUser, USERS_COLLECTION } from '@/models/User';

/**
 * Hash a password using bcrypt
 * @param password - Plain text password
 * @returns Hashed password
 */
export async function hashPassword(password: string): Promise<string> {
  const saltRounds = 12; // Higher = more secure but slower
  return bcrypt.hash(password, saltRounds);
}

/**
 * Verify a password against a hash
 * @param password - Plain text password
 * @param hashedPassword - Hashed password from database
 * @returns True if password matches
 */
export async function verifyPassword(
  password: string,
  hashedPassword: string
): Promise<boolean> {
  return bcrypt.compare(password, hashedPassword);
}

/**
 * Validate password strength
 * @param password - Password to validate
 * @returns Object with isValid boolean and error message if invalid
 */
export function validatePassword(password: string): {
  isValid: boolean;
  error?: string;
} {
  if (password.length < 8) {
    return { isValid: false, error: 'Password must be at least 8 characters long' };
  }
  
  if (!/[A-Z]/.test(password)) {
    return { isValid: false, error: 'Password must contain at least one uppercase letter' };
  }
  
  if (!/[a-z]/.test(password)) {
    return { isValid: false, error: 'Password must contain at least one lowercase letter' };
  }
  
  if (!/[0-9]/.test(password)) {
    return { isValid: false, error: 'Password must contain at least one number' };
  }
  
  return { isValid: true };
}

/**
 * Validate email format
 * @param email - Email to validate
 * @returns True if email is valid
 */
export function validateEmail(email: string): boolean {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
}

/**
 * Find user by email
 * @param email - User email
 * @returns User object or null
 */
export async function findUserByEmail(email: string): Promise<IUser | null> {
  const db = await getDatabase();
  const user = await db.collection<IUser>(USERS_COLLECTION).findOne({ 
    email: email.toLowerCase() 
  });
  return user;
}

/**
 * Find user by Google ID
 * @param googleId - Google OAuth ID
 * @returns User object or null
 */
export async function findUserByGoogleId(googleId: string): Promise<IUser | null> {
  const db = await getDatabase();
  const user = await db.collection<IUser>(USERS_COLLECTION).findOne({ googleId });
  return user;
}

/**
 * Create a new user
 * @param userData - User data
 * @returns Created user object
 */
export async function createUser(userData: Omit<IUser, '_id' | 'createdAt' | 'updatedAt'>): Promise<IUser> {
  const db = await getDatabase();
  
  const newUser: Omit<IUser, '_id'> = {
    ...userData,
    email: userData.email.toLowerCase(),
    createdAt: new Date(),
    updatedAt: new Date(),
  };
  
  const result = await db.collection<IUser>(USERS_COLLECTION).insertOne(newUser as any);
  
  return {
    ...newUser,
    _id: result.insertedId,
  } as IUser;
}

/**
 * Update user data
 * @param email - User email
 * @param updateData - Data to update
 * @returns Updated user or null
 */
export async function updateUser(
  email: string,
  updateData: Partial<IUser>
): Promise<IUser | null> {
  const db = await getDatabase();
  
  const result = await db.collection<IUser>(USERS_COLLECTION).findOneAndUpdate(
    { email: email.toLowerCase() },
    { 
      $set: { 
        ...updateData, 
        updatedAt: new Date() 
      } 
    },
    { returnDocument: 'after' }
  );
  
  return result || null;
}
