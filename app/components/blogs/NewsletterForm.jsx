"use client";

import { useActionState } from "react";
import { SendIcon } from "../common/Icons";
import { subscribeNewsletter } from "../../blogs/actions";

const initialState = { ok: false, message: "" };

export default function NewsletterForm() {
  const [state, formAction, pending] = useActionState(subscribeNewsletter, initialState);

  return (
    <>
      <form action={formAction} className="blog-news-form">
        {/* Honeypot field */}
        <input
          type="text"
          name="website"
          tabIndex={-1}
          autoComplete="off"
          aria-hidden="true"
          className="blog-hp"
        />
        <label htmlFor="blog-email" className="blog-sr-only">
          Email address
        </label>
        <input
          id="blog-email"
          name="email"
          type="email"
          className="blog-news-input"
          placeholder="Enter your official email address..."
          required
          maxLength={120}
          autoComplete="email"
        />
        <button type="submit" className="blog-news-btn" disabled={pending}>
          {pending ? "Subscribing..." : "Subscribe"}
          <SendIcon className="blog-icon-14" />
        </button>
      </form>
      {state.message && (
        <p
          className={`blog-news-feedback ${state.ok ? "blog-news-ok" : "blog-news-err"}`}
          role={state.ok ? "status" : "alert"}
        >
          {state.message}
        </p>
      )}
    </>
  );
}
