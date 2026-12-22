import type { Metadata } from "next";
import { generatePageMetadata } from "@/lib/metadata";
import PageHero from "@/components/sections/PageHero";
import Section from "@/components/ui/Section";
import { Award, CalendarHeart, Gift } from "lucide-react";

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
      <PageHero title="2027 Legacy of Hope" subtitle="Become part of the legacy." tall />

      <Section background="white">
        <div className="mx-auto max-w-3xl text-center">
          <p className="text-lg leading-relaxed text-brand-charcoal">
            For 27 years, Park City Initiative has served Bridgeport one meal, one child, and one
            block at a time. Through the <strong>2027 Legacy of Hope</strong> giving campaign, we are
            expanding and maximizing our One Stop Shop Community Market, bringing food, health,
            education, and family support together under one roof.
          </p>
          <div className="mx-auto mt-10 max-w-md rounded-2xl bg-brand-purple px-6 py-8 text-white shadow-xl">
            <p className="text-xs font-semibold uppercase tracking-[0.25em] text-brand-gold-light">
              Our Goal
            </p>
            <p className="mt-2 font-heading text-5xl font-bold">$75,000</p>
            <p className="mt-3 text-white/85">Help us reach our goal of empowering families!</p>
          </div>
        </div>
        <div className="mx-auto mt-12 max-w-4xl">
          <h2 className="text-center font-heading text-3xl font-semibold text-brand-purple">
            Watch: A Legacy of Hope
          </h2>
          <div className="mt-6 aspect-video w-full overflow-hidden rounded-2xl shadow-lg">
            <iframe
              title="Park City Initiative: A Legacy of Hope"
              src={`https://www.youtube-nocookie.com/embed/${YOUTUBE_ID}?rel=0`}
              className="h-full w-full"
              style={{ border: 0 }}
              loading="lazy"
              allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              referrerPolicy="strict-origin-when-cross-origin"
              allowFullScreen
            />
          </div>
          <div className="mt-6 text-center">
            <a
              href="#pledge"
              className="inline-block rounded-full bg-brand-gold px-8 py-3 font-semibold text-brand-purple shadow-md transition hover:bg-brand-gold-light"
            >
              Make Your Pledge
            </a>
          </div>
        </div>
      </Section>

      <Section background="purple">
        <h2 className="text-center font-heading text-3xl font-semibold">
          Help Us Continue to Provide
        </h2>
        <div className="mx-auto mt-10 grid max-w-5xl grid-cols-2 gap-4 md:grid-cols-4">
          {impact.map(({ number, label }) => (
            <div key={label} className="min-w-0 rounded-2xl bg-white px-4 py-6 text-center shadow-md">
              <p className="font-heading text-3xl font-bold text-brand-purple sm:text-4xl">{number}</p>
              <p className="mt-2 text-sm text-brand-charcoal">{label}</p>
            </div>
          ))}
        </div>
      </Section>

      <Section background="cream">
        <h2 className="text-center font-heading text-3xl font-semibold text-brand-purple">
          Choose Your Gift
        </h2>
        <div className="mx-auto mt-10 grid max-w-5xl grid-cols-1 gap-6 md:grid-cols-2">
          <div className="flex min-w-0 flex-col rounded-2xl bg-white p-6 shadow-md ring-2 ring-brand-gold sm:p-8">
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
          </div>
          <div className="flex min-w-0 flex-col rounded-2xl bg-white p-6 shadow-md sm:p-8">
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
          </div>
        </div>
        <p className="mt-6 text-center text-sm text-brand-gray">
          On the pledge form below, choose <strong>Monthly</strong> or <strong>One-time</strong>, then select your amount.
        </p>
        <p className="mx-auto mt-10 max-w-3xl text-center text-lg italic leading-relaxed text-brand-charcoal">
          Your gift, whatever the amount, becomes part of something bigger. It helps put food on a
          table, opens doors to opportunity, supports a child&apos;s future, and strengthens an
          entire community.
        </p>
      </Section>

      <Section background="purple">
        <div className="mx-auto flex max-w-3xl flex-col items-center text-center">
          <Award className="h-10 w-10 text-brand-gold-light" aria-hidden="true" />
          <h2 className="mt-4 font-heading text-3xl font-semibold">
            2027 Legacy of Hope Wall Plaque
          </h2>
          <p className="mt-4 text-lg text-white/85">
            With your permission, your name can also be included on our 2027 Legacy of Hope Wall
            Plaque, recognizing those who helped make this vision possible. Simply tell us on the
            pledge form how you would like your name to appear.
          </p>
        </div>
      </Section>

      <Section background="white" id="pledge">
        <h2 className="text-center font-heading text-3xl font-semibold text-brand-purple">
          Make Your Pledge
        </h2>
        <p className="mx-auto mt-2 max-w-2xl text-center text-sm text-brand-gray">
          Pledges and gifts are processed securely through Zeffy, so 100% of your gift goes to Park
          City Initiative. Gifts are tax-deductible to the extent allowed by law.
        </p>
        <div className="mx-auto mt-6 max-w-2xl rounded-xl border-l-4 border-brand-gold bg-brand-cream px-5 py-4 text-sm text-brand-charcoal">
          <strong>Please note:</strong> At checkout, Zeffy will ask for an optional contribution to
          support their free platform. This contribution is <strong>not required</strong> to give.
          To skip it, choose <strong>&ldquo;Other&rdquo;</strong> in the contribution box and enter{" "}
          <strong>$0</strong>.
        </div>
        <div className="mx-auto mt-8 max-w-2xl overflow-hidden rounded-2xl shadow-lg">
          <iframe
            title="2027 Legacy of Hope pledge form"
            src={`https://www.zeffy.com/embed/donation-form/${ZEFFY_FORM}`}
            width="100%"
            height="900"
            loading="lazy"
            style={{ border: 0 }}
          />
        </div>
        <p className="mt-6 text-center text-sm text-brand-gray">
          Having trouble with the form?{" "}
          <a href={ZEFFY_URL} target="_blank" rel="noopener noreferrer" className="font-semibold text-brand-purple underline">
            Open the pledge form in a new tab
          </a>
          .
        </p>
        <p className="mt-10 text-center font-heading text-2xl text-brand-gold-dark">
          Thank you, and God bless you!
        </p>
      </Section>
    </>
  );
}


