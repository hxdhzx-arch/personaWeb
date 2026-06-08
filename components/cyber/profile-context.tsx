"use client";

import { createContext, useContext, type ReactNode } from "react";
import type { MockData } from "@/lib/types";

// Profile data flows from the server (getProfile) into this client context so
// every screen reads the same object without prop-drilling. Replacing the data
// source upstream requires no component changes.
const ProfileContext = createContext<MockData | null>(null);

export function ProfileProvider({ data, children }: { data: MockData; children: ReactNode }) {
  return <ProfileContext value={data}>{children}</ProfileContext>;
}

export function useProfile(): MockData {
  const ctx = useContext(ProfileContext);
  if (!ctx) throw new Error("useProfile must be used within <ProfileProvider>");
  return ctx;
}
