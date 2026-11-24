import { ArrowUpRight } from "lucide-react";
// next/link only ships a default export.
import Link from "next/link";
import { PrintPhoto } from "~/components/print-photo";
import { SectionHeading } from "~/components/section-heading";
import { experience } from "~/config/experience";
import { siteUrl, socialLinks } from "~/config/site";
import { formatPostDate, getPosts } from "~/lib/posts";

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Hritik Singh",
  url: siteUrl,
  jobTitle: "Product-minded Developer",
  image: `${siteUrl}/avatar-v2.jpg`,
  sameAs: socialLinks.map((link) => link.href),
};

// One row per company — repeat stints live on /projects
const recentWork = experience
  .filter(
    (item, i) => experience.findIndex((e) => e.company === item.company) === i,
  )
  .slice(0, 3);

/* A short accent rule under the name — the one graphic gesture on this page */
function Squiggle() {
  return (
    <svg
      viewBox="0 0 56 4"
      className="w-14 h-1 text-accent mt-3"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M2 2 L 54 2"
        stroke="currentColor"
        strokeWidth="3"
        strokeLinecap="round"
        pathLength={128}
        className="squiggle-draw"
      />
    </svg>
  );
}

export default function Home() {
  const posts = getPosts().slice(0, 3);

  return (
    <div className="page-col mx-auto max-w-[55rem] px-6 pt-12 pb-16">
      <script
        type="application/ld+json"
        // biome-ignore lint/security/noDangerouslySetInnerHtml: static JSON-LD, no user input
        dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
      />
      {/* Hero */}
      <section className="mb-14 anim-1">
        <div className="flex flex-col-reverse gap-8 sm:flex-row sm:items-center sm:justify-between sm:gap-10">
          <div className="min-w-0">
            <h1 className="font-display text-[clamp(2.25rem,9vw,3rem)] leading-[1.05] tracking-tight text-ink">
              Hi, I’m Hritik.
            </h1>
            <Squiggle />

            <p className="mt-6 text-base sm:text-lg text-muted leading-[1.6] text-pretty">
              I’m a product-minded mobile engineer, currently making poker games
              at{" "}
              <a
                href="https://www.linkedin.com/company/baazi-games/"
                target="_blank"
                rel="noopener noreferrer"
                className="font-medium text-ink underline decoration-accent/40 decoration-1 underline-offset-4 hover:decoration-accent transition-colors"
              >
                Baazi Games
              </a>
              . Previously{" "}
              <a
                href="https://bharatpe.com"
                target="_blank"
                rel="noopener noreferrer"
                className="font-medium text-ink underline decoration-accent/40 decoration-1 underline-offset-4 hover:decoration-accent transition-colors"
              >
                BharatPe
              </a>{" "}
              and{" "}
              <a
                href="https://cars24.com"
                target="_blank"
                rel="noopener noreferrer"
                className="font-medium text-ink underline decoration-accent/40 decoration-1 underline-offset-4 hover:decoration-accent transition-colors"
              >
                Cars24
              </a>
              .
            </p>
          </div>

          <PrintPhoto />
        </div>
      </section>

      {/* Writing */}
      <section className="mb-14 anim-2">
        <SectionHeading
          title="Writing"
          action={
            <Link
              href="/blog"
              className="text-sm text-accent hover:text-ink transition-colors shrink-0"
            >
              all posts →
            </Link>
          }
        />
        <div>
          {posts.length > 0 ? (
            posts.map((post) => (
              <Link
                key={post.slug}
                href={`/blog/${post.slug}`}
                className="group flex items-center justify-between py-3 -mx-3 px-3 rounded-lg hover:bg-surface transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/60"
              >
                {/* Arrow rides after the title so dates sit flush right,
                    lined up with the Work dates below */}
                <span className="flex items-center gap-1.5 min-w-0 text-ink text-[15px]">
                  {post.title}
                  <ArrowUpRight
                    className="w-4 h-4 shrink-0 text-accent opacity-0 group-hover:opacity-100 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all"
                    aria-hidden="true"
                  />
                </span>
                {post.date && (
                  <span className="text-sm text-muted tabular-nums shrink-0 ml-4">
                    {formatPostDate(post.date, {
                      month: "short",
                      year: "numeric",
                    })}
                  </span>
                )}
              </Link>
            ))
          ) : (
            <p className="text-[15px] text-muted">Nothing published yet.</p>
          )}
        </div>
      </section>

      {/* Stack — hidden for now. To bring it back, import StackSection from
          ~/components/stack-section and render it here with className='mb-14 anim-3',
          then bump Work to anim-4. */}

      {/* Work */}
      <section className="anim-3">
        <SectionHeading
          title="Work"
          action={
            <Link
              href="/projects"
              className="text-sm text-accent hover:text-ink transition-colors shrink-0"
            >
              full history →
            </Link>
          }
        />
        <div>
          {recentWork.map((item) => (
            <a
              key={`${item.company}-${item.period}`}
              href={item.href}
              target="_blank"
              rel="noopener noreferrer"
              className="group block py-3.5 -mx-3 px-3 rounded-lg hover:bg-surface transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/60"
            >
              <div className="flex items-center justify-between gap-4">
                <div className="flex items-center gap-2.5 min-w-0">
                  <img
                    src={`/logos/${item.domain}.png`}
                    alt=""
                    width={18}
                    height={18}
                    className="rounded-full shrink-0 bg-white ring-[0.5px] ring-inset ring-black/[0.04]"
                  />
                  <span className="text-ink font-medium text-[15px]">
                    {item.company}
                  </span>
                  <span className="text-muted text-sm truncate">
                    {item.role}
                  </span>
                </div>
                <span className="text-sm text-muted tabular-nums shrink-0">
                  {item.period}
                </span>
              </div>
              <p className="mt-1.5 pl-7 text-sm text-muted leading-relaxed max-w-[60ch]">
                {item.note}
              </p>
            </a>
          ))}
        </div>
      </section>
    </div>
  );
}
