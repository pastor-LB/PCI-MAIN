import type { Metadata } from "next";
import { generatePageMetadata } from "@/lib/metadata";
import { SITE } from "@/lib/constants";
import Breadcrumbs from "@/components/ui/Breadcrumbs";
import PageHero from "@/components/sections/PageHero";
import Section from "@/components/ui/Section";
import FeedbackForm from "@/components/forms/FeedbackForm";

export const metadata: Metadata = generatePageMetadata({
  title: "Share Your Feedback | Park City Initiative",
  description:
    "Tell us about your visit to the Bishop Jean Williams Community Market or any Park City Initiative program. Your feedback helps us serve Bridgeport better.",
  path: "/feedback",
});

const breadcrumbItems = [
  { name: "Home", href: "/" },
  { name: "Share Your Feedback", href: "/feedback" },
];

export default function FeedbackPage() {
  return (
    <>
      <PageHero
        title="How Did We Do?"
        subtitle="Your feedback helps us make the Community Market and all of our programs better for every neighbor."
      />
      <Breadcrumbs items={breadcrumbItems} />

      <Section background="white">
        <div className="mx-auto max-w-2xl">
          <FeedbackForm />
          <p className="mt-8 text-center text-sm text-brand-gray">
            Need help or want to talk with someone? Call us at{" "}
            <a href={`tel:${SITE.phoneDisplay}`} className="font-semibold text-brand-purple">
              {SITE.phoneDisplay}
            </a>
            .
          </p>
        </div>
      </Section>
    </>
  );
}
