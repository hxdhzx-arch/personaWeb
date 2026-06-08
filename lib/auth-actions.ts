"use server";

import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { SESSION_COOKIE } from "./auth-cookie";
import { createAccount, findUserForLogin } from "./db/users";

export type AuthState = { error?: string };

const COOKIE_OPTS = { httpOnly: true, sameSite: "lax" as const, path: "/", maxAge: 60 * 60 * 24 * 30 };

export async function signUpAction(_prev: AuthState, formData: FormData): Promise<AuthState> {
  const displayName = String(formData.get("displayName") ?? "").trim();
  const email = String(formData.get("email") ?? "").trim();
  const username = String(formData.get("username") ?? "").trim().toLowerCase();

  if (!username) return { error: "Pick a username" };
  try {
    const user = await createAccount({ displayName, email, username });
    (await cookies()).set(SESSION_COOKIE, user.id, COOKIE_OPTS);
  } catch (e) {
    return { error: e instanceof Error ? e.message : "Sign up failed" };
  }
  // Onboarding: drop new users straight into the editor to customize + publish.
  redirect("/dashboard/edit");
}

export async function signInAction(_prev: AuthState, formData: FormData): Promise<AuthState> {
  const identifier = String(formData.get("identifier") ?? "").trim();
  if (!identifier) return { error: "Enter your username or email" };

  const user = await findUserForLogin(identifier);
  if (!user) return { error: "No account found — try signing up" };
  (await cookies()).set(SESSION_COOKIE, user.id, COOKIE_OPTS);
  redirect("/dashboard");
}

export async function signOutAction(): Promise<void> {
  (await cookies()).delete(SESSION_COOKIE);
  redirect("/");
}
