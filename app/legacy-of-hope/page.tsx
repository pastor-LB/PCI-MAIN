import type { Metadata } from "next";
import { generatePageMetadata } from "@/lib/metadata";
import PageHero from "@/components/sections/PageHero";
import Section from "@/components/ui/Section";
import Button from "@/components/ui/Button";
import { Award, CalendarHeart, Gift, HeartHandshake } from "lucide-react";

export const metadata: Metadata = generatePageMetadata({
  title: "2027 Legacy of Hope Giving Campaign",
  description:
    "Become part of the legacy. Help Park City Initiative reach its $75,000 goal to expand the One Stop Shop Community Market in Bridgeport, CT.",
  path: "/legacy-of-hope",
});

const ZEFFY_FORM = "legacy-of-hope-giving-campaign-2";
const ZEFFY_URL = `https://www.zeffy.com/en-US/donation-form/${ZEFFY_FORM}`;

const options = [
  {
    icon: HeartHandshake,
    amount: "$50",
    per: "a month for 12 months",
    title: "Legacy Builder",
    text: "Become one of the 125 individuals to make a pledge of $50 a month for 12 months and help us reach our goal!",
    featured: true,
  },
  {
    icon: CalendarHeart,
    amount: "$25",
    per: "a month for 12 months",
    title: "Hope Partner",
    text: "Give a pledge of $25 a month and walk with us all year long.",
  },
  {
    icon: Gift,
    amount: "Any amount",
    per: "one-time gift",
    title: "One-Time Gift",
    text: "Give a one-time gift of any amount. Every gift counts toward our goal.",
  },
];

const services = [
  "Food Pantry",
  "Nutrition Classes",
  "Financial Literacy",
  "Neighborhood Clinic",
  "College & Career Services",
  "Mental Health Service",
  "Family Support Groups",
  "Youth Leadership Development",
  "Addiction Recovery Services",
  "Support Groups",
];

export default function LegacyOfHopePage() {
  return (
    <>
      <PageHero title="2027 Legacy of Hope" subtitle="Become part of the legacy." tall>
        <div className="mt-8">
          <Button href="#pledge" variant="gold" size="lg" rounded>
            Make My Pledge
          </Button>
        </div>
      </PageHero>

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
          <h2 className="text-center font-heading text-2xl font-semibold text-brand-purple sm:text-3xl">
            One Stop Shop Community Market
          </h2>
          <div className="mx-auto mt-3 h-1 w-20 rounded bg-brand-gold" />
          <ul className="mt-8 grid grid-cols-1 gap-x-8 gap-y-3 sm:grid-cols-2">
            {services.map((s) => (
              <li key={s} className="flex min-w-0 items-center gap-3 text-brand-charcoal">
                <span className="h-2.5 w-2.5 shrink-0 rounded-full bg-brand-gold" aria-hidden="true" />
                {s}
              </li>
            ))}
          </ul>
        </div>
      </Section>

      <Section background="cream">
        <h2 className="text-center font-heading text-3xl font-semibold text-brand-purple">
          Choose Your Gift
        </h2>
        <div className="mx-auto mt-10 grid max-w-5xl grid-cols-1 gap-6 md:grid-cols-3">
          {options.map(({ icon: Icon, amount, per, title, text, featured }) => (
            <div
              key={title}
              className={`flex min-w-0 flex-col rounded-2xl bg-white p-6 text-center shadow-md ${
                featured ? "ring-2 ring-brand-gold" : ""
              }`}
            >
              <Icon className="mx-auto h-8 w-8 text-brand-gold" aria-hidden="true" />
              <p className="mt-3 text-xs font-semibold uppercase tracking-[0.2em] text-brand-gold-dark">
                {title}
              </p>
              <p className="mt-2 font-heading text-4xl font-bold text-brand-purple">{amount}</p>
              <p className="text-sm text-brand-gray">{per}</p>
              <p className="mt-4 text-brand-charcoal">{text}</p>
            </div>
          ))}
        </div>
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
