import Image from "next/image";
import Link from "next/link";

import styles from "../posts.module.css";
import WaveBottom from "../../../components/waveBottom";
import WaveTop from "../../../components/waveTop";
import PostHighlights from "../postHighlight";
import OrganicButton from "../../../components/organicButton";

const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL || "https://nisfornatureplay.com";
const path = "/blog/posts/outdoor-classroom-design-early-childhood";
const pageUrl = `${siteUrl}${path}`;
const title = "Outdoor Classroom Design for Early Childhood: Where to Start";
const description =
  "Plan an outdoor classroom for early childhood with spaces for movement, discovery, gathering, and quiet play, plus practical layout considerations.";

// Replace the shared placeholder with the approved article-specific image.
const featuredImage = "/watercolor-two.png";

export const metadata = {
  title: "Outdoor Classroom Design for Early Childhood: A Guide",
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

export default function OutdoorClassroomDesignPost() {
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
                "An outdoor classroom can hold much more than a circle of seats. It can give children room to investigate, build, move, pretend, tend plants, and return to discoveries over time."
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
                "Outdoor classroom design for early childhood begins with a practical question: what should children be able to do here? Answer that before choosing equipment, and it becomes easier to decide which features belong, where they should go, and what can wait."
              }
            </p>

            <p>
              {
                "Whether you are adapting a preschool yard or planning a new outdoor learning environment, start with how the space will work during an ordinary day."
              }
            </p>

            <h2>{"Observe the site before drawing the layout"}</h2>

            <p>
              {
                "Visit during the hours your program will use the area. Notice sun, shade, wind, drainage, noise, and access to water. Watch where children already gather and where movement tends to bottleneck."
              }
            </p>

            <p>
              {
                "Locate entrances, exits, handwashing, storage, and the route back to toilets. A beautiful activity area may be difficult to use if every water refill requires an adult to leave the group."
              }
            </p>

            <p>
              {
                "Write down the practical constraints alongside your goals. These might include limited shade, a narrow gate, shared use, or materials that must be stored indoors each evening."
              }
            </p>

            <h2>{"Plan connected places for different kinds of play"}</h2>

            <p>
              {
                "You do not need a separate structure for every activity. Think about a few places that can serve several purposes while keeping incompatible activities apart."
              }
            </p>

            <h3>{"A gathering place"}</h3>

            <p>
              {
                "Create somewhere the group can meet for a story, a conversation, or the start of the day. Allow different seating options and enough room for children and adults to join comfortably. Include accessible space within the gathering area rather than at its edge."
              }
            </p>

            <p>
              {
                "Place this area where everyone can hear without competing with the busiest movement route. Consider whether it can also support small-group play when the class is not gathered."
              }
            </p>

            <h3>{"A movement area"}</h3>

            <p>
              {
                "Protect open space for walking, stretching, carrying, and other movement appropriate to your group. Keep fast-moving traffic away from children working on the ground."
              }
            </p>

            <p>
              {
                "If you add climbing or balancing features, plan them with qualified guidance and the safety and accessibility requirements that apply to your setting. Logs, rocks, and other natural materials still require careful placement, inspection, and maintenance."
              }
            </p>

            <h3>{"A making and investigating area"}</h3>

            <p>
              {
                "Offer a work surface and a manageable collection of suitable materials. Children might compare leaves, build with large blocks, explore clean soil, or test how water moves through an adult-supported setup."
              }
            </p>

            <p>
              {
                "Make supplies reachable and give them clear storage places. A few well-chosen materials that children can return to are easier to manage than a large collection that must be unpacked for every session."
              }
            </p>

            <h3>{"A planting area"}</h3>

            <p>
              {
                "Provide a place to observe growth and help care for plants. Containers can work when permanent beds are not possible. Consider reach, approach space, water access, plant suitability, and who will maintain the planting during school breaks."
              }
            </p>

            <p>
              {
                "Leave room for several children to participate without crowding. A bed may look generous on a plan but offer very little usable space if everyone can approach from only one narrow side."
              }
            </p>

            <p>
              Related reading:{" "}
              <Link href="/blog/posts/sensory-garden-ideas-for-kids">
                sensory garden ideas for kids
              </Link>
              .
            </p>

            <h3>{"A quieter place"}</h3>

            <p>
              {
                "Include a visible, comfortable place slightly removed from active play. Children may use it to look at a book, observe the group, or take a pause."
              }
            </p>

            <p>
              {
                "Keep it available as a choice. A quiet area should feel like a normal part of the outdoor classroom, with adult supervision and an easy route back into shared activities."
              }
            </p>

            <h2>{"Connect the areas with clear routes"}</h2>

            <p>
              {
                "Imagine the space with children, adults, tools, and unfinished projects in it. Can someone reach the planting area without walking through a construction project? Can a child using mobility equipment join peers at the work surface? Can adults see across the different areas?"
              }
            </p>

            <p>
              {
                "Keep main routes clear and choose surfaces that work for the people using them. Position storage near the relevant activity, while keeping tools and containers out of circulation paths."
              }
            </p>

            <p>
              {
                "For an existing preschool yard, moving one crowded activity away from the entrance may make a bigger practical difference than adding another feature."
              }
            </p>

            <h2>{"Let nature-based learning grow through repetition"}</h2>

            <p>
              {
                "An outdoor learning environment for preschool does not need a completely new theme every week. Familiar places give children something to revisit."
              }
            </p>

            <p>
              {
                "A group might notice a wet patch after rain, return later to compare it, and draw what changed. Another group might keep rebuilding the same loose-parts structure. Adults can supply language, ask an occasional question, and record observations without directing every step."
              }
            </p>

            <p>
              {
                "Keep the layout flexible enough for this ongoing work. A table can hold leaves one day and drawings the next. Leave some open space for interests you could not have predicted during planning."
              }
            </p>

            <h2>{"Make upkeep part of the design"}</h2>

            <p>
              {
                "Decide who will inspect materials, remove damaged items, empty water containers, care for plants, and check surfaces after weather changes. Select features your team can realistically maintain."
              }
            </p>

            <p>
              {
                "Begin with a manageable phase: usable access, comfortable gathering, storage, and a few flexible play opportunities. Observe the results before expanding. An outdoor classroom should fit the daily capacity of the adults who support it."
              }
            </p>
            <div className={styles.listenBox}>
              <h2>{"Plan your outdoor classroom with Jena"}</h2>
              <p>
                {
                  "N Is for Nature Play offers custom nature play design for schools, childcare settings, and other spaces children use. If your team has a yard full of possibilities but needs a cohesive direction, tell Jena about your site, age group, daily routines, and priorities."
                }
              </p>
              <OrganicButton
                variant="green"
                href="/design-a-space"
                fontSize={"2rem"}
              >
                {"Explore outdoor learning space design"} {">"}
              </OrganicButton>
            </div>
          </div>
        </section>
      </article>
      <PostHighlights />
    </main>
  );
}
