import "server-only";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { SESSION_COOKIE } from "./auth-cookie";
import { getUserById } from "./db/users";

// Auth seam. Production swaps the body of these for Clerk (auth() / currentUser)
// — callers (dashboard, editor) stay the same.
export async function getCurrentUser() {
  const uid = (await cookies()).get(SESSION_COOKIE)?.value;
  if (!uid) return null;
  return (await getUserById(uid)) ?? null;
}

export async function requireUser() {
  const user = await getCurrentUser();
  if (!user) redirect("/sign-in");
  return user;
}
