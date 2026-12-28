import type { Metadata } from "next";
import { generatePageMetadata } from "@/lib/metadata";
import PageHero from "@/components/sections/PageHero";
import Section from "@/components/ui/Section";
import { Award, HeartHandshake } from "lucide-react";
 
export const metadata: Metadata = generatePageMetadata({
  title: "2027 Legacy of Hope Giving Campaign",
  description:
    "Become part of the legacy. Help Park City Initiative reach its $75,000 goal to expand the One Stop Shop Community Market in Bridgeport, CT.",
  path: "/legacy-of-hope",
});
 
const ZEFFY_FORM = "legacy-of-hope-giving-campaign-2";
const ZEFFY_URL = `https://www.zeffy.com/en-US/donation-form/${ZEFFY_FORM}`;
 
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
        <div className="mx-auto max-w-6xl">
          <h2 className="text-center font-heading text-3xl font-semibold text-brand-purple">
            Watch: A Legacy of Hope
          </h2>
          <div className="mt-6 grid grid-cols-1 items-center gap-6 lg:grid-cols-2 lg:gap-8">
            <div className="aspect-video w-full overflow-hidden rounded-2xl shadow-lg">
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
            <div className="min-w-0 rounded-2xl bg-brand-purple p-6 text-center text-white shadow-xl">
              <h3 className="text-sm font-semibold uppercase tracking-[0.25em] text-brand-gold-light">
                Our Goal
              </h3>
              <p className="mt-2 font-heading text-5xl font-bold">$75,000</p>
              <p className="mt-2 text-white/85">Help us reach our goal of empowering families!</p>
              <p className="mt-4 leading-relaxed text-white/85">
                For 27 years, Park City Initiative has served Bridgeport one meal, one child, and one
                block at a time. Through the <strong>2027 Legacy of Hope</strong> giving campaign, we
                are expanding and maximizing our One Stop Shop Community Market, bringing food, health,
                education, and family support together under one roof.
              </p>
            </div>
          </div>
          <div className="mt-6 text-center">
            <a
              href="#pledge"
              className="inline-block rounded-full bg-brand-gold px-8 py-3 font-semibold text-brand-purple shadow-md transition hover:bg-brand-gold-light"
            >
              Choose Your Gift
            </a>
          </div>
        </div>
      </Section>
 
      <Section background="cream" padding="sm" id="give" className="scroll-mt-20">
        <div className="mx-auto grid max-w-3xl grid-cols-1 gap-5">
          <div
            id="pledge"
            className="flex min-w-0 scroll-mt-24 flex-col rounded-2xl bg-white p-6 shadow-md"
          >
            <HeartHandshake className="mx-auto h-8 w-8 text-brand-gold" aria-hidden="true" />
            <h2 className="mt-3 text-center font-heading text-3xl font-semibold text-brand-purple">
              Choose Your Gift
            </h2>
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
          <div className="flex min-w-0 flex-col gap-4 rounded-2xl bg-white p-6 shadow-md sm:flex-row">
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
          <div className="flex min-w-0 flex-col rounded-2xl bg-white p-6 text-center shadow-md">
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
          <p className="mx-auto mb-5 max-w-2xl text-lg italic leading-relaxed text-brand-charcoal">
            Your gift, whatever the amount, becomes part of something bigger. It helps put food on a
            table, opens doors to opportunity, supports a child&apos;s future, and strengthens an
            entire community.
          </p>
          <a
            href="#pledge"
            className="mb-5 inline-block rounded-full bg-brand-gold-light px-8 py-3 font-semibold text-brand-purple shadow-md transition hover:bg-brand-gold lg:hidden"
          >
            Choose Your Gift
          </a>
          <p className="font-heading text-2xl text-brand-gold-dark">Thank you, and God bless you!</p>
        </div>
      </Section>
    </>
  );
}
 
