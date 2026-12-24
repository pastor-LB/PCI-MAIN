import type { Metadata } from "next";
import Link from "next/link";
import { generatePageMetadata } from "@/lib/metadata";
import { breadcrumbSchema } from "@/lib/schema";
import { SITE } from "@/lib/constants";
import Breadcrumbs from "@/components/ui/Breadcrumbs";
import PageHero from "@/components/sections/PageHero";
import Section from "@/components/ui/Section";
 
export const metadata: Metadata = generatePageMetadata({
  title: "News & Stories — Community Updates",
  description:
    "Latest news, volunteer spotlights, community stories, and impact updates from Park City Initiative in Bridgeport, CT.",
  path: "/news",
});
 
const breadcrumbItems = [
  { name: "Home", href: "/" },
  { name: "News & Stories", href: "/news" },
];
 
const APPRECIATION_VIDEO_ID = "5j8rR75ZL0s";
 
const newsArticles = [
  {
    slug: "volunteer-spotlight-diane-chappell",
    title: "Volunteer Spotlight: Diane Chappell Keeps Our Garden Growing",
    category: "Volunteer Spotlights",
    date: "December 23, 2026",
    excerpt:
      "With a passion for gardening, Diane plants, weeds, and harvests so families at our pantry can take home farm-fresh vegetables.",
    image: "/images/news/diane-chappell-garden.jpg",
    imagePosition: "center 15%",
  },
  {
    slug: "volunteer-spotlight-june-2026",
    title: "Volunteer Spotlight: Building Community One Shift at a Time",
    category: "Volunteer Spotlights",
    date: "June 23, 2026",
    excerpt:
      "Meet one of our dedicated volunteers and learn how they're making a difference in Bridgeport's food pantry.",
    image: "/images/news/volunteer-spotlight.jpg",
    imagePosition: "center 20%",
  },
  {
    slug: "kidz-academy-summer-2026",
    title: "Park City Kidz Afterschool and Summer Camp Programs: Where Learning Meets Growth",
    category: "Program Updates",
    date: "June 15, 2026",
    excerpt:
      "As the year begins, our Park City Kidz Afterschool and Summer Camp programs welcome 200+ children into life-skills training and mentorship programs.",
    image: "/images/news/park-city-kidz-update.jpg",
    imagePosition: "center 55%",
  },
  {
    slug: "one-million-meals-milestone",
    title: "One Million Meals: Reflecting on 27 Years of Impact",
    category: "Impact Reports",
    date: "June 1, 2026",
    excerpt:
      "What began twenty-seven years ago with a simple request to help feed families in need has grown into a powerful mission of hope, compassion, and community impact.",
    image: "/images/news/one-million-meals.jpg",
    imagePosition: "center 45%",
  },
];
 
export default function NewsPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            breadcrumbSchema(breadcrumbItems.map((i) => ({ name: i.name, url: `${SITE.url}${i.href}` })))
          ),
        }}
      />
      <PageHero title="News & Stories" />
      <Breadcrumbs items={breadcrumbItems} />
 
      <Section background="cream" padding="sm" id="volunteer-appreciation" className="scroll-mt-20">
        <div className="mx-auto grid max-w-4xl items-center gap-8 md:grid-cols-[320px_1fr] md:gap-12">
          <div className="mx-auto aspect-[9/16] w-full max-w-[320px] overflow-hidden rounded-2xl bg-brand-purple shadow-xl">
            <iframe
              title="2026 Volunteer Appreciation video"
              src={`https://www.youtube-nocookie.com/embed/${APPRECIATION_VIDEO_ID}?rel=0`}
              className="h-full w-full"
              style={{ border: 0 }}
              allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              referrerPolicy="strict-origin-when-cross-origin"
              allowFullScreen
            />
          </div>
          <div className="text-center md:text-left">
            <h2 className="font-heading text-3xl font-semibold text-brand-purple sm:text-4xl">
              2026 Volunteer Appreciation
            </h2>
            <p className="mt-4 text-lg leading-relaxed text-brand-charcoal">
              To every volunteer who gave their time to Park City Initiative this year: thank you. You
              help us serve Bridgeport one meal, one child, and one block at a time.
            </p>
            <Link
              href="/volunteer"
              className="mt-6 inline-block rounded-full bg-brand-gold-light px-8 py-3 font-semibold text-brand-purple shadow-md transition hover:bg-brand-gold"
            >
              Become a Volunteer
            </Link>
          </div>
        </div>
      </Section>
 
      <Section background="white">
        <div className="mb-10">
          <p className="text-lg text-brand-gray">
            Stay connected with the latest updates from Park City Initiative. Discover volunteer spotlights,
            community impact stories, program updates, and more.
          </p>
        </div>
 
        <div className="mx-auto grid max-w-7xl gap-8 md:grid-cols-2 lg:grid-cols-3">
          {newsArticles.map((article) => (
            <Link
              key={article.slug}
              href={`/news/${article.slug}`}
              className="group overflow-hidden rounded-xl shadow-md transition-shadow hover:shadow-lg"
            >
              <div className="relative h-56 overflow-hidden bg-gray-200">
                <img
                  src={article.image}
                  alt={article.title}
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  style={{ objectPosition: article.imagePosition }}
                />
              </div>
              <div className="p-6">
                <div className="mb-2 flex items-center justify-between">
                  <span className="text-xs font-bold uppercase tracking-wider text-brand-gold">
                    {article.category}
                  </span>
                  <span className="text-xs text-brand-gray">{article.date}</span>
                </div>
                <h3 className="mb-2 font-heading text-lg font-semibold text-brand-purple group-hover:text-brand-gold">
                  {article.title}
                </h3>
                <p className="text-sm text-brand-gray">{article.excerpt}</p>
                <div className="mt-4 text-sm font-semibold text-brand-gold">Read More →</div>
              </div>
            </Link>
          ))}
        </div>
      </Section>
 
      <Section background="purple" padding="md">
        <div className="flex flex-col items-center justify-center gap-6 text-center">
          <div>
            <h2 className="font-heading text-2xl font-semibold text-white">Have a Story to Share?</h2>
            <p className="mt-2 text-white/80">
              We'd love to hear from volunteers and community members about their experiences with PCI.
            </p>
          </div>
          <Link href="/contact">
            <span className="rounded-lg bg-brand-gold px-6 py-3 font-bold uppercase tracking-wide text-brand-purple-dark hover:bg-brand-gold-light transition-colors">
              Get in Touch
            </span>
          </Link>
        </div>
      </Section>
    </>
  );
}
 
