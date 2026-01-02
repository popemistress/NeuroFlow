/**
 * Google Authentication Utilities
 * Helper functions for Google OAuth integration
 */

/**
 * Sign out from Google
 * This function signs the user out of their Google account
 */
export function signOutGoogle(): Promise<void> {
  return new Promise((resolve, reject) => {
    try {
      if (typeof window !== 'undefined' && window.gapi && window.gapi.auth2) {
        const auth2 = window.gapi.auth2.getAuthInstance();
        if (auth2) {
          auth2.signOut().then(() => {
            console.log('User signed out from Google.');
            resolve();
          }).catch((error: any) => {
            console.error('Error signing out from Google:', error);
            reject(error);
          });
        } else {
          console.warn('Google auth2 instance not found');
          resolve(); // Resolve anyway as user might not be signed in with Google
        }
      } else {
        console.warn('Google API not loaded');
        resolve(); // Resolve anyway as Google API might not be needed
      }
    } catch (error) {
      console.error('Error in signOutGoogle:', error);
      reject(error);
    }
  });
}

/**
 * Initialize Google Sign-In
 * This should be called after the Google Platform API script loads
 */
export function initGoogleSignIn(clientId: string): Promise<void> {
  return new Promise((resolve, reject) => {
    try {
      if (typeof window !== 'undefined' && window.gapi) {
        window.gapi.load('auth2', () => {
          window.gapi.auth2.init({
            client_id: clientId,
          }).then(() => {
            console.log('Google Sign-In initialized');
            resolve();
          }).catch((error: any) => {
            console.error('Error initializing Google Sign-In:', error);
            reject(error);
          });
        });
      } else {
        reject(new Error('Google API not loaded'));
      }
    } catch (error) {
      console.error('Error in initGoogleSignIn:', error);
      reject(error);
    }
  });
}

// Declare gapi types for TypeScript
declare global {
  interface Window {
    gapi: any;
  }
}
