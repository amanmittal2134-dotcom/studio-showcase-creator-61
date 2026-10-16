import { createFileRoute, Link } from "@tanstack/react-router";
import { LoadGate } from "@/components/portfolio/LoadGate";
import { PageShell } from "@/components/layout/PageShell";
import { RelatedCaseStudies } from "@/components/blog/RelatedCaseStudies";
import {
  ClusterNav,
  CASE_STUDY_EXAMPLES_CLUSTER,
} from "@/components/blog/ClusterNav";
import { blogArticleHead } from "@/lib/seo";

const TITLE = "UX Case Study Examples: 10 Portfolio-Ready Studies to Learn From";
const DESCRIPTION =
  "Ten real UX case study examples across SaaS, fintech, real estate, food delivery, and hospitality, with the storytelling and structure lessons you can copy into your own portfolio.";
const PUBLISHED = "2026-06-11";

export const Route = createFileRoute("/blog/ux-case-study-examples")({
  head: () =>
    blogArticleHead({
      path: "/blog/ux-case-study-examples",
      title: TITLE,
      description: DESCRIPTION,
      datePublished: PUBLISHED,
      section: "Portfolio",
      keywords: [
        "UX case study examples",
        "UI UX portfolio examples",
        "product design case study",
        "case study inspiration",
      ],
    }),
  component: () => (
    <LoadGate>
      <ExamplesPage />
    </LoadGate>
  ),
});

type Example = {
  n: number;
  slug: string;
  title: string;
  industry: string;
  problem: string;
  lesson: string;
  read: string;
};

