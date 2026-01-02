import NextAuth, { NextAuthOptions } from 'next-auth';
import CredentialsProvider from 'next-auth/providers/credentials';
import GoogleProvider from 'next-auth/providers/google';
import { 
  findUserByEmail, 
  findUserByGoogleId, 
  createUser, 
  verifyPassword 
} from '@/lib/auth';

/**
 * NextAuth Configuration
 * Handles both email/password and Google OAuth authentication
 */
export const authOptions: NextAuthOptions = {
  // Configure authentication providers
  providers: [
    // Email/Password Authentication
    CredentialsProvider({
      name: 'credentials',
      credentials: {
        email: { label: 'Email', type: 'email' },
        password: { label: 'Password', type: 'password' },
      },
      async authorize(credentials) {
        if (!credentials?.email || !credentials?.password) {
          throw new Error('Please enter your email and password');
        }

        // Find user in database
        const user = await findUserByEmail(credentials.email);

        if (!user) {
          throw new Error('No user found with this email');
        }

        // Check if user registered with credentials (not OAuth)
        if (user.provider !== 'credentials' || !user.password) {
          throw new Error('Please sign in with Google');
        }

        // Verify password
        const isPasswordValid = await verifyPassword(
          credentials.password,
          user.password
        );

        if (!isPasswordValid) {
          throw new Error('Invalid password');
        }

        // Return user object (password excluded)
        return {
          id: user._id!.toString(),
          email: user.email,
          name: user.name,
          image: user.image,
        };
      },
    }),

    // Google OAuth Authentication
    GoogleProvider({
      clientId: process.env.GOOGLE_CLIENT_ID!,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET!,
      authorization: {
        params: {
          prompt: 'consent',
          access_type: 'offline',
          response_type: 'code',
        },
      },
    }),
  ],

  // Custom pages
  pages: {
    signIn: '/auth/login',
    error: '/auth/error',
  },

  // Callbacks for handling authentication flow
  callbacks: {
    /**
     * Called when user signs in
     * Handle Google OAuth user creation/linking
     */
    async signIn({ user, account, profile }) {
      if (account?.provider === 'google') {
        try {
          // Check if user exists by Google ID
          let existingUser = await findUserByGoogleId(account.providerAccountId);

          if (!existingUser) {
            // Check if user exists by email
            existingUser = await findUserByEmail(user.email!);

            if (existingUser) {
              // Email exists but registered with credentials
              if (existingUser.provider === 'credentials') {
                // You can choose to link accounts or throw error
                throw new Error('Email already registered. Please sign in with password.');
              }
            } else {
              // Create new user with Google data
              await createUser({
                name: user.name || 'User',
                email: user.email!,
                image: user.image,
                provider: 'google',
                googleId: account.providerAccountId,
                emailVerified: new Date(),
              });
            }
          }

          return true;
        } catch (error) {
          console.error('Sign in error:', error);
          return false;
        }
      }

      return true;
    },

    /**
     * Called whenever a JWT is created or updated
     * Add custom fields to the token
     */
    async jwt({ token, user, account }) {
      // Initial sign in
      if (user) {
        token.id = user.id;
        token.email = user.email;
        token.name = user.name;
        token.picture = user.image;
      }

      // Google sign in
      if (account?.provider === 'google') {
        const dbUser = await findUserByEmail(token.email!);
        if (dbUser) {
          token.id = dbUser._id!.toString();
        }
      }

      return token;
    },

    /**
     * Called whenever session is checked
     * Add custom fields to the session
     */
    async session({ session, token }) {
      if (token && session.user) {
        session.user.id = token.id as string;
        session.user.email = token.email!;
        session.user.name = token.name!;
        session.user.image = token.picture as string;
      }

      return session;
    },
  },

  // Session configuration
  session: {
    strategy: 'jwt', // Use JWT for sessions (stateless)
    maxAge: 30 * 24 * 60 * 60, // 30 days
  },

  // JWT configuration
  jwt: {
    secret: process.env.NEXTAUTH_SECRET,
    maxAge: 30 * 24 * 60 * 60, // 30 days
  },

  // Security options
  secret: process.env.NEXTAUTH_SECRET,

  // Enable debug in development
  debug: process.env.NODE_ENV === 'development',
};

// Export NextAuth handlers
const handler = NextAuth(authOptions);
export { handler as GET, handler as POST };
