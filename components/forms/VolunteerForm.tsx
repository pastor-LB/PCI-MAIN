"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import toast from "react-hot-toast";
import { volunteerSchema, type VolunteerFormData } from "@/lib/validations";

const interests = [
  "Food Pantry",
  "Youth Programs",
  "Adopt-A-Block",
  "Farm Care Team",
  "Admin",
  "Special Events",
  "Professional Skills",
];

const availabilityOptions = ["Mon–Fri AM", "Mon–Fri PM", "Saturdays", "Flexible"];

export default function VolunteerForm() {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<VolunteerFormData>({ resolver: zodResolver(volunteerSchema) });

  async function onSubmit(data: VolunteerFormData) {
    try {
      const res = await fetch("/api/volunteer", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      if (!res.ok) throw new Error("Submission failed");
      toast.success("Thank you! Your volunteer application has been submitted.");
      reset();
    } catch {
      toast.error("Something went wrong. Please try again.");
    }
  }

  const inputClass =
    "mt-1 w-full rounded-lg border border-brand-gray/30 px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-brand-gold";

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
      <input type="text" className="hidden" tabIndex={-1} autoComplete="off" {...register("honeypot")} />

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="v-firstName" className="text-sm font-semibold text-brand-charcoal">
            First Name*
          </label>
          <input id="v-firstName" className={inputClass} {...register("firstName")} />
          {errors.firstName ? <p className="mt-1 text-xs text-red-600">{errors.firstName.message}</p> : null}
        </div>
        <div>
          <label htmlFor="v-lastName" className="text-sm font-semibold text-brand-charcoal">
            Last Name*
          </label>
          <input id="v-lastName" className={inputClass} {...register("lastName")} />
          {errors.lastName ? <p className="mt-1 text-xs text-red-600">{errors.lastName.message}</p> : null}
        </div>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="v-email" className="text-sm font-semibold text-brand-charcoal">
            Email*
          </label>
          <input id="v-email" type="email" className={inputClass} {...register("email")} />
          {errors.email ? <p className="mt-1 text-xs text-red-600">{errors.email.message}</p> : null}
        </div>
        <div>
          <label htmlFor="v-phone" className="text-sm font-semibold text-brand-charcoal">
            Phone*
          </label>
          <input id="v-phone" type="tel" className={inputClass} {...register("phone")} />
          {errors.phone ? <p className="mt-1 text-xs text-red-600">{errors.phone.message}</p> : null}
        </div>
      </div>

      <div>
        <label htmlFor="v-street" className="text-sm font-semibold text-brand-charcoal">
          Street Address*
        </label>
        <input id="v-street" autoComplete="address-line1" className={inputClass} {...register("street")} />
        {errors.street ? <p className="mt-1 text-xs text-red-600">{errors.street.message}</p> : null}
      </div>

      <div>
        <label htmlFor="v-street2" className="text-sm font-semibold text-brand-charcoal">
          Street Address Line 2
        </label>
        <input id="v-street2" autoComplete="address-line2" className={inputClass} {...register("street2")} />
      </div>

      <div className="grid gap-5 sm:grid-cols-3">
        <div>
          <label htmlFor="v-city" className="text-sm font-semibold text-brand-charcoal">
            City*
          </label>
          <input id="v-city" autoComplete="address-level2" className={inputClass} {...register("city")} />
          {errors.city ? <p className="mt-1 text-xs text-red-600">{errors.city.message}</p> : null}
        </div>
        <div>
          <label htmlFor="v-state" className="text-sm font-semibold text-brand-charcoal">
            State*
          </label>
          <input id="v-state" autoComplete="address-level1" className={inputClass} {...register("state")} />
          {errors.state ? <p className="mt-1 text-xs text-red-600">{errors.state.message}</p> : null}
        </div>
        <div>
          <label htmlFor="v-zip" className="text-sm font-semibold text-brand-charcoal">
            ZIP Code*
          </label>
          <input id="v-zip" inputMode="numeric" autoComplete="postal-code" className={inputClass} {...register("zip")} />
          {errors.zip ? <p className="mt-1 text-xs text-red-600">{errors.zip.message}</p> : null}
        </div>
      </div>

      <div>
        <label htmlFor="v-birthDate" className="text-sm font-semibold text-brand-charcoal">
          Birth Date*
        </label>
        <input id="v-birthDate" type="date" autoComplete="bday" className={inputClass} {...register("birthDate")} />
        {errors.birthDate ? <p className="mt-1 text-xs text-red-600">{errors.birthDate.message}</p> : null}
      </div>

      <fieldset>
        <legend className="text-sm font-semibold text-brand-charcoal">Area of Interest*</legend>
        <div className="mt-2 grid gap-2 sm:grid-cols-2">
          {interests.map((interest) => (
            <label key={interest} className="flex items-center gap-2 text-sm text-brand-gray">
              <input type="checkbox" value={interest} className="rounded text-brand-purple focus:ring-brand-gold" {...register("interests")} />
              {interest}
            </label>
          ))}
        </div>
        {errors.interests ? <p className="mt-1 text-xs text-red-600">{errors.interests.message}</p> : null}
      </fieldset>

      <fieldset>
        <legend className="text-sm font-semibold text-brand-charcoal">Availability*</legend>
        <div className="mt-2 grid gap-2 sm:grid-cols-2">
          {availabilityOptions.map((option) => (
            <label key={option} className="flex items-center gap-2 text-sm text-brand-gray">
              <input type="checkbox" value={option} className="rounded text-brand-purple focus:ring-brand-gold" {...register("availability")} />
              {option}
            </label>
          ))}
        </div>
        {errors.availability ? <p className="mt-1 text-xs text-red-600">{errors.availability.message}</p> : null}
      </fieldset>

      <fieldset>
        <legend className="text-sm font-semibold text-brand-charcoal">
          Have you volunteered with us before?*
        </legend>
        <div className="mt-2 flex gap-6">
          <label className="flex items-center gap-2 text-sm text-brand-gray">
            <input type="radio" value="yes" className="text-brand-purple focus:ring-brand-gold" {...register("volunteeredBefore")} />
            Yes
          </label>
          <label className="flex items-center gap-2 text-sm text-brand-gray">
            <input type="radio" value="no" className="text-brand-purple focus:ring-brand-gold" {...register("volunteeredBefore")} />
            No
          </label>
        </div>
        {errors.volunteeredBefore ? <p className="mt-1 text-xs text-red-600">{errors.volunteeredBefore.message}</p> : null}
      </fieldset>

      <div>
        <label htmlFor="about" className="text-sm font-semibold text-brand-charcoal">
          Tell us about yourself*
        </label>
        <textarea id="about" rows={4} maxLength={1000} className={inputClass} {...register("about")} />
        {errors.about ? <p className="mt-1 text-xs text-red-600">{errors.about.message}</p> : null}
      </div>

      <div>
        <label htmlFor="v-skills" className="text-sm font-semibold text-brand-charcoal">
          List any special skills you&apos;d like us to know about*
        </label>
        <textarea id="v-skills" rows={3} maxLength={1000} className={inputClass} {...register("skills")} />
        {errors.skills ? <p className="mt-1 text-xs text-red-600">{errors.skills.message}</p> : null}
      </div>

      <fieldset>
        <legend className="text-sm font-semibold text-brand-charcoal">Reference*</legend>
        <div className="mt-2 grid gap-5 sm:grid-cols-2">
          <div>
            <label htmlFor="v-referenceName" className="text-sm text-brand-gray">
              Name
            </label>
            <input id="v-referenceName" className={inputClass} {...register("referenceName")} />
            {errors.referenceName ? <p className="mt-1 text-xs text-red-600">{errors.referenceName.message}</p> : null}
          </div>
          <div>
            <label htmlFor="v-referencePhone" className="text-sm text-brand-gray">
              Phone Number
            </label>
            <input id="v-referencePhone" type="tel" className={inputClass} {...register("referencePhone")} />
            {errors.referencePhone ? <p className="mt-1 text-xs text-red-600">{errors.referencePhone.message}</p> : null}
          </div>
        </div>
      </fieldset>

      <fieldset>
        <legend className="text-sm font-semibold text-brand-charcoal">Emergency Contact*</legend>
        <div className="mt-2 grid gap-5 sm:grid-cols-3">
          <div>
            <label htmlFor="v-ecFirstName" className="text-sm text-brand-gray">
              First Name
            </label>
            <input id="v-ecFirstName" className={inputClass} {...register("emergencyContactFirstName")} />
            {errors.emergencyContactFirstName ? <p className="mt-1 text-xs text-red-600">{errors.emergencyContactFirstName.message}</p> : null}
          </div>
          <div>
            <label htmlFor="v-ecLastName" className="text-sm text-brand-gray">
              Last Name
            </label>
            <input id="v-ecLastName" className={inputClass} {...register("emergencyContactLastName")} />
            {errors.emergencyContactLastName ? <p className="mt-1 text-xs text-red-600">{errors.emergencyContactLastName.message}</p> : null}
          </div>
          <div>
            <label htmlFor="v-ecPhone" className="text-sm text-brand-gray">
              Phone Number
            </label>
            <input id="v-ecPhone" type="tel" className={inputClass} {...register("emergencyContactPhone")} />
            {errors.emergencyContactPhone ? <p className="mt-1 text-xs text-red-600">{errors.emergencyContactPhone.message}</p> : null}
          </div>
        </div>
      </fieldset>

      <div>
        <label htmlFor="hearAboutUs" className="text-sm font-semibold text-brand-charcoal">
          How did you hear about us?*
        </label>
        <select id="hearAboutUs" className={inputClass} {...register("hearAboutUs")}>
          <option value="">Select...</option>
          {["Social Media", "Friend or Family", "Church", "Event", "Search Engine", "Other"].map((option) => (
            <option key={option} value={option}>
              {option}
            </option>
          ))}
        </select>
        {errors.hearAboutUs ? <p className="mt-1 text-xs text-red-600">{errors.hearAboutUs.message}</p> : null}
      </div>

      <div className="rounded-lg border border-brand-gray/30 p-4">
        <p className="text-sm font-semibold text-brand-charcoal">Volunteer Release of Liability Form</p>
        <p className="mt-2 max-h-48 overflow-y-auto text-xs leading-relaxed text-brand-gray">
          In connection with my application to and any subsequent volunteer services to Park City Initiative Corp., I hereby release all such parties from any and all liability for damages of whatever kind to me, my family, heirs or associates as a result of giving such information, except that I do not release anyone who gives information that is known by such person, entity, or organization to be false, deliberately intending to harm me or any member of my family, heirs or associates.  I also authorize the procurement Park City Initiative Corp. of investigative reports and understand that they may contain information about my background, character, general reputation, personal characteristics, mode of living, any updates that may be requested for volunteer services. I understand that this information will be made available only to responsible and appropriate staff. I, the undersigned, do hereby release, forever discharge and agree to hold harmless Park City Initiative Corp., its directors, employees, volunteers from any and all liability, claims or demands for accidental personal injury, sickness or death, as well as property damage and expense, of any nature whatsoever which may be incurred by the undersigned while being involved in volunteer service with Park City Initiative Corp. I further grant the following rights to Park City Initiative Corp. permission to use and re-use, publish and re-publish, and modify or alter the image(s) taken during my volunteer service. I grant permission to use these images for editorial and/or advertising.
        </p>
        <label className="mt-3 flex items-start gap-2 text-sm text-brand-charcoal">
          <input type="checkbox" className="mt-0.5 rounded text-brand-purple focus:ring-brand-gold" {...register("agreeToRelease")} />
          <span>I have read and agree to the Volunteer Release of Liability Form above.*</span>
        </label>
        {errors.agreeToRelease ? <p className="mt-1 text-xs text-red-600">{errors.agreeToRelease.message}</p> : null}
      </div>

      <button
        type="submit"
        disabled={isSubmitting}
        className="w-full rounded-lg bg-brand-purple px-6 py-3 font-bold uppercase tracking-wide text-white hover:bg-brand-purple-light disabled:opacity-60"
      >
        {isSubmitting ? "Submitting..." : "Submit My Volunteer Application"}
      </button>
    </form>
  );
}
