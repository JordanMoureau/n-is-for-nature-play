import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import styles from "../posts.module.css";
import WaveBottom from "@/app/components/waveBottom";
import WaveTop from "@/app/components/waveTop";
import PostHighlights from "../postHighlight";

const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL || "https://nisfornatureplay.com").replace(/\/$/, "");
const path = "/blog/posts/backyard-nature-play-area";
const pageUrl = `${siteUrl}${path}`;
const title = "How to Create a Backyard Nature Play Area Your Kids Will Actually Use";
const description = "Create a backyard nature play area with room to dig, build, imagine, and rest. Learn how to plan the layout and choose what to add first.";
// Existing illustration; replace with an article-specific image when available.
const image = "/watercolor-two.png";

export const metadata: Metadata = {
  title: "How to Create a Backyard Nature Play Area",
  description,
  alternates: { canonical: pageUrl },
  openGraph: { title, description, url: pageUrl, type: "article", images: [{ url: `${siteUrl}${image}` }] },
  twitter: { card: "summary_large_image", title, description, images: [`${siteUrl}${image}`] },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    { "@type": "BlogPosting", "@id": `${pageUrl}#article`, headline: title, description,
      image: `${siteUrl}${image}`, mainEntityOfPage: { "@type": "WebPage", "@id": pageUrl },
      author: { "@id": `${siteUrl}/#person` }, publisher: { "@id": `${siteUrl}/#organization` }, inLanguage: "en-US" },
    { "@type": "BreadcrumbList", "@id": `${pageUrl}#breadcrumb`, itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: siteUrl },
      { "@type": "ListItem", position: 2, name: "Blog", item: `${siteUrl}/blog` },
      { "@type": "ListItem", position: 3, name: title, item: pageUrl },
    ] },
  ],
};

