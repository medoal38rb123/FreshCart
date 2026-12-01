"use client";

import { useState, type FormEvent } from "react";
import { createProductReview, getProductReviews } from "../../app/(home)/ProductDetails/ProductDetails.api";
import type { Review } from "../../app/(home)/ProductDetails/ProductDetails.interface";
import { getBackendToken } from "@/src/lib/auth";

type ProductReviewsProps = { productId: string; initialReviews: Review[]; fallbackAverage: number; fallbackCount: number };

function Star({ filled = true, size = "h-4 w-4" }: { filled?: boolean; size?: string }) {
  return <svg aria-hidden="true" viewBox="0 0 20 20" className={`${size} ${filled ? "fill-amber-400 text-amber-400" : "fill-none text-amber-400"}`}><path stroke="currentColor" strokeWidth="1.5" d="m10 1.8 2.5 5.1 5.7.8-4.1 4 .97 5.7L10 14.7l-5.1 2.7.97-5.7-4.1-4 5.7-.8L10 1.8Z" /></svg>;
}

function formatDate(date: string) {
  const parsed = new Date(date);
  return Number.isNaN(parsed.getTime()) ? "" : parsed.toLocaleDateString("en", { year: "numeric", month: "short", day: "numeric" });
}

export default function ProductReviews({ productId, initialReviews, fallbackAverage, fallbackCount }: ProductReviewsProps) {
  const [reviews, setReviews] = useState(initialReviews);
  const [body, setBody] = useState("");
  const [rating, setRating] = useState(0);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const [successMessage, setSuccessMessage] = useState("");
  const average = reviews.length ? reviews.reduce((sum, review) => sum + review.rating, 0) / reviews.length : fallbackAverage;
  const reviewCount = reviews.length || fallbackCount;
  const ratingCounts = [5, 4, 3, 2, 1].map((value) => reviews.filter((review) => Math.round(review.rating) === value).length);

  async function submitReview(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setErrorMessage("");
    setSuccessMessage("");
    if (!body.trim()) { setErrorMessage("Write a few words about this product."); return; }
    if (!rating) { setErrorMessage("Choose a rating from 1 to 5 stars."); return; }

    setIsSubmitting(true);
    try {
      const token = (await getBackendToken()) || "";
      await createProductReview(productId, body.trim(), rating, token);
      setSuccessMessage("Your review was submitted successfully.");
      setBody("");
      setRating(0);
      try { setReviews(await getProductReviews(productId)); } catch { /* Keep the current list if it cannot be refreshed. */ }
    } catch (error) {
      setErrorMessage(error instanceof Error ? error.message : "Unable to submit your review.");
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <div>
      <div className="grid gap-6 p-5 sm:grid-cols-[150px_minmax(0,1fr)] sm:gap-8 sm:p-7">
        <div className="flex flex-col items-center justify-center text-center">
          <p className="text-5xl font-bold text-[#18273a]">{average.toFixed(1)}</p>
          <div className="mt-2 flex" aria-label={`${average.toFixed(1)} out of 5 stars`}>{[1, 2, 3, 4, 5].map((star) => <Star key={star} filled={star <= Math.round(average)} />)}</div>
          <p className="mt-2 text-sm text-[#7b8794]">Based on {reviewCount} reviews</p>
        </div>
        <div className="space-y-3 self-center">
          {[5, 4, 3, 2, 1].map((value, index) => {
            const percentage = reviews.length ? Math.round((ratingCounts[index] / reviews.length) * 100) : 0;
            return <div key={value} className="grid grid-cols-[42px_minmax(0,1fr)_38px] items-center gap-3 text-sm text-[#7b8794]">
              <span>{value} star</span><div role="progressbar" aria-label={`${value} star reviews`} aria-valuenow={percentage} aria-valuemin={0} aria-valuemax={100} className="h-2.5 overflow-hidden rounded-full bg-[#e6e8eb]"><div className="h-full rounded-full bg-amber-400" style={{ width: `${percentage}%` }} /></div><span className="text-right">{percentage}%</span>
            </div>;
          })}
        </div>
      </div>

      <div className="border-t border-[#e8ebee] p-5 sm:p-7">
        {reviews.length ? <div className="space-y-5">
          {reviews.map((review) => <article key={review._id} className="border-b border-[#edf0f2] pb-5 last:border-0 last:pb-0">
            <div className="flex flex-wrap items-center justify-between gap-2"><h3 className="font-semibold text-[#29384a]">{review.user?.name || "Customer"}</h3><time dateTime={review.createdAt} className="text-xs text-[#8a929c]">{formatDate(review.createdAt)}</time></div>
            <div className="mt-2 flex" aria-label={`${review.rating} out of 5 stars`}>{[1, 2, 3, 4, 5].map((star) => <Star key={star} filled={star <= review.rating} />)}</div>
            <p className="mt-3 text-sm leading-6 text-[#697586]">{review.review}</p>
          </article>)}
        </div> : <div className="flex min-h-32 flex-col items-center justify-center text-center">
          <svg aria-hidden="true" viewBox="0 0 24 24" className="h-10 w-10 fill-[#d1d5db]"><path d="m12 2 3.1 6.3 6.9 1-5 4.9 1.2 6.9L12 17.8l-6.2 3.3L7 14.2 2 9.3l6.9-1L12 2Z" /></svg>
          <p className="mt-3 text-sm text-[#7b8794]">Customer reviews will be displayed here.</p>
        </div>}
      </div>

      <form onSubmit={submitReview} className="border-t border-[#e8ebee] p-5 sm:p-7">
        <h3 className="text-base font-bold text-[#263548]">Write a Review</h3>
        <fieldset className="mt-4">
          <legend className="text-sm font-medium text-[#536174]">Your rating</legend>
          <div className="mt-2 flex items-center gap-1">
            {[1, 2, 3, 4, 5].map((value) => <button key={value} type="button" onClick={() => setRating(value)} aria-label={`${value} star${value === 1 ? "" : "s"}`} aria-pressed={rating === value} className="rounded p-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-green-600"><Star filled={value <= rating} size="h-6 w-6" /></button>)}
          </div>
        </fieldset>
        <label className="mt-4 block text-sm font-medium text-[#536174]">Your review
          <textarea value={body} onChange={(event) => setBody(event.target.value)} rows={3} maxLength={2000} placeholder="Share your experience with this product" className="mt-2 w-full resize-y rounded-xl border border-[#e3e8ed] px-4 py-3 text-sm text-[#29384a] outline-none placeholder:text-[#a2abb7] focus:border-[#10ae58] focus:ring-2 focus:ring-green-100" />
        </label>
        {errorMessage && <p role="alert" className="mt-3 rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-700">{errorMessage}</p>}
        {successMessage && <p role="status" className="mt-3 rounded-lg border border-green-200 bg-green-50 px-3 py-2 text-sm text-green-800">{successMessage}</p>}
        <button type="submit" disabled={isSubmitting} className="mt-4 rounded-lg bg-[#10a957] px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-[#078e47] disabled:cursor-wait disabled:opacity-60">{isSubmitting ? "Submitting..." : "Submit Review"}</button>
      </form>
    </div>
  );
}
