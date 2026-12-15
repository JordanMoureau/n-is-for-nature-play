import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import styles from "../posts.module.css";
import WaveBottom from "@/app/components/waveBottom";
import WaveTop from "@/app/components/waveTop";
import PostHighlights from "../postHighlight";

const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL || "https://nisfornatureplay.com").replace(/\/$/, "");
const path = "/blog/posts/screen-free-backyard-activities-kids";
const pageUrl = `${siteUrl}${path}`;
const title = "9 Screen-Free Backyard Activities for Kids That Don't Need a Big Setup";
const description = "Try nine screen-free backyard activities for kids, from pretend shops to shadow tracing, with simple setups that leave room for independent ideas.";
// Existing illustration; replace with an article-specific image when available.
const image = "/watercolor-two.png";

export const metadata: Metadata = {
  title: "9 Screen-Free Backyard Activities for Kids",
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
            <p className={styles.heroIntro}>Sometimes the hardest part of screen-free time is the first few minutes. The screen is off, everyone is looking at you, and apparently you have been appointed Director of Afternoon Entertainment.</p>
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
            <p>A simple outdoor invitation can give children somewhere to begin. Put out a few materials, offer a starting point, and leave room for the activity to become theirs.</p>
            <p>These screen-free backyard activities for kids are aimed at preschool and early elementary ages. Choose materials and supervision for the children taking part, particularly when younger siblings are nearby. You can adapt many of the ideas to a patio or another permitted outdoor space.</p>
            <h2>1. Open a backyard shop</h2>
            <p>Set out a low table or a clear work surface with a few sturdy containers. Children can decide whether they are opening a garden shop, a pretend bakery, or a repair station.</p>
            <p>Suitable large loose parts can become the stock. Paper signs and drawn money add another layer for children who enjoy writing or counting.</p>
            <p>Ask one practical question, such as, "Where will the customers stand?" Then let the business model take its inevitable turn toward selling invisible soup.</p>
            <p>Keep pretend ingredients separate from actual food, and avoid small natural objects when children may mouth them.</p>
            <h2>2. Build a route for a toy</h2>
            <p>Invite children to make a ground-level route for a large toy vehicle using suitable blocks or other stable materials. It could include a parking place, a bridge to test, or a destination.</p>
            <p>Let the first attempt be imperfect. When a vehicle gets stuck, children have a reason to change the route.</p>
            <p>Use a tray or tabletop if ground access is uncomfortable. Keep the route away from household walkways so the project can continue without everyone stepping over it.</p>
            <h2>3. Make a shadow drawing</h2>
            <p>On a dry, suitable paving surface, trace the shadow of a stationary object with washable sidewalk chalk. Return later and compare where the shadow falls.</p>
            <p>Children can predict whether it will move, draw a second outline, or invent a picture from the first shape.</p>
            <p>Keep attention on the ground rather than looking toward the sun. If you do not have a suitable chalk surface, use paper and a safe object placed beside it.</p>
            <h2>4. Create a tiny outdoor museum</h2>
            <p>Give children a tray or designated display spot. Invite them to choose a theme: interesting shapes, signs of the season, or things they noticed in the yard.</p>
            <p>The exhibits can include drawings and photographs as well as safe found objects. There is no need to pick living plants or collect creatures.</p>
            <p>Let children provide labels or give a tour. A museum featuring one excellent leaf and an extremely long explanation is still a museum.</p>
            <h2>5. Try a leaf-moving challenge</h2>
            <p>Place a large fallen leaf on a clear surface and ask, "Can you move it without touching it with your hands?"</p>
            <p>Offer a piece of stiff paper to use as a fan. Children can adjust their angle, distance, and effort, then try a different leaf.</p>
            <p>Keep the challenge playful rather than timed. Younger children may simply enjoy making something move; older children may invent a route or compare methods. Avoid situations where materials could blow into a road or somewhere difficult to retrieve.</p>
            <h2>6. Set up a pretend campsite</h2>
            <p>Use a blanket and a few appropriate outdoor supplies to establish a daytime camp. Children might organize sleeping spaces for toys, draw a map, or invent a packing list.</p>
            <p>You can skip the tent entirely. A clear area with a blanket provides enough of a boundary to begin.</p>
            <p>If using a play shelter, follow its instructions, keep it ventilated, and supervise appropriately. Avoid improvised overhead structures, cords, or enclosed spaces that introduce unnecessary hazards. This is pretend camping; no fire is needed.</p>
            <h2>7. Make a picture that can change</h2>
            <p>Offer a broad surface and a small selection of suitable materials for arranging. Children can make a pattern, a creature, or an abstract design.</p>
            <p>Then invite a change: "What happens if you turn that part around?" They may accept the invitation or decide the picture is finished.</p>
            <p>Unlike a glued craft, the arrangement can be rebuilt many times. A photo preserves it if that matters to the child. Use large reusable items or paper shapes when natural loose parts are unsuitable.</p>
            <h2>8. Give the garden a useful job crew</h2>
            <p>Choose one real task that fits the children's abilities: watering a plant with help, wiping outdoor furniture with water, or returning play supplies to their storage places.</p>
            <p>Make the task specific and manageable. "Let's water these two containers" gives a clearer starting point than "Go help in the garden."</p>
            <p>Provide lightweight tools and keep chemicals and sharp equipment out of the activity. Some children may turn the job into a game; others enjoy having a genuine responsibility with an obvious result.</p>
            <h2>9. Invent a backyard story trail</h2>
            <p>Choose three accessible spots in the yard. Invite children to decide what happens at each one: perhaps the planter is a castle, the chair is a boat, and the tree is where someone left a mysterious message.</p>
            <p>Travel the route together and let the story change. Children can add drawn signs, bring a large toy character, or tell the story while someone else moves through it.</p>
            <p>Keep the route clear and avoid climbing on furniture or garden features not intended for play. A seated storyteller can direct the adventure just as much as someone walking the route.</p>
            <h2>Make it easier to start next time</h2>
            <p>Keep a small set of frequently used supplies together: sturdy containers, paper, washable chalk, and a few suitable building materials. Choose items that are easy to check, clean, and put away.</p>
            <p>Offer one activity at a time. A yard full of options can leave children unsure where to begin, while a single work surface with a few materials gives them a clearer invitation.</p>
            <p>You can join for the first few minutes, then let your involvement change according to your children's ages and supervision needs. Stepping back from directing the play does not mean leaving children unsupervised.</p>
            <h2>What if they say they're bored?</h2>
            <p>You do not have to replace the activity immediately. Acknowledge that getting started can be difficult, then offer a small choice: "Would you like to build the toy route or help me set up the shop?"</p>
            <p>If neither appeals, look at the conditions. Children may be hungry, tired, uncomfortable, or simply interested in something else. Screen-free play is easier to return to when every attempt does not have to become a long, successful session.</p>
            <p>Keep the activities they enjoy and repeat them. A familiar shop or story trail can develop over several afternoons without needing a fresh theme.</p>
            <h2>Explore the sensory possibilities in everyday play</h2>
            <p>For more ways to connect outdoor experiences with sensory play, explore <Link href="/e-books-and-courses">Nature Play for the 8 Senses</Link> by Jena at N Is for Nature Play.</p>
            <p>It is a starting point for parents who want to look more closely at the play opportunities they can offer at home and build on what their children already enjoy.</p>
          </div>
        </section>
      </article>
      <PostHighlights />
    </main>
  );
}