export default function ArticlePost() {
  return (
    <main>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
      <article>
        <header className={styles.hero}>
          <div className={styles.heroInner}>
            <Link href="/blog" className={styles.back}>{"<"} Back to Blog</Link>
            <h1>{title}</h1>
            <p className={styles.heroIntro}>A backyard nature play area gives children places to dig, build, explore, pretend, and spend time with the living world around them. It might fill one corner of the yard or connect several small spaces. Its usefulness comes from what children can do there and how easily those activities fit into everyday life.</p>
          </div>
        </header>
        <section className={styles.heroWave}><WaveBottom wave="#f7f6f2" spacer="#338e74" /></section>
        <section className={styles.featured}>
          <div className={styles.featuredInner}>
            <Image src={image} alt="" width={1200} height={850} priority />
          </div>
        </section>
        <section className={styles.heroWave}><WaveTop wave="#338e74" spacer="#f7f6f2" /></section>
        <section className={styles.article}>
          <div className={styles.articleInner}>
            <p>Before you order a mud kitchen or start moving dirt, spend a little time watching the yard in use. The spot you pictured as a reading nook may be the favorite route for running laps. The neglected corner beside the planting bed might already be a very important construction site.</p>
            <p>Those details are the beginning of a design that belongs to your family.</p>
            <h2>Start with the play you want to make possible.</h2>
            <p>Write down three things your children regularly try to do outside. Perhaps they gather materials, carry water, and invent games. Perhaps they prefer moving around, examining tiny details, and finding somewhere to sit and read a book with you.</p>
            <p>Use those actions to guide your decisions. A child who loves transporting things may benefit from a clear route between two work areas. A child who builds elaborate pretend worlds may need a space or a surface where projects can stay for a while.</p>
            <p>Leave room for interests to change. Children can use a simple work surface in many ways, while a feature with one fixed purpose may become less useful as their play develops.</p>
            <h2>Read the yard before changing it</h2>
            <p>Look at sunlight and shade during the hours your children are usually outdoors. Notice where rainwater collects, which surfaces get hot, and where you can comfortably supervise.</p>
            <p>Check the practical details, too. Where will muddy tools go? How will children wash their hands? Can supplies stay outside, or will you carry them in each day?</p>
            <p>Preserve clear access to gates, utilities, and household routes. Always check underground utility locations before digging (Contact 811, "Call Before You Dig"). For larger changes involving drainage, structures, or substantial earthwork, get qualified site-specific guidance.</p>
            <p>A workable backyard nature play area should fit the whole household's lifestyle. You still need somewhere to walk the dog, move a wheelbarrow, or carry the groceries without stepping through a mud-filled creation.</p>
            <h2>Choose a few complementary places to play</h2>
            <h2>Begin with two or three features that work together. Here is one possible starting arrangement:</h2>
            <p>A digging patch beside a work surface gives children somewhere to scoop, fill, arrange, and pretend. A clear route to a nearby storage spot lets them collect and return supplies. A shaded seat gives an adult somewhere to join in and a child somewhere to pause.</p>
            <p>Each part has a purpose, but none needs an elaborate structure.</p>
            <p>For a different family, the starting point might be an open movement area, a reachable planter, and a comfortable observation spot. Choose around the children and the site instead of trying to include every nature play feature at once.</p>
            <h2>Make room for materials that can move</h2>
            <p>Loose parts are materials children can move and combine in different ways. In a backyard, these might include suitable large wooden pieces, sturdy containers, scoops, and fabric brought out for supervised play.</p>
            <p>Select materials for your children's ages and abilities. Small objects are unsuitable for children who still mouth things. Check wood for splinters and exposed fasteners, and avoid unknown plants or materials with uncertain treatments.</p>
            <p>Offer a manageable selection. Several useful containers and a few good building pieces are easier to use and store than an overflowing collection.</p>
            <p>Watch what happens when a material changes location. A bowl may travel from the digging area to a pretend shop. If that movement is part of the play, give it a clear route rather than repeatedly asking children to keep every object in its original zone.</p>
            <h2>Connect the spaces thoughtfully</h2>
            <p>Layout affects how children use even a small yard. Put messy activities where spills and soil are manageable. Keep active routes away from children who are working on the ground.</p>
            <p>Provide a firm, stable route to the main play opportunities, with room for the children and adults who use the yard. Consider seated access to a work surface and whether materials can be reached without climbing or stretching.</p>
            <p>A pathway does not need to be decorative to be useful. Its first job is to make movement through the space comfortable and clear.</p>
            <h2>Include nature that changes</h2>
            <p>A familiar tree, a suitable planting bed, or a container garden offers something to revisit. Children can notice new leaves, fallen petals, changing shadows, or the effects of rain.</p>
            <p>Choose plants for your climate, available light, and maintenance capacity. Confirm that the particular species is appropriate around children and pets. Keep delicate planting separate from the area where digging is encouraged.</p>
            <p>It is fine to begin with one plant you can care for well. A small living feature that children know closely can become an important part of their outdoor routine.</p>
            <h2>Plan for the adult who has to maintain it</h2>
            <p>Imagine the space after a week of ordinary use. Where are the wet tools? What needs checking after rain? Which materials must come indoors?</p>
            <p>Choose storage close to the activity it supports. Empty water containers after play, maintain sand and soil areas, and inspect materials regularly. For climbing features or other installed play elements, seek appropriate design and safety guidance rather than assuming a natural material is automatically suitable.</p>
            <p>The easier the space is to maintain, the easier it is to say yes when a child asks to go outside.</p>
            <h2>Build in stages</h2>
            <p>Start with the smallest useful version of your plan. Set up a play surface and materials, or make one planting area reachable. Give children time to use it before adding the next feature.</p>
            <p>Notice what attracts sustained interest and what causes friction. If materials constantly migrate, the storage may be in the wrong place. If everyone crowds one corner, a second approach or a wider use area may help.</p>
            <p>These observations are design information. You can adjust the space as you learn more about how your family uses it.</p>
            <h2>Turn your yard into a connected play space</h2>
            <p>If you know what your children enjoy but cannot see how to bring the yard together, explore <Link href="/design-a-space">nature play design with Jena</Link> at N Is for Nature Play.</p>
            <p>Share photos of the space, the ages of the children using it, and the everyday problems you want to solve. Whether you are working with a compact corner or a larger yard, those details can guide a design conversation grounded in your family's real life.</p>
          </div>
        </section>
      </article>
      <PostHighlights />
    </main>
  );
}
