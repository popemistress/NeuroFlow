import { betterAuth } from 'better-auth';
import { mongodbAdapter } from 'better-auth/adapters/mongodb';
import { admin } from 'better-auth/plugins/admin';
import { nextCookies } from 'better-auth/next-js';
import bcrypt from 'bcryptjs';
import { db } from './mongodb';
import { sendMail } from './email';
import { trackEvent } from './analytics';

/**
 * Password hash/verify overrides so accounts migrated from the old
 * NextAuth + bcrypt setup keep working without a forced reset.
 */
async function hash(password: string): Promise<string> {
  return bcrypt.hash(password, 12);
}

async function verify({ hash, password }: { hash: string; password: string }): Promise<boolean> {
  return bcrypt.compare(password, hash);
}

export const auth = betterAuth({
  // usePlural matches this app's existing `users` collection naming
  // (Better Auth defaults to singular `user`/`session`/`account` collections).
  database: mongodbAdapter(db, { usePlural: true }),
  emailAndPassword: {
    enabled: true,
    minPasswordLength: 8,
    password: { hash, verify },
    requireEmailVerification: false,
    sendResetPassword: async ({ user, url }) => {
      await sendMail(
        user.email,
        'Reset your NeuroFlow password',
        `<p>Click the link below to reset your password:</p><p><a href="${url}">${url}</a></p><p>If you didn't request this, you can ignore this email.</p>`
      );
    },
  },
  emailVerification: {
    sendOnSignUp: true,
    autoSignInAfterVerification: true,
    sendVerificationEmail: async ({ user, url }) => {
      await sendMail(
        user.email,
        'Verify your NeuroFlow email',
        `<p>Click the link below to verify your email address:</p><p><a href="${url}">${url}</a></p>`
      );
    },
  },
  socialProviders: {
    google: {
      clientId: process.env.GOOGLE_CLIENT_ID as string,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET as string,
    },
  },
  session: {
    expiresIn: 30 * 24 * 60 * 60, // 30 days
  },
  databaseHooks: {
    user: {
      create: {
        async after(user) {
          trackEvent('user_registered', {}, user.email);
        },
      },
    },
  },
  plugins: [admin(), nextCookies()],
});

export type Session = typeof auth.$Infer.Session;
