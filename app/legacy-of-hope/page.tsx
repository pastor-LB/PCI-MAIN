import type { Metadata } from "next";
import { generatePageMetadata } from "@/lib/metadata";
import PageHero from "@/components/sections/PageHero";
import Section from "@/components/ui/Section";
import { Award, CalendarHeart, Gift, HeartHandshake } from "lucide-react";
 
export const metadata: Metadata = generatePageMetadata({
  title: "2027 Legacy of Hope Giving Campaign",
  description:
    "Become part of the legacy. Help Park City Initiative reach its $75,000 goal to expand the One Stop Shop Community Market in Bridgeport, CT.",
  path: "/legacy-of-hope",
});
 
const ZEFFY_FORM = "legacy-of-hope-giving-campaign-2";
const ZEFFY_URL = `https://www.zeffy.com/en-US/donation-form/${ZEFFY_FORM}`;
 
const monthly = [
  { amount: "$50", year: "$600 for the year", note: "Join the 125 Legacy Builders whose $50 monthly pledges will reach our goal. Every pledge brings us closer!" },
  { amount: "$40", year: "$480 for the year" },
  { amount: "$30", year: "$360 for the year" },
  { amount: "$20", year: "$240 for the year" },
];
 
const oneTime = ["$600", "$500", "$400", "$300"];
 
const YOUTUBE_ID = "4xBntz83rc8";
 
const impact = [
  { number: "1 Million", label: "meals distributed in 2025" },
  { number: "5,650", label: "senior care boxes in 2026" },
  { number: "670", label: "Thanksgiving Careboxes of Love in 2026" },
  { number: "220", label: "children in our Life Skills program" },
];
 
