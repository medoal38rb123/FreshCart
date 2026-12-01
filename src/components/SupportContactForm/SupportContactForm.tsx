"use client";

import type { FormEvent } from "react";
import { useState } from "react";
import { Headphone, Send2 } from "iconsax-reactjs";

export default function SupportContactForm() {
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    event.currentTarget.reset();
    setSubmitted(true);
  }

  return (
    <section className="rounded-2xl border border-slate-100 bg-white p-5 shadow-sm sm:p-7" aria-labelledby="message-heading">
      <div className="mb-6 flex items-center gap-3">
        <span className="grid size-11 place-items-center rounded-xl bg-green-50 text-green-600" aria-hidden="true"><Headphone size={22} variant="Bold" /></span>
        <div>
          <h2 id="message-heading" className="text-xl font-bold text-slate-900">Send us a Message</h2>
          <p className="text-sm text-slate-500">Fill out the form and we&apos;ll get back to you</p>
        </div>
      </div>

      {submitted && (
        <div role="status" aria-live="polite" className="mb-5 rounded-xl border border-green-200 bg-green-50 px-4 py-3 text-sm text-green-800">
          <p className="font-semibold">Message sent successfully!</p>
          <p className="mt-1">We&apos;ll get back to you as soon as possible.</p>
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="grid gap-4 sm:grid-cols-2">
          <label className="block text-sm font-medium text-slate-700">
            Full Name
            <input name="name" type="text" autoComplete="name" placeholder="John Doe" required className="mt-2 w-full rounded-xl border border-slate-200 px-4 py-3 font-normal text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-green-500 focus:ring-2 focus:ring-green-100" />
          </label>
          <label className="block text-sm font-medium text-slate-700">
            Email Address
            <input name="email" type="email" autoComplete="email" placeholder="john@example.com" required className="mt-2 w-full rounded-xl border border-slate-200 px-4 py-3 font-normal text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-green-500 focus:ring-2 focus:ring-green-100" />
          </label>
        </div>
        <label className="block text-sm font-medium text-slate-700">
          Subject
          <select name="subject" required defaultValue="" className="mt-2 w-full rounded-xl border border-slate-200 bg-white px-4 py-3 font-normal text-slate-700 outline-none transition focus:border-green-500 focus:ring-2 focus:ring-green-100">
            <option value="" disabled>Select a subject</option>
            <option value="general-inquiry">General Inquiry</option>
            <option value="order-support">Order Support</option>
            <option value="shipping-question">Shipping Question</option>
            <option value="returns">Returns & Refunds</option>
            <option value="product-information">Product Information</option>
            <option value="feedback-suggestions">Feedback &amp; Suggestions</option>
            <option value="other">Other</option>
          </select>
        </label>
        <label className="block text-sm font-medium text-slate-700">
          Message
          <textarea name="message" rows={5} placeholder="How can we help you?" required className="mt-2 w-full resize-y rounded-xl border border-slate-200 px-4 py-3 font-normal text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-green-500 focus:ring-2 focus:ring-green-100" />
        </label>
        <button type="submit" className="inline-flex items-center justify-center gap-2 rounded-xl bg-green-600 px-6 py-3 font-semibold text-white shadow-sm transition hover:bg-green-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-green-600">
          <Send2 size={18} variant="Bold" aria-hidden="true" /> Send Message
        </button>
      </form>
    </section>
  );
}
