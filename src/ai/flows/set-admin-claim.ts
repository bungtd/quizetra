
'use server';
/**
 * @fileOverview A server-side flow to grant admin privileges to a user.
 *
 * This file demonstrates how to use the Firebase Admin SDK to set custom claims
 * on a user account. This operation must be performed in a secure server
 * environment, and a Genkit flow is a suitable place for it.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';
import * as admin from 'firebase-admin';

// Initialize the Firebase Admin SDK.
// Ensure your server environment has the necessary credentials.
// https://firebase.google.com/docs/admin/setup
if (admin.apps.length === 0) {
  admin.initializeApp();
}

const SetAdminClaimInputSchema = z.object({
  uid: z.string().describe('The UID of the user to make an admin.'),
});

const SetAdminClaimOutputSchema = z.object({
  status: z.string(),
  message: z.string(),
});

/**
 * A server-side function that sets a custom claim on a Firebase user
 * to grant them admin privileges.
 * @param uid The user's unique ID.
 * @returns A status message.
 */
export async function setAdmin(
  input: z.infer<typeof SetAdminClaimInputSchema>
): Promise<z.infer<typeof SetAdminClaimOutputSchema>> {
  return setAdminClaimFlow(input);
}

const setAdminClaimFlow = ai.defineFlow(
  {
    name: 'setAdminClaimFlow',
    inputSchema: SetAdminClaimInputSchema,
    outputSchema: SetAdminClaimOutputSchema,
  },
  async ({ uid }) => {
    try {
      // Set the custom claim 'isAdmin' to true for the specified user.
      await admin.auth().setCustomUserClaims(uid, { isAdmin: true });

      console.log(`Successfully set admin claim for user: ${uid}`);
      return {
        status: 'success',
        message: `User ${uid} has been made an admin. They will need to log out and log back in for the change to take effect.`,
      };
    } catch (error: any) {
      console.error('Error setting custom claim:', error);
      return {
        status: 'error',
        message: `Failed to set admin claim: ${error.message}`,
      };
    }
  }
);
