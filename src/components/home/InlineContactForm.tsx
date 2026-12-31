"use client";

import React, { useState } from "react";

interface InlineContactFormProps {
  email?: string;
}

export function InlineContactForm({
  email = "hello@horodeglobal.com",
}: InlineContactFormProps) {
  const [name, setName] = useState("");
  const [message, setMessage] = useState("");
  const [replyEmail, setReplyEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [feedback, setFeedback] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !replyEmail.trim()) {
      setStatus("error");
      setFeedback("Please enter your name and email address.");
      return;
    }

    setStatus("submitting");
    setFeedback("");

    try {
      const formData = new FormData();
      formData.append("name", name.trim());
      formData.append("email", replyEmail.trim());
      if (message.trim()) formData.append("message", message.trim());

      const res = await fetch("/api/contact", {
        method: "POST",
        body: formData,
      });
      const result = await res.json();

      if (res.ok && result.success) {
        setStatus("success");
        setFeedback(
          result.message || "Message received — we'll get back to you within one business day."
        );
        setName("");
        setMessage("");
        setReplyEmail("");
      } else {
        setStatus("error");
        setFeedback(result.error || "Something went wrong. Please try again.");
      }
    } catch {
      setStatus("error");
      setFeedback("Network error. Please check your connection and try again.");
    }
  };

  if (status === "success") {
    return (
      <div className="space-y-[20px]">
        <p className="m-0 text-[clamp(22px,2.4vw,34px)] font-medium leading-[1.35] tracking-[-0.02em] text-[#0b0c0c]">
          Thanks for reaching out. {feedback}
        </p>
        <button
          type="button"
          onClick={() => {
            setStatus("idle");
            setFeedback("");
          }}
          className="px-[28px] py-[14px] bg-[#0b0c0c] text-white text-[15px] font-medium rounded-full hover:bg-[#1f2022] transition-colors cursor-pointer"
        >
          Send another message
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="w-full" noValidate>
      <div className="text-[clamp(21px,2.4vw,34px)] font-medium leading-[1.58] tracking-[-0.02em] text-[#0b0c0c] space-y-[10px]">
        {/* Line 1: I am [your name], and I would like to talk to you about */}
        <div className="flex flex-wrap items-baseline gap-x-[0.25em] gap-y-[6px]">
          <label htmlFor="inline-name" className="shrink-0">
            I am
          </label>
          <input
            id="inline-name"
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="your name"
            required
            className="min-w-[140px] max-w-[260px] flex-1 bg-transparent border-0 border-b border-[#0b0c0c]/35 focus:border-[#0b0c0c] focus:outline-none text-[#0b0c0c] placeholder:text-[var(--placeholder)] pb-[2px] transition-colors max-sm:min-w-[120px]"
          />
          <span>, and I would like to talk to you about</span>
        </div>

        {/* Line 2: full-width project input */}
        <div className="w-full pt-[4px]">
          <label htmlFor="inline-message" className="sr-only">
            Tell us about your project
          </label>
          <input
            id="inline-message"
            type="text"
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder="a project, a brand, an idea"
            className="w-full bg-transparent border-0 border-b border-[#0b0c0c]/35 focus:border-[#0b0c0c] focus:outline-none text-[#0b0c0c] placeholder:text-[var(--placeholder)] pb-[6px] transition-colors"
          />
        </div>

        {/* Line 3: Write back to me at [your email] */}
        <div className="flex flex-wrap items-baseline gap-x-[0.25em] gap-y-[6px] pt-[6px]">
          <label htmlFor="inline-email" className="shrink-0">
            Write back to me at
          </label>
          <input
            id="inline-email"
            type="email"
            value={replyEmail}
            onChange={(e) => setReplyEmail(e.target.value)}
            placeholder="your email"
            required
            className="min-w-[160px] max-w-[340px] flex-1 bg-transparent border-0 border-b border-[#0b0c0c]/35 focus:border-[#0b0c0c] focus:outline-none text-[#0b0c0c] placeholder:text-[var(--placeholder)] pb-[2px] transition-colors max-sm:min-w-[140px]"
          />
        </div>
      </div>

      {status === "error" && feedback && (
        <p className="mt-[16px] mb-0 text-[14px] text-red-600">{feedback}</p>
      )}

      {/* Action row: sharp black Send button + Or email */}
      <div className="flex flex-wrap items-center gap-[20px] mt-[40px] max-sm:mt-[28px]">
        <button
          type="submit"
          disabled={status === "submitting"}
          className="px-[36px] py-[15px] bg-[#0b0c0c] text-white text-[16px] font-medium rounded-full hover:bg-[#1f2022] active:scale-[0.98] transition-all disabled:opacity-50 cursor-pointer max-sm:w-full"
        >
          {status === "submitting" ? "Sending..." : "Send"}
        </button>

        <span className="text-[14px] text-[var(--text)]">
          Or email{" "}
          <a
            href={`mailto:${email}`}
            className="text-[#0b0c0c] font-medium underline underline-offset-4 hover:opacity-70 transition-opacity"
          >
            {email}
          </a>
        </span>
      </div>
    </form>
  );
}
