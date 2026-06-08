"use client";

import Link from "next/link";
import { useActionState } from "react";
import { signUpAction, signInAction, type AuthState } from "@/lib/auth-actions";

const initial: AuthState = {};

export function AuthForm({ mode }: { mode: "signup" | "signin" }) {
  const isSignup = mode === "signup";
  const [state, action, pending] = useActionState(isSignup ? signUpAction : signInAction, initial);

  return (
    <div className="mx-auto flex min-h-screen max-w-[440px] flex-col justify-center px-6">
      <div className="mb-7">
        <div className="flex items-center gap-[8px] font-display" style={{ fontSize: 15, color: "var(--color-txt)" }}>
          <span style={{ color: "var(--color-neon-blue)" }}>✦</span> personaWeb
        </div>
        <h1 className="mt-5 font-display uppercase" style={{ fontSize: 40, lineHeight: 0.95, color: "var(--color-txt)", letterSpacing: "-.02em" }}>
          {isSignup ? <>make your<br />own page<span style={{ color: "var(--color-neon-pink)" }}>.</span></> : <>welcome<br />back<span style={{ color: "var(--color-neon-blue)" }}>.</span></>}
        </h1>
      </div>

      <form action={action} className="flex flex-col gap-[12px]">
        {isSignup && (
          <Field name="displayName" label="Display name" placeholder="Mika Chen" />
        )}
        {isSignup ? (
          <Field name="username" label="Username" placeholder="mika" prefix="@" autoCapitalize="none" />
        ) : (
          <Field name="identifier" label="Username or email" placeholder="mika" autoCapitalize="none" />
        )}
        {isSignup && <Field name="email" label="Email (optional)" placeholder="hey@mika.exe" type="email" />}

        {state.error && (
          <div className="rounded-[12px] px-[14px] py-[10px]" style={{ background: "rgba(255,77,190,.12)", color: "var(--color-neon-pink)", fontSize: 13, fontWeight: 600 }}>
            {state.error}
          </div>
        )}

        <button
          type="submit"
          disabled={pending}
          className="tap mt-[6px] flex h-[54px] items-center justify-center rounded-full font-display"
          style={{ background: "var(--color-sel-bg)", color: "var(--color-sel-ink)", fontSize: 16, opacity: pending ? 0.6 : 1 }}
        >
          {pending ? "…" : isSignup ? "Create my page" : "Sign in"}
        </button>
      </form>

      <p className="mt-[18px] text-center" style={{ fontSize: 13.5, color: "var(--color-txt-dim)" }}>
        {isSignup ? (
          <>Already have one? <Link href="/sign-in" style={{ color: "var(--color-neon-blue)", fontWeight: 600 }}>Sign in</Link></>
        ) : (
          <>New here? <Link href="/sign-up" style={{ color: "var(--color-neon-blue)", fontWeight: 600 }}>Make your page</Link></>
        )}
      </p>
    </div>
  );
}

function Field({
  name,
  label,
  placeholder,
  prefix,
  type = "text",
  autoCapitalize,
}: {
  name: string;
  label: string;
  placeholder?: string;
  prefix?: string;
  type?: string;
  autoCapitalize?: string;
}) {
  return (
    <label className="flex flex-col gap-[6px]">
      <span style={{ fontSize: 12, fontWeight: 700, letterSpacing: ".12em", textTransform: "uppercase", color: "var(--color-txt-dim)" }}>{label}</span>
      <span className="flex items-center overflow-hidden rounded-[14px]" style={{ background: "var(--color-card)", border: "1px solid var(--color-line)" }}>
        {prefix && <span className="pl-[14px]" style={{ color: "var(--color-txt-dim)", fontSize: 15 }}>{prefix}</span>}
        <input
          name={name}
          type={type}
          placeholder={placeholder}
          autoCapitalize={autoCapitalize}
          autoComplete="off"
          className="h-[50px] flex-1 bg-transparent px-[14px] outline-none"
          style={{ color: "var(--color-txt)", fontFamily: "var(--font-body)", fontSize: 15 }}
        />
      </span>
    </label>
  );
}
