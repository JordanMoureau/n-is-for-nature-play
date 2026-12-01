import Image from "next/image";
import Link from "next/link";

import styles from "../posts.module.css";
import WaveBottom from "../../../components/waveBottom";
import WaveTop from "../../../components/waveTop";
import PostHighlights from "../postHighlight";
import OrganicButton from "../../../components/organicButton";

const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL || "https://nisfornatureplay.com";
const path = "/blog/posts/sensory-garden-ideas-for-kids";
const pageUrl = `${siteUrl}${path}`;
const title = "10 Sensory Garden Ideas for Kids That Invite Everyday Play";
const description =
  "Explore 10 sensory garden ideas for kids, with practical ways to add texture, scent, movement, and quiet spaces to a backyard or preschool garden.";

// Replace the shared placeholder with the approved article-specific image.
const featuredImage = "/watercolor-two.png";

export const metadata = {
  title: "10 Sensory Garden Ideas for Kids | N Is for Nature Play",
  description,
  alternates: { canonical: path },
  openGraph: { title, description, url: pageUrl, type: "article" },
  twitter: { title, description },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "BlogPosting",
      "@id": `${pageUrl}#article`,
      headline: title,
      description,
      mainEntityOfPage: { "@type": "WebPage", "@id": pageUrl },
      author: { "@id": `${siteUrl}/#person` },
      publisher: { "@id": `${siteUrl}/#organization` },
      inLanguage: "en-US",
    },
    {
      "@type": "BreadcrumbList",
      "@id": `${pageUrl}#breadcrumb`,
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: siteUrl },
        {
          "@type": "ListItem",
          position: 2,
          name: "Blog",
          item: `${siteUrl}/blog`,
        },
        { "@type": "ListItem", position: 3, name: title, item: pageUrl },
      ],
    },
  ],
};

