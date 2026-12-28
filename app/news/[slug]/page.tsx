import type { Metadata } from "next";
import Link from "next/link";
import { generatePageMetadata } from "@/lib/metadata";
import { SITE } from "@/lib/constants";
import Breadcrumbs from "@/components/ui/Breadcrumbs";
import Section from "@/components/ui/Section";
import Button from "@/components/ui/Button";

// News article data structure
const newsArticles: Record<
  string,
  {
    title: string;
    category: string;
    date: string;
    image: string;
    content: string;
  }
> = {
  "volunteer-spotlight-diane-chappell": {
    title: "Volunteer Spotlight: Diane Chappell Keeps Our Garden Growing",
    category: "Volunteer Spotlights",
    date: "December 23, 2026",
    image: "/images/news/diane-chappell-garden.jpg",
    content: `<p class="text-xl leading-relaxed text-brand-charcoal">Diane Chappell volunteers at the pantry, but mostly she helps oversee the beds our pantry grows at the Green Village Initiative community farm.</p>

<p>She has a passion for gardening and, most of all, for helping us with our beds at the farm. When no one is there to take care of the garden, Diane always makes sure seeds are planted, weeds are plucked, and crops are harvested.</p>

<p>Our pantry director is always happy to see her when she delivers the produce. She says it seems like just when we&rsquo;re running out, Diane shows up with enough for the families that shop at the pantry.</p>

<div class="mt-10 flex flex-col items-center gap-5 rounded-2xl bg-brand-cream p-6 text-center sm:flex-row sm:text-left">
<img src="/images/news/diane-chappell.jpg" alt="Diane Chappell" class="h-32 w-32 shrink-0 rounded-full object-cover shadow-md" />
<div>
<p class="!mt-0 font-heading text-2xl font-bold text-brand-purple">Meet Diane</p>
<p class="!mt-1">We asked Diane three questions about volunteering with PCI. Here is what she told us.</p>
</div>
</div>

<h3>How did you start volunteering with PCI?</h3>

<blockquote class="mt-4 border-l-4 border-brand-gold pl-6 font-heading text-xl italic !leading-relaxed text-brand-purple">&ldquo;Pastor Mary reached out and asked for help.&rdquo;</blockquote>

<h3>What keeps you coming back?</h3>

<blockquote class="mt-4 border-l-4 border-brand-gold pl-6 font-heading text-xl italic !leading-relaxed text-brand-purple">&ldquo;Grateful for the blessings of having meals on my table and the opportunity to support my community with organic farm-fresh grown vegetables.&rdquo;</blockquote>

<h3>Is there a moment you&rsquo;ll never forget?</h3>

<blockquote class="mt-4 border-l-4 border-brand-gold pl-6 font-heading text-xl italic !leading-relaxed text-brand-purple">&ldquo;Special moments for me happen every week&hellip; seeing how many families the Bishop Jean Williams Community Market feeds on a weekly basis, and the annual Thanksgiving Holiday Baskets we give out every year.&rdquo;</blockquote>

<p class="!mt-10 font-semibold text-brand-purple">Thank you, Diane, for all you grow for our community!</p>`,
  },
  "volunteer-spotlight-june-2026": {
    title: "Volunteer Spotlight: Building Community One Shift at a Time",
    category: "Volunteer Spotlights",
    date: "December 2026",
    image: "/images/news/volunteer-spotlight.jpg",
    content: `<p>Meet two of our dedicated volunteers who served at the annual Thanksgiving Box of Love giveaway. Their commitment to our mission demonstrates the heart of our community.</p>

<p>Every week, volunteers like these make a direct impact on the lives of families and seniors across Bridgeport. From sorting and packing nutritious food to connecting people with resources, volunteers are the backbone of everything we do.</p>

<h3>What motivates you to volunteer?</h3>

<p><strong>Kayla:</strong> "I’ve always loved helping people and seeing how even the smallest act of kindness can change someone’s day, week, or even their life. Being able to come together and provide a Thanksgiving meal, knowing it could lift a weight off someone’s shoulders, was such a heartwarming experience. What may seem like a little help to us could mean the world to someone else, and I’m grateful that God allowed us to be a part of that."</p>

<p><strong>Sakiya:</strong> "I love volunteering at the food pantry because it gives me the opportunity to intentionally serve others in my community. Every day, we pass thousands of people we may never get the chance to meet, but behind every car and every home is a real person and a real family with their own story. Knowing that I can make even a small difference in a stranger’s life is something I truly value. I learned the importance of serving others through the food pantry when I was just 10 years old, and I feel blessed to still be able to give back in any capacity. Whether it’s a meaningful conversation or simply a brief moment of helping someone, I’m grateful for every opportunity to serve."</p>

<p>If you're interested in joining our volunteer community, we'd love to meet you. Visit our volunteer page to learn about current opportunities and the difference you can make.</p>`,
  },
  "kidz-academy-summer-2026": {
    title: "Park City Kidz Afterschool and Summer Camp Programs: Where Learning Meets Growth",
    category: "Program Updates",
    date: "June 15, 2026",
    image: "/images/news/park-city-kidz-update.jpg",
    content: `<p class="text-xl leading-relaxed text-brand-charcoal">As the year begins, our Park City Kidz Afterschool and Summer Camp programs welcome <strong class="text-brand-purple">200+ children</strong> into life-skills training and mentorship programs.</p>

<section class="mt-12 overflow-hidden rounded-2xl border border-brand-gold/30 bg-brand-cream shadow-sm">
<div class="bg-brand-gold px-6 py-5 sm:px-8">
<p class="!mt-0 text-xs font-bold uppercase tracking-[0.25em] text-brand-purple-dark">Park City Kidz Mobile</p>
<h2 class="mt-1 font-heading text-3xl font-bold text-white sm:text-4xl">Spring &amp; Fall</h2>
<p class="!mt-1 font-heading text-lg italic text-brand-purple-dark">Taking Hope and Opportunity into the Neighborhood</p>
</div>
<div class="px-6 py-6 sm:px-8">
<div class="flex flex-wrap gap-2">
<span class="rounded-full bg-white px-3 py-1 text-sm font-semibold text-brand-purple shadow-sm">May · June · September</span>
<span class="rounded-full bg-white px-3 py-1 text-sm font-semibold text-brand-purple shadow-sm">Ages 5–12</span>
<span class="rounded-full bg-white px-3 py-1 text-sm font-semibold text-brand-purple shadow-sm">Home visits every 2 weeks</span>
</div>
<p>During the spring and fall seasons, Park City Kidz Mobile brings encouragement, opportunity, and life-skills development directly into some of Bridgeport's most underserved neighborhoods. Throughout May, June, and September, our mobile outreach team connects with children ages 5–12 through engaging, interactive lessons, games, drama, and creative activities designed to build confidence, strengthen character, encourage positive decision-making, and help children recognize their God-given potential.</p>
<p>But our commitment doesn't end with the children's activities. Every two weeks, our trained and compassionate team members make home visits to connect with participating families, build meaningful relationships, identify needs, and provide essential resources and support. By reaching beyond the mobile site experience and into the home, we are able to encourage not only the child, but the entire family.</p>
<p>Your support helps us bring more than a program into these neighborhoods. It helps us bring caring relationships, practical resources, encouragement, and opportunities for children and families to thrive. Whether through giving, volunteering, or sharing your talents, you can help us make a difference; <strong class="text-brand-purple">one child, one family, and one neighborhood at a time.</strong></p>
</div>
</section>

<section class="mt-12 overflow-hidden rounded-2xl border border-brand-purple/20 bg-brand-cream shadow-sm">
<div class="bg-brand-purple px-6 py-5 sm:px-8">
<p class="!mt-0 text-xs font-bold uppercase tracking-[0.25em] text-brand-gold-light">Overnight Summer Camp</p>
<h2 class="mt-1 font-heading text-3xl font-bold text-white sm:text-4xl">Summer</h2>
<p class="!mt-1 font-heading text-lg italic text-white/85">A Week of Adventure. A Lifetime of Memories.</p>
</div>
<div class="px-6 py-6 sm:px-8">
<div class="flex flex-wrap gap-2">
<span class="rounded-full bg-white px-3 py-1 text-sm font-semibold text-brand-purple shadow-sm">One full week</span>
<span class="rounded-full bg-white px-3 py-1 text-sm font-semibold text-brand-purple shadow-sm">Overnight camp</span>
<span class="rounded-full bg-white px-3 py-1 text-sm font-semibold text-brand-purple shadow-sm">Bus trip to Pennsylvania</span>
</div>
<p>For many children, the opportunity to experience life beyond their everyday surroundings can open the door to a world of possibilities. Each summer, Park City Initiative Corp gives children the chance to step outside the familiar, leave the city behind, board a bus to Pennsylvania, and embark on an unforgettable week of overnight summer camp.</p>
<p>For some, it may be their first time traveling away from home, exploring new surroundings, or discovering just how much they are capable of. Beyond the excitement and adventure, camp provides opportunities to build lasting friendships, develop confidence and independence, explore new interests, and create memories they will carry for years to come.</p>
<p>In a safe, nurturing, and enriching environment, children are free to laugh, learn, explore, take on new challenges, and simply enjoy being children. They return home with more than stories of a great summer experience; they return with new friendships, a greater sense of confidence, and a broader view of what is possible.</p>
<p>Your generosity helps make these experiences possible.</p>
</div>
</section>

<blockquote class="mt-12 border-l-4 border-brand-gold pl-6 font-heading text-2xl italic leading-snug text-brand-purple">Because sometimes, giving a child the opportunity to experience something beyond what they know today can change what they believe is possible tomorrow.</blockquote>`,
  },
  "one-million-meals-milestone": {
    title: "One Million Meals: Reflecting on 27 Years of Impact",
    category: "Impact Reports",
    date: "June 1, 2026",
    image: "/images/news/one-million-meals.jpg",
    content: `<p class="text-xl leading-relaxed text-brand-charcoal">What began twenty-seven years ago with a simple request to help feed families in need has grown into a powerful mission of hope, compassion, and community impact. Through the dedication of countless supporters, volunteers, and partners, more than one million meals have been distributed to Bridgeport neighbors facing food insecurity.</p>

<p>One act of compassion became a lasting commitment, and today, that commitment continues to change lives, <strong class="text-brand-purple">one meal and one family at a time.</strong></p>

<h3>The numbers behind the mission</h3>

<div class="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-3">
<div class="rounded-2xl bg-brand-cream p-5 text-center shadow-sm"><p class="!mt-0 font-heading text-3xl font-bold text-brand-purple">1,000,000+</p><p class="!mt-1 text-sm text-brand-gray">meals distributed annually</p></div>
<div class="rounded-2xl bg-brand-cream p-5 text-center shadow-sm"><p class="!mt-0 font-heading text-3xl font-bold text-brand-purple">5,650</p><p class="!mt-1 text-sm text-brand-gray">senior care boxes delivered yearly</p></div>
<div class="rounded-2xl bg-brand-cream p-5 text-center shadow-sm"><p class="!mt-0 font-heading text-3xl font-bold text-brand-purple">220+</p><p class="!mt-1 text-sm text-brand-gray">children in life-skills training program</p></div>
<div class="rounded-2xl bg-brand-cream p-5 text-center shadow-sm"><p class="!mt-0 font-heading text-3xl font-bold text-brand-purple">60+</p><p class="!mt-1 text-sm text-brand-gray">youth in overnight summer camp program</p></div>
<div class="rounded-2xl bg-brand-cream p-5 text-center shadow-sm"><p class="!mt-0 font-heading text-3xl font-bold text-brand-purple">220+</p><p class="!mt-1 text-sm text-brand-gray">active volunteers per year</p></div>
</div>

<h3>But numbers tell only part of the story</h3>

<p>Behind every meal is a person. Behind every care box is a senior knowing someone cares. Behind every child in our programs is a young person discovering their potential. We've watched families stabilize because they didn't have to choose between food and rent.</p>

<p>We've celebrated college acceptances from young people who came through our mentorship programs. We've impacted entire blocks through community leadership.</p>

<h3>What comes next</h3>

<p>As we celebrate this milestone, we're recommitting to our mission for the next chapter. We're deepening our community partnerships to strengthen our collective impact.</p>

<p>But we can't do this alone. Your support through volunteering, donating, or simply sharing our mission makes all the difference.</p>

<blockquote class="mt-12 border-l-4 border-brand-gold pl-6 font-heading text-2xl italic leading-snug text-brand-purple">Together, we're building Bridgeport: One Meal, One Child, One Block at a time.</blockquote>`,
  },
};

