"use client";

import Link from "next/link";
import { useActionState } from "react";
import { signUpForVideo, type SignupState } from "./actions";

export function SignupForm() {
  const [state, action, pending] = useActionState<SignupState, FormData>(signUpForVideo, null);

  if (state?.success) {
    return (
      <div id="signup" className="signup joined" role="status">
        <p className="big">You&apos;re in.</p>
        <p>
          Check your email for your free video and Starter Guide. Can&apos;t see it? Look in your
          junk folder.
        </p>
      </div>
    );
  }

  return (
    <form id="signup" className="signup" action={action} noValidate>
      <label className="field" htmlFor="signup-name">
        First name
        <input
          id="signup-name"
          name="name"
          autoComplete="given-name"
          maxLength={80}
          defaultValue={state?.name}
        />
      </label>
      <label className="field" htmlFor="signup-email">
        Email address
        <input
          id="signup-email"
          name="email"
          type="email"
          autoComplete="email"
          required
          defaultValue={state?.email}
          aria-describedby={state?.error ? "signup-error" : undefined}
        />
      </label>
      <label className="consent" htmlFor="signup-consent">
        <input id="signup-consent" name="consent" type="checkbox" value="yes" required />
        <span>
          Email me the free video and Starter Guide, plus news and offers from Trybe. I can
          unsubscribe anytime. <Link href="/mumsterclass/privacy">Privacy policy</Link>
        </span>
      </label>
      <div className="trap" aria-hidden="true">
        <label htmlFor="signup-website">Leave this empty</label>
        <input id="signup-website" name="website" tabIndex={-1} autoComplete="off" />
      </div>
      {state?.error ? (
        <p id="signup-error" className="signup-error" role="alert">
          {state.error}
        </p>
      ) : null}
      <button className="btn" type="submit" disabled={pending}>
        {pending ? "Sending…" : "Send me the free video"}
      </button>
    </form>
  );
}