export default function SensoryGardenIdeasPost() {
  return (
    <main>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
        }}
      />
      <article>
        <header className={styles.hero}>
          <div className={styles.heroInner}>
            <Link href="/blog" className={styles.back}>
              {"<"} Back to Blog
            </Link>
            <h1>{title}</h1>
            <p className={styles.heroIntro}>
              {
                "A sensory garden for kids is an outdoor space where children can explore through their senses and movement. It can include plants, soil, water, changing textures, places to move, and somewhere to pause. You can begin with a few containers and a small patch of ground."
              }
            </p>
          </div>
        </header>
        <section className={styles.heroWave}>
          <WaveBottom wave="#f7f6f2" spacer="#338e74" />
        </section>
        <section className={styles.featured}>
          <div className={styles.featuredInner}>
            <Image
              src={featuredImage}
              alt=""
              width={1200}
              height={850}
              priority
            />
          </div>
        </section>
        <section className={styles.heroWave}>
          <WaveTop wave="#338e74" spacer="#f7f6f2" />
        </section>
        <section className={styles.article}>
          <div className={styles.articleInner}>
            <p>
              {
                "The most useful sensory garden ideas for kids give children something to do. A garden becomes a play space when there is room to investigate a leaf, carry a watering can, follow a path, or sit and watch the afternoon shadows."
              }
            </p>

            <p>
              {
                "Before you choose plants or buy materials, watch how your child uses the space you already have. Where do they stop? What do they touch? Where do they go when they want a little distance from everyone else? Those observations give your garden a starting point."
              }
            </p>

            <h2>{"1. Put plants within reach"}</h2>

            <p>
              {
                "Bring some of the planting to children's level. A container beside a seat or a reachable planter gives children a closer view of stems, leaves, and new growth. Leave enough room to approach comfortably, including room for mobility equipment where needed."
              }
            </p>

            <p>
              {
                "Choose plants suited to your climate and the children using the space. Check the exact species for toxicity, thorns, irritating sap, and other hazards before planting. An attractive plant is not automatically a good choice for a play garden."
              }
            </p>

            <h2>{"2. Create a scent stop"}</h2>

            <p>
              {
                "Set aside a small area for suitable aromatic plants. Invite children to notice a scent without requiring them to touch or smell anything. Some will lean closer; others will prefer a little distance."
              }
            </p>

            <p>
              {
                "Keep stronger scents away from the garden's quiet seating area. A sensory play garden should offer choices about how much sensation children encounter."
              }
            </p>

            <h2>{"3. Leave a place to dig"}</h2>

            <p>
              {
                "Give children an obvious patch where digging is welcome. Use clean soil appropriate for play, check for animal waste and debris, and provide sturdy child-sized tools. Keep this patch separate from plants that need their roots left alone."
              }
            </p>

            <p>
              {
                "An empty pot, a scoop, and a place to move soil can be enough to begin. Leave space nearby to set tools down, and make handwashing part of the routine."
              }
            </p>

            <h2>{"4. Add a simple watering station"}</h2>

            <p>
              {
                "A small watering can turns garden care into something children can participate in. Show them which plants need water and where to refill with adult help."
              }
            </p>

            <p>
              {
                "Place supplies where spills will drain without making a busy walkway slippery. Empty containers after use and supervise water play closely. The station should be easy for adults to maintain as well as easy for children to use."
              }
            </p>

            <h2>{"5. Make a texture comparison spot"}</h2>

            <p>
              {
                "Bring together a few suitable surfaces: a smooth planter, a broad leaf, a piece of securely fixed bark, or a sturdy wooden seat. Children can explore with their hands or look closely without touching."
              }
            </p>

            <p>
              {
                "You do not need to turn the whole pathway into a texture obstacle course. Keep the main route firm, stable, and accessible, with optional experiences alongside it."
              }
            </p>

            <h2>{"6. Give the garden a small journey"}</h2>

            <p>
              {
                "A short path can connect the digging patch, planting area, and a place to sit. Curves can make the route interesting, but adults still need clear sightlines."
              }
            </p>

            <p>
              Related reading:{" "}
              <Link href="/blog/posts/outdoor-classroom-design-early-childhood">
                outdoor classroom design for early childhood
              </Link>
              .
            </p>

            <p>
              {
                "In a small backyard nature play area, the journey might simply go around a planter. Leave enough space for children to pass each other without stepping into beds or colliding with watering cans."
              }
            </p>

            <h2>{"7. Include something to watch"}</h2>

            <p>
              {
                "Choose a place where children can notice leaves moving, rain collecting on a surface, or shadows crossing the ground. A seat facing a familiar tree can become an observation spot throughout the year."
              }
            </p>

            <p>
              {
                'Ask, "What looks different today?" Then give children time to find their own answer. The garden supplies new details without needing a new activity every visit.'
              }
            </p>

            <h2>{"8. Protect a quieter corner"}</h2>

            <p>
              {
                "Put a small seat in comfortable shade, away from the busiest route. Check shade at the times children will actually use the garden; a sheltered morning spot may be hot by afternoon."
              }
            </p>

            <p>
              {
                "Keep the corner visible to supervising adults. Avoid packing it with decorations, wind chimes, and strong fragrances. Sometimes the most useful feature is space to sit without another invitation competing for attention."
              }
            </p>

            <h2>{"9. Leave room for pretend play"}</h2>

            <p>
              {
                "A low work surface beside the garden can become a pretend shop, a sorting table, or a place to arrange suitable fallen leaves. Provide materials matched to children's ages, especially when children still mouth objects."
              }
            </p>

            <p>
              {
                "Allow the purpose to change. Today it may be a garden café. Tomorrow it may be where every watering can gets parked."
              }
            </p>

            <h2>{"10. Make caring for the space part of play"}</h2>

            <p>
              {
                "Keep a few manageable jobs available: watering with help, collecting tools, or checking whether a new leaf has opened. Children can return to these routines without completing a formal lesson."
              }
            </p>

            <p>
              {
                "Plan storage and maintenance from the beginning. A garden is easier to use when adults can find supplies, check materials, and put everything away without a major cleanup project."
              }
            </p>

            <h2>{"How to start a sensory garden on a small budget"}</h2>

            <p>
              {
                "Choose one planting feature, one place for hands-on exploration, and one place to rest. Use what the site already offers before adding more. Observe what children return to, then expand around those interests."
              }
            </p>

            <p>
              {
                "Not every child will enjoy every texture, smell, or activity. Offer tools for children who prefer not to touch soil, and allow watching to count as participation. The goal is a space with several comfortable ways to join in."
              }
            </p>
            <div className={styles.listenBox}>
              <h2>{"Get help planning your sensory garden"}</h2>
              <p>
                {
                  "If you have the space but are unsure how to arrange it, explore nature play design with Jena at N Is for Nature Play. Share who will use the garden, what is already there, and what you want children to be able to do. That gives the design conversation a practical place to begin."
                }
              </p>
              <OrganicButton
                variant="green"
                href="/design-a-space"
                fontSize={"2rem"}
              >
                {"Explore nature play design with Jena"} {">"}
              </OrganicButton>
            </div>
          </div>
        </section>
      </article>
      <PostHighlights />
    </main>
  );
}