export default function LegacyOfHopePage() {
  return (
    <>
      <PageHero title="2027 Legacy of Hope" subtitle="Become part of the legacy." />
 
      <Section background="white" padding="sm">
        <div className="mx-auto max-w-3xl">
          <h2 className="text-center font-heading text-3xl font-semibold text-brand-purple">
            Watch: A Legacy of Hope
          </h2>
          <div className="mt-4 aspect-video w-full overflow-hidden rounded-2xl shadow-lg">
            <iframe
              title="Park City Initiative: A Legacy of Hope"
              src={`https://www.youtube-nocookie.com/embed/${YOUTUBE_ID}?rel=0`}
              className="h-full w-full"
              style={{ border: 0 }}
              allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              referrerPolicy="strict-origin-when-cross-origin"
              allowFullScreen
            />
          </div>
          <div className="mt-5 text-center">
            <a
              href="#give"
              className="inline-block rounded-full bg-brand-gold px-8 py-3 font-semibold text-brand-purple shadow-md transition hover:bg-brand-gold-light"
            >
              Make Your Pledge
            </a>
          </div>
        </div>
      </Section>
 
      <Section background="cream" padding="sm" id="give" className="scroll-mt-20">
        <h2 className="text-center font-heading text-3xl font-semibold text-brand-purple">
          Choose Your Gift
        </h2>
        <p className="mt-2 text-center text-brand-charcoal">
          Pick a monthly pledge or a one-time gift, then fill out the form to give.
        </p>
        <div className="mx-auto mt-6 grid grid-cols-1 items-start gap-4 lg:gap-5 md:grid-cols-2 lg:grid-cols-[1fr_1fr_1.35fr] lg:grid-rows-[auto_auto_1fr]">
          <div className="flex min-w-0 flex-col rounded-2xl bg-white p-6 shadow-md ring-2 ring-brand-gold sm:p-6">
            <CalendarHeart className="h-8 w-8 text-brand-gold" aria-hidden="true" />
            <h3 className="mt-3 font-heading text-2xl font-semibold text-brand-purple">Monthly Pledge</h3>
            <p className="text-sm text-brand-gray">For 12 months</p>
            <ul className="mt-5 space-y-3">
              {monthly.map(({ amount, year, note }) => (
                <li key={amount} className="min-w-0 rounded-xl bg-brand-cream px-4 py-3">
                  <div className="flex flex-wrap items-baseline justify-between gap-x-4">
                    <span className="font-heading text-2xl font-bold text-brand-purple">
                      {amount}
                      <span className="text-base font-normal text-brand-gray"> / month</span>
                    </span>
                    <span className="text-sm text-brand-gray">{year}</span>
                  </div>
                  {note ? <p className="mt-1 text-sm font-semibold text-brand-gold-dark">{note}</p> : null}
                </li>
              ))}
            </ul>
            <a
              href="#pledge"
              className="mt-6 block rounded-full bg-brand-gold-light px-6 py-3 text-center font-semibold text-brand-purple shadow-md transition hover:bg-brand-gold lg:hidden"
            >
              Pledge Monthly
            </a>
          </div>
          <div className="flex min-w-0 flex-col self-stretch rounded-2xl bg-white p-6 shadow-md sm:p-6">
            <Gift className="h-8 w-8 text-brand-gold" aria-hidden="true" />
            <h3 className="mt-3 font-heading text-2xl font-semibold text-brand-purple">One-Time Gift</h3>
            <p className="text-sm text-brand-gray">Give once, at any level</p>
            <div className="mt-5 grid grid-cols-2 gap-3">
              {oneTime.map((amt) => (
                <div key={amt} className="rounded-xl bg-brand-cream px-4 py-4 text-center font-heading text-2xl font-bold text-brand-purple">
                  {amt}
                </div>
              ))}
            </div>
            <p className="mt-4 text-center text-brand-charcoal">or a gift of any amount</p>
            <a
              href="#pledge"
              className="mt-6 block rounded-full bg-brand-gold-light px-6 py-3 text-center font-semibold text-brand-purple shadow-md transition hover:bg-brand-gold lg:hidden"
            >
              Give One Time
            </a>
          </div>
          <div
            id="pledge"
            className="flex min-w-0 scroll-mt-24 flex-col rounded-2xl bg-white p-6 shadow-md sm:p-6 md:col-span-2 lg:col-span-1 lg:col-start-3 self-stretch lg:row-span-3 lg:row-start-1 lg:p-6"
          >
            <HeartHandshake className="h-8 w-8 text-brand-gold" aria-hidden="true" />
            <h3 className="mt-3 font-heading text-2xl font-semibold text-brand-purple">Make Your Pledge</h3>
            <p className="text-sm text-brand-gray">
              Choose <strong>Monthly</strong> or <strong>One-time</strong>, then select your amount.
            </p>
            <div className="mt-5 overflow-hidden rounded-xl border border-brand-gray-light">
              <iframe
                title="2027 Legacy of Hope pledge form"
                src={`https://www.zeffy.com/embed/donation-form/${ZEFFY_FORM}`}
                className="block h-[660px] w-full lg:h-[620px]"
                style={{ border: 0 }}
              />
            </div>
            <p className="mt-4 text-center text-sm text-brand-gray">
              Having trouble with the form?{" "}
              <a href={ZEFFY_URL} target="_blank" rel="noopener noreferrer" className="font-semibold text-brand-purple underline">
                Open the pledge form in a new tab
              </a>
              .
            </p>
            <div className="mt-4 space-y-3 rounded-xl bg-brand-cream px-4 py-4 text-sm text-brand-charcoal">
              <p>
                Pledges and gifts are processed securely through Zeffy, so 100% of your gift goes to
                Park City Initiative. Gifts are tax-deductible to the extent allowed by law.
              </p>
              <p>
                <strong>Please note:</strong> At checkout, Zeffy will ask for an optional contribution
                to support their free platform. This contribution is <strong>not required</strong> to
                give. To skip it, choose <strong>&ldquo;Other&rdquo;</strong> in the contribution box
                and enter <strong>$0</strong>.
              </p>
            </div>
          </div>
          <div className="flex min-w-0 flex-col gap-4 rounded-2xl bg-white p-6 shadow-md sm:flex-row sm:p-6 md:col-span-2">
            <Award className="h-10 w-10 shrink-0 text-brand-gold" aria-hidden="true" />
            <div className="min-w-0">
              <h3 className="font-heading text-2xl font-semibold text-brand-purple">
                2027 Legacy of Hope Wall Plaque
              </h3>
              <p className="mt-2 text-brand-charcoal">
                With your permission, your name can also be included on our 2027 Legacy of Hope Wall
                Plaque, recognizing those who helped make this vision possible. Simply tell us on the
                pledge form how you would like your name to appear.
              </p>
            </div>
          </div>
          <div className="flex min-w-0 flex-col justify-center self-stretch rounded-2xl bg-brand-purple p-6 text-center text-white shadow-xl sm:p-6 md:col-span-2">
            <h3 className="text-sm font-semibold uppercase tracking-[0.25em] text-brand-gold-light">
              Our Goal
            </h3>
            <p className="mt-2 font-heading text-5xl font-bold">$75,000</p>
            <p className="mt-2 text-white/85">Help us reach our goal of empowering families!</p>
            <p className="mx-auto mt-5 max-w-2xl leading-relaxed text-white/85">
              For 27 years, Park City Initiative has served Bridgeport one meal, one child, and one
              block at a time. Through the <strong>2027 Legacy of Hope</strong> giving campaign, we
              are expanding and maximizing our One Stop Shop Community Market, bringing food, health,
              education, and family support together under one roof.
            </p>
            <p className="mx-auto mt-5 max-w-2xl border-t border-white/20 pt-5 text-lg italic leading-relaxed">
              Your gift, whatever the amount, becomes part of something bigger. It helps put food on
              a table, opens doors to opportunity, supports a child&apos;s future, and strengthens an
              entire community.
            </p>
          </div>
          <div className="flex min-w-0 flex-col justify-center self-stretch rounded-2xl bg-white p-6 text-center shadow-md md:col-span-2 lg:col-span-3">
            <h3 className="font-heading text-2xl font-semibold text-brand-purple">
              Help Us Continue to Provide
            </h3>
            <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-4">
              {impact.map(({ number, label }) => (
                <div key={label} className="min-w-0 rounded-xl bg-brand-cream px-3 py-4">
                  <p className="font-heading text-2xl font-bold text-brand-purple sm:text-3xl">{number}</p>
                  <p className="mt-1 text-sm text-brand-charcoal">{label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
        <div className="mt-6 text-center">
          <a
            href="#pledge"
            className="mb-5 inline-block rounded-full bg-brand-gold-light px-8 py-3 font-semibold text-brand-purple shadow-md transition hover:bg-brand-gold lg:hidden"
          >
            Make Your Pledge
          </a>
          <p className="font-heading text-2xl text-brand-gold-dark">Thank you, and God bless you!</p>
        </div>
      </Section>
    </>
  );
}
 
