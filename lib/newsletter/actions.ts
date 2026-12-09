"use server";

import { z } from "zod";
import { env } from "@/lib/env";
import type { NewsletterState } from "@/lib/newsletter/types";

const SENDER_SUBSCRIBERS_ENDPOINT = "https://api.sender.net/v2/subscribers";

export async function subscribeToNewsletter(
  _prev: NewsletterState,
  formData: FormData,
): Promise<NewsletterState> {
  const parsed = z.string().trim().toLowerCase().email().safeParse(formData.get("email"));
  if (!parsed.success) {
    return { success: false, error: "Please enter a valid email address." };
  }
  if (formData.get("marketingConsent") !== "yes") {
    return { success: false, error: "Please confirm that you want to receive Trybe email updates." };
  }

  if (!env.SENDER_API_TOKEN || !env.SENDER_NEWSLETTER_GROUP_ID) {
    console.error("[newsletter] Sender is not configured");
    return { success: false, error: "Signup is temporarily unavailable. Please try again later." };
  }

  try {
    // Creates the subscriber in Sender and adds them to the newsletter group.
    // trigger_automation stays on so any welcome automation set up in Sender runs.
    const response = await fetch(SENDER_SUBSCRIBERS_ENDPOINT, {
      method: "POST",
      cache: "no-store",
      headers: {
        Authorization: `Bearer ${env.SENDER_API_TOKEN}`,
        Accept: "application/json",
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        email: parsed.data,
        groups: [env.SENDER_NEWSLETTER_GROUP_ID],
        trigger_automation: true,
      }),
    });

    if (!response.ok) {
      console.error("[newsletter] Sender subscription request failed", {
        status: response.status,
      });
      return { success: false, error: "Something went wrong. Please try again." };
    }
  } catch (error) {
    console.error(
      "[newsletter] Sender request failed",
      error instanceof Error ? error.message : String(error),
    );
    return { success: false, error: "Something went wrong. Please try again." };
  }

  return { success: true };
}