const EXAMPLES: Example[] = [
  {
    n: 1,
    slug: "/work/aurora",
    title: "Aurora AI, repositioning a sprawling AI toolset",
    industry: "AI · SaaS",
    problem:
      "A dense product no one could describe in a single sentence. Activation stalled because a new user couldn't tell what Aurora actually did in the first thirty seconds.",
    lesson:
      "Open with the business problem, not the deliverable. The strongest sections here are the pre-redesign screenshots sitting next to the exact metrics that moved after launch, proof, not promise.",
    read: "Positioning-led redesign · dark UI system · 12-week timeline",
  },
  {
    n: 2,
    slug: "/work/propease",
    title: "Propease, a real-estate app for four different users",
    industry: "Real Estate · Web",
    problem:
      "Buyers, renters, owners, and agents all needed the same core object, a property, but wildly different flows around it. The information architecture had to hold up across all four without turning into a menu.",
    lesson:
      "Show the research artefact that unlocked the design decision. In this case, a role-based journey map. Once a reader sees that map, the entire IA reads as inevitable, which is the effect a case study is trying to earn.",
    read: "70+ screens · role-based IA · handoff-ready components",
  },
  {
    n: 3,
    slug: "/work/orderuk",
    title: "Order.uk, a faster way to feast",
    industry: "Food Delivery · Web",
    problem:
      "A last-mile ordering flow with too many steps. Customers were bouncing between restaurant selection and checkout at a rate the analytics dashboard couldn't hide.",
    lesson:
      "Delivery case studies live or die on funnel numbers. Walk the reader through each screen in the order they'd see it, and call out what changed and why. Every screenshot earns its place by carrying a decision.",
    read: "Cart flow rebuild · courier ops · marketing site",
  },
  {
    n: 4,
    slug: "/work/fastpay",
    title: "FastPay, a consumer wallet with regulatory guardrails",
    industry: "Fintech · Mobile",
    problem:
      "A wallet that had to feel effortless while quietly enforcing KYC, transaction limits, and dispute flows. The hard part is doing the second thing without the user noticing.",
    lesson:
      "Fintech case studies live and die on trust cues. The empty states, the error copy, the confirmation screens, those are the ones users actually remember, and they're the ones a reviewer wants to see designed with care.",
    read: "Transfers · cards · trust patterns",
  },
  {
    n: 5,
    slug: "/work/visionhub",
    title: "Vision Hub, an HR dashboard that people actually open",
    industry: "SaaS · Internal Tools",
    problem:
      "An internal HR product where the data was all present but nobody could find the answer they came for. Every visit ended in an export to Excel.",
    lesson:
      "Dashboards win on hierarchy, not chart count. The write-up leads with a clear default view and the reasoning behind which metrics earned card space, a decision every dashboard has to make and few case studies talk about honestly.",
    read: "Employees · vacancies · dashboard IA",
  },
  {
    n: 6,
    slug: "/work/advatek",
    title: "Advatek, a brand-led product site for pro lighting",
    industry: "Web · Hardware",
    problem:
      "A specialist B2B audience buying professional lighting controllers, arriving at a site that read like a spec sheet with no story. Correct information, no reason to care.",
    lesson:
      "For hardware, the case study has to show the brand system carrying product photography rather than fighting it. Watch how the type and photography choices sit together across the write-up, that pairing is the whole trick.",
    read: "Brand system · product marketing · showcase",
  },
  {
    n: 7,
    slug: "/work/luxehaven",
    title: "Luxe Haven, a five-star resort booking platform",
    industry: "Hospitality · Web",
    problem:
      "A high-touch hotel brand that needed a booking flow as considered as the on-property experience. Nothing tanks a luxury brand faster than a checkout that feels like a cheap flight.",
    lesson:
      "Hospitality case studies should demonstrate restraint. The examples here lean on generous whitespace, editorial imagery, and a booking flow that never once breaks the mood. Restraint is a design decision worth writing about.",
    read: "Room detail · booking · brand storytelling",
  },
  {
    n: 8,
    slug: "/work/airshipsend",
    title: "Airship Send, one app, many services",
    industry: "Mobile · Multi-service",
    problem:
      "Food, errands, and courier bookings inside one super-app, without letting it collapse into a bento of unrelated features held together by tabs.",
    lesson:
      "Multi-service apps stand or fall on tab-level IA. The home-screen breakdown in this study shows the reasoning behind the grouping and the default state, the two questions super-apps almost always avoid answering out loud.",
    read: "Super-app IA · home screen · service switching",
  },
  {
    n: 9,
    slug: "/work/ecom",
    title: "E-commerce storefront, product detail to checkout",
    industry: "E-commerce · Web",
    problem:
      "A storefront where the product detail page was doing too much and the cart wasn't doing enough. Conversion was buried under a page that had answered every possible question except the one the user came with.",
    lesson:
      "E-commerce case studies should trace one full funnel, browse to checkout, at the screen level. Note the annotations calling out what each block on the PDP is actually there for, most PDPs can't answer that question honestly.",
    read: "PDP · cart · funnel annotations",
  },
  {
    n: 10,
    slug: "/work/snapbuzz",
    title: "Snapbuzz, a social app for creators",
    industry: "Mobile · Social",
    problem:
      "A social product where the feed, the profile, and the post composer all had to feel like one product rather than three components sharing a login.",
    lesson:
      "Social case studies should include the composer flow in detail, that's where UX effort compounds, and where most write-ups quietly skip. The state-by-state teardown here is the pattern to steal.",
    read: "Feed · profile · post composer",
  },
];

