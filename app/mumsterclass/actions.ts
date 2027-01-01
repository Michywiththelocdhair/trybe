"use server";

import { z } from "zod";
import { env } from "@/lib/env";

export type SignupState = {
  success: boolean;
  error?: string;
  /** Sent back so the form keeps what she typed when something is wrong. */
  name?: string;
  email?: string;
} | null;

const SENDER_SUBSCRIBERS_ENDPOINT = "https://api.sender.net/v2/subscribers";
const TRY_AGAIN = "That didn't go through. Please try again in a moment.";

export async function signUpForVideo(_prev: SignupState, formData: FormData): Promise<SignupState> {
  const name = String(formData.get("name") ?? "").trim().slice(0, 80);
  const email = String(formData.get("email") ?? "").trim().toLowerCase();
  const fail = (error: string): SignupState => ({ success: false, error, name, email });

  // Hidden field that only bots fill in. Say yes and do nothing.
  if (formData.get("website")) return { success: true };

  if (!z.string().email().safeParse(email).success) {
    return fail("Pop your email in so I know where to send it.");
  }
  if (formData.get("consent") !== "yes") {
    return fail("Tick the box so I'm allowed to email you.");
  }

  // Falls back to the newsletter group until MumsterClass has its own.
  const group = env.SENDER_MUMSTERCLASS_GROUP_ID || env.SENDER_NEWSLETTER_GROUP_ID;
  if (!env.SENDER_API_TOKEN || !group) {
    console.error("[mumsterclass] Sender is not configured");
    return fail("Sign-up isn't working right now. Please try again later.");
  }

  try {
    // trigger_automation lets Sender send the video and Starter Guide email.
    const response = await fetch(SENDER_SUBSCRIBERS_ENDPOINT, {
      method: "POST",
      cache: "no-store",
      headers: {
        Authorization: `Bearer ${env.SENDER_API_TOKEN}`,
        Accept: "application/json",
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        email,
        ...(name ? { firstname: name } : {}),
        groups: [group],
        trigger_automation: true,
      }),
    });
    if (!response.ok) {
      console.error("[mumsterclass] Sender request failed", { status: response.status });
      return fail(TRY_AGAIN);
    }
  } catch (error) {
    console.error(
      "[mumsterclass] Sender request failed",
      error instanceof Error ? error.message : String(error),
    );
    return fail(TRY_AGAIN);
  }

  return { success: true };
}