interface NewsArticlePageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata(
  props: NewsArticlePageProps
): Promise<Metadata> {
  const params = await props.params;
  const article = newsArticles[params.slug];

  if (!article) {
    return generatePageMetadata({
      title: "Article Not Found",
      description: "The article you are looking for could not be found.",
      path: `/news/${params.slug}`,
    });
  }

  return generatePageMetadata({
    title: article.title,
    description: article.title,
    path: `/news/${params.slug}`,
  });
}

export default async function NewsArticlePage(props: NewsArticlePageProps) {
  const params = await props.params;
  const article = newsArticles[params.slug];

  if (!article) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <div className="text-center">
          <h1 className="text-4xl font-bold text-brand-purple">Article Not Found</h1>
          <Link href="/news">
            <Button className="mt-6">Back to News</Button>
          </Link>
        </div>
      </div>
    );
  }

  const breadcrumbItems = [
    { name: "Home", href: "/" },
    { name: "News", href: "/news" },
    { name: article.title, href: `/news/${params.slug}` },
  ];

  return (
    <>
      <div className="bg-gradient-to-br from-brand-purple to-brand-purple-dark px-4 pt-32 pb-12 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl">
          <div className="flex flex-wrap items-center gap-3 text-sm">
            <span className="font-bold uppercase tracking-wider text-brand-gold-light">{article.category}</span>
            <span className="text-white/50" aria-hidden="true">•</span>
            <span className="text-white/80">{article.date}</span>
          </div>
          <h1 className="mt-3 font-heading text-3xl font-bold text-white sm:text-4xl lg:text-5xl">
            {article.title}
          </h1>
        </div>
      </div>

      <Breadcrumbs items={breadcrumbItems} />

      <Section background="white" padding="lg">
        <article className="mx-auto max-w-3xl">
          <img
            src={article.image}
            alt={article.title}
            className="mb-10 max-h-[32rem] w-full rounded-2xl object-cover object-[center_30%] shadow-lg"
          />

          <div
            className="text-lg leading-relaxed text-brand-gray [&_a]:text-brand-gold [&_h3]:mt-10 [&_h3]:font-heading [&_h3]:text-2xl [&_h3]:font-bold [&_h3]:text-brand-purple [&_li]:mt-1 [&_p]:mt-4 [&_strong]:font-semibold [&_ul]:mt-4 [&_ul]:list-disc [&_ul]:pl-6"
            dangerouslySetInnerHTML={{ __html: article.content }}
          />

          <div className="mt-12 border-t border-gray-200 pt-8">
            <h3 className="mb-4 font-heading text-xl font-semibold text-brand-purple">
              Make a Difference Today
            </h3>
            <div className="grid gap-4 sm:grid-cols-2">
              <Link href="/volunteer">
                <Button variant="primary" className="w-full">
                  Volunteer With Us
                </Button>
              </Link>
              <Link href="/donate">
                <Button variant="outline-purple" className="w-full">
                  Make a Donation
                </Button>
              </Link>
            </div>
          </div>
        </article>
      </Section>

      <Section background="cream">
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="mb-6 font-heading text-2xl font-semibold text-brand-purple">
            More From Our Community
          </h2>
          <Link href="/news">
            <Button variant="primary">View All News & Stories</Button>
          </Link>
        </div>
      </Section>
    </>
  );
}
