import { getServerSession } from 'next-auth';
import { authOptions } from '@/app/api/auth/[...nextauth]/route';
import { getDatabase } from './mongodb';
import { IUser, USERS_COLLECTION } from '@/models/User';
import { ObjectId } from 'mongodb';

/**
 * Admin Authentication Utilities
 * Functions for checking admin access and permissions
 */

/**
 * Check if the current user is an admin
 */
export async function isAdmin(): Promise<boolean> {
  try {
    const session = await getServerSession(authOptions);
    
    if (!session?.user?.email) {
      return false;
    }

    const db = await getDatabase();
    const user = await db.collection<IUser>(USERS_COLLECTION).findOne({
      email: session.user.email,
    });

    return user?.role === 'admin';
  } catch (error) {
    console.error('Error checking admin status:', error);
    return false;
  }
}

/**
 * Get admin user details
 */
export async function getAdminUser() {
  try {
    const session = await getServerSession(authOptions);
    
    if (!session?.user?.email) {
      return null;
    }

    const db = await getDatabase();
    const user = await db.collection<IUser>(USERS_COLLECTION).findOne({
      email: session.user.email,
    });

    if (user?.role !== 'admin') {
      return null;
    }

    return {
      id: user._id?.toString(),
      name: user.name,
      email: user.email,
      role: user.role,
    };
  } catch (error) {
    console.error('Error fetching admin user:', error);
    return null;
  }
}

/**
 * Check if a user has admin role by email
 */
export async function checkAdminByEmail(email: string): Promise<boolean> {
  try {
    const db = await getDatabase();
    const user = await db.collection<IUser>(USERS_COLLECTION).findOne({
      email,
    });

    return user?.role === 'admin';
  } catch (error) {
    console.error('Error checking admin by email:', error);
    return false;
  }
}

/**
 * Grant admin role to a user by email
 * This should only be called by existing admins or during initial setup
 */
export async function grantAdminRole(email: string): Promise<boolean> {
  try {
    const db = await getDatabase();
    const result = await db.collection<IUser>(USERS_COLLECTION).updateOne(
      { email },
      { $set: { role: 'admin', updatedAt: new Date() } }
    );

    return result.modifiedCount > 0;
  } catch (error) {
    console.error('Error granting admin role:', error);
    return false;
  }
}

/**
 * Revoke admin role from a user by email
 */
export async function revokeAdminRole(email: string): Promise<boolean> {
  try {
    const db = await getDatabase();
    const result = await db.collection<IUser>(USERS_COLLECTION).updateOne(
      { email },
      { $set: { role: 'user', updatedAt: new Date() } }
    );

    return result.modifiedCount > 0;
  } catch (error) {
    console.error('Error revoking admin role:', error);
    return false;
  }
}