const oneTime = ["$600", "$500", "$400", "$300"];

export default function LegacyOfHopePage() {
  return (
    <>
      <PageHero title="2027 Legacy of Hope" subtitle="Become part of the legacy." tall />

      <Section background="white">
        <div className="mx-auto max-w-3xl text-center">
          <p className="text-lg leading-relaxed text-brand-charcoal">
            For 27 years, Park City Initiative has served Bridgeport one meal, one child, and one
            block at a time. Through the <strong>2027 Legacy of Hope</strong> giving campaign, we are
            expanding and maximizing our One Stop Shop Community Market, bringing food, health,
            education, and family support together under one roof.
          </p>
          <div className="mx-auto mt-10 max-w-md rounded-2xl bg-brand-purple px-6 py-8 text-white shadow-xl">
            <p className="text-xs font-semibold uppercase tracking-[0.25em] text-brand-gold-light">
              Our Goal
            </p>
            <p className="mt-2 font-heading text-5xl font-bold">$75,000</p>
            <p className="mt-3 text-white/85">Help us reach our goal of empowering families!</p>
          </div>
        </div>
      </Section>

      <Section background="cream">
        <h2 className="text-center font-heading text-3xl font-semibold text-brand-purple">
          Choose Your Gift
        </h2>
        <div className="mx-auto mt-10 grid max-w-5xl grid-cols-1 gap-6 md:grid-cols-2">
          <div className="flex min-w-0 flex-col rounded-2xl bg-white p-6 shadow-md ring-2 ring-brand-gold sm:p-8">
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
          </div>
          <div className="flex min-w-0 flex-col rounded-2xl bg-white p-6 shadow-md sm:p-8">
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
          </div>
        </div>
        <p className="mt-6 text-center text-sm text-brand-gray">
          On the pledge form below, choose <strong>Monthly</strong> or <strong>One-time</strong>, then select your amount.
        </p>
        <p className="mx-auto mt-10 max-w-3xl text-center text-lg italic leading-relaxed text-brand-charcoal">
          Your gift, whatever the amount, becomes part of something bigger. It helps put food on a
          table, opens doors to opportunity, supports a child&apos;s future, and strengthens an
          entire community.
        </p>
      </Section>

      <Section background="purple">
        <div className="mx-auto flex max-w-3xl flex-col items-center text-center">
          <Award className="h-10 w-10 text-brand-gold-light" aria-hidden="true" />
          <h2 className="mt-4 font-heading text-3xl font-semibold">
            2027 Legacy of Hope Wall Plaque
          </h2>
          <p className="mt-4 text-lg text-white/85">
            With your permission, your name can also be included on our 2027 Legacy of Hope Wall
            Plaque, recognizing those who helped make this vision possible. Simply tell us on the
            pledge form how you would like your name to appear.
          </p>
        </div>
      </Section>

      <Section background="white" id="pledge">
        <h2 className="text-center font-heading text-3xl font-semibold text-brand-purple">
          Make Your Pledge
        </h2>
        <p className="mx-auto mt-2 max-w-2xl text-center text-sm text-brand-gray">
          Pledges and gifts are processed securely through Zeffy, so 100% of your gift goes to Park
          City Initiative. Gifts are tax-deductible to the extent allowed by law.
        </p>
        <div className="mx-auto mt-6 max-w-2xl rounded-xl border-l-4 border-brand-gold bg-brand-cream px-5 py-4 text-sm text-brand-charcoal">
          <strong>Please note:</strong> At checkout, Zeffy will ask for an optional contribution to
          support their free platform. This contribution is <strong>not required</strong> to give.
          To skip it, choose <strong>&ldquo;Other&rdquo;</strong> in the contribution box and enter{" "}
          <strong>$0</strong>.
        </div>
        <div className="mx-auto mt-8 max-w-2xl overflow-hidden rounded-2xl shadow-lg">
          <iframe
            title="2027 Legacy of Hope pledge form"
            src={`https://www.zeffy.com/embed/donation-form/${ZEFFY_FORM}`}
            width="100%"
            height="900"
            loading="lazy"
            style={{ border: 0 }}
          />
        </div>
        <p className="mt-6 text-center text-sm text-brand-gray">
          Having trouble with the form?{" "}
          <a href={ZEFFY_URL} target="_blank" rel="noopener noreferrer" className="font-semibold text-brand-purple underline">
            Open the pledge form in a new tab
          </a>
          .
        </p>
        <p className="mt-10 text-center font-heading text-2xl text-brand-gold-dark">
          Thank you, and God bless you!
        </p>
      </Section>
    </>
  );
}