function ExamplesPage() {
  return (
    <PageShell variant="blog">
      <article className="tap-44 px-6 pt-28 pb-20 lg:pt-36">
        <div className="mx-auto max-w-3xl">
          <Link
            to="/blog"
            className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors mb-8"
          >
            <span>←</span> Back to blog
          </Link>

          <p className="text-[11px] font-bold tracking-[0.3em] uppercase text-muted-foreground">
            Portfolio · 11 min read
          </p>
          <h1 className="mt-4 text-4xl md:text-5xl lg:text-6xl font-medium tracking-tight leading-[1.05] text-balance">
            Ten shipped case studies, ten structural moves worth stealing.
          </h1>
          <p className="mt-6 text-lg md:text-xl text-muted-foreground leading-relaxed text-balance">
            Most &ldquo;UX case study examples&rdquo; round-ups link to the same handful of
            pretty mockups with no thinking behind them. This one doesn&rsquo;t. Every study below is a full write-up
            from{" "}
            <Link
              to="/work"
              className="underline decoration-accent underline-offset-4 hover:text-foreground"
            >
              this portfolio
            </Link>
            , across ten industries and three platforms, with the specific structural
            lesson you can lift into your own.
          </p>

          <div className="mt-10 rounded-2xl border border-border/60 bg-secondary/30 p-6">
            <div className="text-[10px] font-bold tracking-[0.3em] uppercase text-muted-foreground">
              Companion reads
            </div>
            <ul className="mt-3 space-y-2 text-sm">
              <li>
                <Link
                  to="/blog/how-to-write-ui-ux-case-study"
                  className="underline decoration-accent underline-offset-4 hover:text-foreground"
                >
                  How to write a UI/UX case study
                </Link>{" "}
               , the framework these examples all use.
              </li>
              <li>
                <Link
                  to="/blog/ux-case-study-template"
                  className="underline decoration-accent underline-offset-4 hover:text-foreground"
                >
                  Free Figma UX case study template
                </Link>{" "}
               , the layout file to drop your own story into.
              </li>
              <li>
                <Link
                  to="/blog/ux-portfolio-mistakes"
                  className="underline decoration-accent underline-offset-4 hover:text-foreground"
                >
                  10 UX portfolio mistakes to avoid
                </Link>{" "}
               , the shortcuts that quietly cost interviews.
              </li>
            </ul>
          </div>

          <ol className="mt-14 space-y-14">
            {EXAMPLES.map((ex) => (
              <li key={ex.slug} id={`example-${ex.n}`} className="scroll-mt-28">
                <div className="flex items-baseline gap-4">
                  <span className="text-4xl md:text-5xl font-medium tracking-tight text-muted-foreground tabular-nums">
                    {String(ex.n).padStart(2, "0")}
                  </span>
                  <div>
                    <div className="text-[10px] font-bold tracking-[0.3em] uppercase text-muted-foreground">
                      {ex.industry}
                    </div>
                    <h2 className="mt-1 text-2xl md:text-3xl font-medium tracking-tight text-foreground">
                      {ex.title}
                    </h2>
                  </div>
                </div>

                <div className="mt-5 space-y-4 text-base md:text-lg leading-relaxed text-muted-foreground">
                  <p>
                    <strong className="text-foreground font-medium">The problem, </strong>
                    {ex.problem}
                  </p>
                  <p>
                    <strong className="text-foreground font-medium">
                      What to steal for your portfolio , {" "}
                    </strong>
                    {ex.lesson}
                  </p>
                </div>

                <div className="mt-5 flex flex-wrap items-center gap-4">
                  <Link
                    to={ex.slug}
                    className="inline-flex items-center gap-2 rounded-full bg-foreground px-5 py-2.5 text-sm font-medium text-background hover:bg-foreground/90 transition-colors"
                  >
                    Read case study <span aria-hidden>→</span>
                  </Link>
                  <span className="text-xs text-muted-foreground">{ex.read}</span>
                </div>
              </li>
            ))}
          </ol>

          <section className="mt-20 rounded-2xl border border-border/60 p-8">
            <h2 className="text-2xl md:text-3xl font-medium tracking-tight text-foreground">
              Want the whole set in one place?
            </h2>
            <p className="mt-3 text-base md:text-lg text-muted-foreground leading-relaxed">
              Every case study on this site lives under{" "}
              <Link
                to="/work"
                className="underline decoration-accent underline-offset-4 hover:text-foreground"
              >
                /work
              </Link>
              , with a{" "}
              <Link
                to="/work/gallery"
                className="underline decoration-accent underline-offset-4 hover:text-foreground"
              >
                searchable gallery
              </Link>{" "}
              if you&rsquo;d rather filter by industry or platform than scroll.
            </p>
          </section>

          <RelatedCaseStudies
            heading="Start with these three"
            lead="The strongest structural examples from the list above."
            cases={[
              {
                slug: "/work/aurora",
                title: "Aurora AI, repositioning an AI platform",
                blurb:
                  "How research and IA turned a sprawling toolset into one focused SaaS experience.",
                industry: "AI · SaaS",
              },
              {
                slug: "/work/propease",
                title: "Propease, four users, one property object",
                blurb:
                  "Role-based journeys, IA, and a component library shipped in six sprints.",
                industry: "Real Estate · Web",
              },
              {
                slug: "/work/orderuk",
                title: "Order.uk, a faster way to feast",
                blurb:
                  "Rebuilding a food-delivery ordering flow to cut steps and lift completion.",
                industry: "Food Delivery · Web",
              },
            ]}
          />

          <ClusterNav
            current="/blog/ux-case-study-examples"
            nodes={CASE_STUDY_EXAMPLES_CLUSTER}
          />
        </div>
      </article>
    </PageShell>
  );
}
