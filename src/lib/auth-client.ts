import { createAuthClient } from "better-auth/react"
export const authClient = createAuthClient({
    /** The base URL of the auth server — set NEXT_PUBLIC_BETTER_AUTH_URL in Vercel env vars */
    baseURL: process.env.NEXT_PUBLIC_BETTER_AUTH_URL || "http://localhost:5000"
})

export const { signIn, signUp, useSession } = authClient