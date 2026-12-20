"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import toast from "react-hot-toast";
import { Star } from "lucide-react";
import { feedbackSchema, type FeedbackFormData } from "@/lib/validations";

const ratingLabels = ["Poor", "Fair", "Good", "Very Good", "Excellent"];

export default function FeedbackForm() {
  const [submitted, setSubmitted] = useState(false);
  const {
    register,
    handleSubmit,
    reset,
    watch,
    formState: { errors, isSubmitting },
  } = useForm<FeedbackFormData>({ resolver: zodResolver(feedbackSchema) });

  const rating = Number(watch("rating") || 0);

  async function onSubmit(data: FeedbackFormData) {
    try {
      const res = await fetch("/api/feedback", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      if (!res.ok) throw new Error("Submission failed");
      reset();
      setSubmitted(true);
    } catch {
      toast.error("Something went wrong. Please try again or call us at 203-873-0260.");
    }
  }

  const inputClass =
    "mt-1 w-full rounded-lg border border-brand-gray/30 px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-brand-gold";

  if (submitted) {
    return (
      <div className="rounded-2xl bg-brand-gray-light p-8 text-center shadow-md">
        <h3 className="font-heading text-2xl font-semibold text-brand-purple">Thank you!</h3>
        <p className="mt-3 text-brand-charcoal">
          Your feedback helps us serve our neighbors better. God bless you!
        </p>
        <button
          type="button"
          onClick={() => setSubmitted(false)}
          className="mt-6 font-semibold text-brand-purple hover:text-brand-gold"
        >
          Share more feedback →
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
      <input type="text" className="hidden" tabIndex={-1} autoComplete="off" {...register("honeypot")} />

      <fieldset>
        <legend className="text-sm font-semibold text-brand-charcoal">How was your visit?*</legend>
        <div className="mt-2 flex flex-wrap gap-2">
          {[1, 2, 3, 4, 5].map((n) => (
            <label key={n} className="cursor-pointer">
              <input
                type="radio"
                value={String(n)}
                className="peer sr-only"
                aria-label={`${n} ${n === 1 ? "star" : "stars"} — ${ratingLabels[n - 1]}`}
                {...register("rating")}
              />
              <span className="flex h-12 w-12 items-center justify-center rounded-lg border border-brand-gray/30 peer-focus-visible:ring-2 peer-focus-visible:ring-brand-gold">
                <Star
                  className={`h-7 w-7 ${n <= rating ? "fill-brand-gold text-brand-gold" : "text-brand-gray/50"}`}
                  aria-hidden="true"
                />
              </span>
            </label>
          ))}
        </div>
        <p className="mt-1 text-xs text-brand-gray">
          {rating ? ratingLabels[rating - 1] : "1 star = Poor, 5 stars = Excellent"}
        </p>
        {errors.rating ? <p className="mt-1 text-xs text-red-600">{errors.rating.message}</p> : null}
      </fieldset>

      <div>
        <label htmlFor="comment" className="text-sm font-semibold text-brand-charcoal">
          Tell us about your experience*
        </label>
        <textarea
          id="comment"
          rows={5}
          maxLength={1000}
          className={inputClass}
          aria-describedby={errors.comment ? "comment-error" : undefined}
          {...register("comment")}
        />
        {errors.comment ? (
          <p id="comment-error" className="mt-1 text-xs text-red-600">
            {errors.comment.message}
          </p>
        ) : null}
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="firstName" className="text-sm font-semibold text-brand-charcoal">
            First Name (optional)
          </label>
          <input id="firstName" className={inputClass} {...register("firstName")} />
        </div>
        <div>
          <label htmlFor="visitDate" className="text-sm font-semibold text-brand-charcoal">
            Date of Visit (optional)
          </label>
          <input id="visitDate" type="date" className={inputClass} {...register("visitDate")} />
        </div>
      </div>

      <label className="flex items-start gap-3 rounded-lg border border-brand-gray/30 p-4 text-sm text-brand-charcoal">
        <input
          type="checkbox"
          className="mt-0.5 rounded text-brand-purple focus:ring-brand-gold"
          {...register("okToShare")}
        />
        <span>
          <span className="font-semibold">Park City Initiative may share my comment</span> on its website and
          materials, with my first name only.
          <span className="mt-1 block text-xs text-brand-gray">Optional. We will never share your full name.</span>
        </span>
      </label>

      <button
        type="submit"
        disabled={isSubmitting}
        className="w-full rounded-lg bg-brand-purple px-6 py-3 font-bold uppercase tracking-wide text-white hover:bg-brand-purple-light disabled:opacity-60"
      >
        {isSubmitting ? "Sending..." : "Send Feedback"}
      </button>
    </form>
  );
}
