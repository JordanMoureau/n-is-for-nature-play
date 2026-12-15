import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import styles from "../posts.module.css";
import WaveBottom from "@/app/components/waveBottom";
import WaveTop from "@/app/components/waveTop";
import PostHighlights from "../postHighlight";

const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL || "https://nisfornatureplay.com").replace(/\/$/, "");
const path = "/blog/posts/forest-school-activities-preschoolers";
const pageUrl = `${siteUrl}${path}`;
const title = "8 Forest School Activities for Preschoolers That Leave Room for Discovery";
const description = "Explore eight forest school-inspired activities for preschoolers, with ways to follow children's interests and revisit discoveries across outdoor sessions.";
// Existing illustration; replace with an article-specific image when available.
const image = "/watercolor-two.png";

export const metadata: Metadata = {
  title: "8 Forest School Activities for Preschoolers",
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
            <p className={styles.heroIntro}>When you search for forest school activities for preschoolers, it is easy to find enough projects to fill an entire term. The harder part is leaving enough space for children to follow an unexpected question.</p>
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
            <p>A child may spend a session comparing two leaves. A group may return to a tiny building project several times. That ongoing interest can shape what you offer next.</p>
            <p>The <a href="https://forestschoolassociation.org/what-is-forest-school/">Forest School Association</a> describes Forest School as a long-term, learner-centered approach with regular sessions in a natural environment, supported risk-taking, and qualified practitioners. A collection of outdoor activities does not constitute a full Forest School program. The invitations below are forest school-inspired ideas that educators and families can adapt within their own settings.</p>
            <p>Before beginning, check your site and materials, establish clear boundaries, and plan supervision around the children taking part. Choose permitted materials that are appropriate for the group's ages. Leave unknown plants, fungi, and animal waste alone, and follow local rules about collecting natural objects.</p>
            <h2>1. Visit the same small place repeatedly</h2>
            <p>Choose an accessible tree, patch of planting, or other manageable spot to revisit. On the first visit, ask children what they notice. They might point to a hole, a fallen leaf, or a place where the ground feels different.</p>
            <p>Return without requiring a new task. Ask whether anything has changed, or simply wait to see what catches their attention.</p>
            <p>Take a photograph or record a child's words if that helps preserve the observation. Over time, the group builds a shared history with the place. Children who prefer to watch can contribute without handling any materials.</p>
            <h2>2. Sort a collection in more than one way</h2>
            <p>Offer a small selection of suitable fallen leaves or other permitted, age-appropriate materials. Invite children to arrange them however they choose.</p>
            <p>One child may organize by color. Another may make families, compare lengths, or separate objects that bend from objects that do not.</p>
            <p>Ask, "How did you decide which ones go together?" You can photograph the arrangement before the materials are returned. During a later session, offer the same collection and see whether a new system emerges.</p>
            <h2>3. Build a tiny imagined place</h2>
            <p>Use suitable loose parts to create a miniature village, garden, or animal home on the ground or at an accessible work surface. Make clear that this is a pretend place; avoid disturbing real nests or shelters.</p>
            <p>Let children determine the story. A row of leaves may become a road, a roof, or a very important fence around an invisible dinosaur.</p>
            <p>Offer help with a practical problem when requested. "What could hold that up?" leaves space for experimentation. Where projects must be dismantled, a photo can help children remember their plans next time.</p>
            <h2>4. Map the route in their own way</h2>
            <p>After exploring a short, familiar route together, invite children to represent it. They could draw, arrange large suitable objects, or explain the journey while an adult records their words.</p>
            <p>Their map may emphasize the puddle and omit the gate. That tells you which landmarks mattered to them.</p>
            <p>Return with the map and let children use it. Can they recognize the place they represented? Would they like to add something? The goal is to connect their experience with a representation, not to produce an accurate miniature site plan.</p>
            <h2>5. Investigate movement in the wind</h2>
            <p>Watch leaves or branches moving from a safe observation spot. Invite children to describe the movement with words, gestures, or drawings.</p>
            <p>If conditions allow, compare what happens to a fallen leaf placed in a sheltered spot and in a more exposed one. Children can predict, observe, and try again without needing a formal experiment sheet.</p>
            <p>Avoid outings beneath trees in hazardous wind conditions. This invitation works with a light breeze; dramatic weather is not required.</p>
            <h2>6. Create a temporary nature picture</h2>
            <p>Give children a clear surface where they can arrange suitable natural materials without glue. The picture might be a recognizable face, a repeating pattern, or a collection they enjoy looking at.</p>
            <p>Leave its meaning open. A child does not need to explain or label the finished arrangement.</p>
            <p>Photograph it if they want a record, then return materials where appropriate. At a later session, try changing the scale: a tiny arrangement at a table may become a collaborative ground picture.</p>
            <h2>7. Follow a child's question</h2>
            <p>When someone asks, "Why is this part wet?" or "Where did that leaf come from?" pause before supplying an answer.</p>
            <p>Ask what they noticed and how the group might investigate. They may compare nearby surfaces, look upward, or decide to return after a dry day. Be honest when you do not know, and help them find a reliable answer when observation alone is not enough.</p>
            <p>This invitation needs no prepared basket of supplies. It depends on leaving time in the session for an interest you did not plan.</p>
            <h2>8. Tell the story of a discovery</h2>
            <p>At the end of a visit, offer a simple prompt: "What would you tell someone who wasn't here?"</p>
            <p>Children can share a sentence, point to a place, show a drawing, or act out something that happened. Avoid requiring every child to speak to the whole group.</p>
            <p>Use those contributions when planning the next visit. If several children remember the same unfinished construction project, that may be a more useful starting point than introducing an unrelated theme.</p>
            <h2>Keep the activities flexible</h2>
            <p>Choose one or two invitations for a session and allow children to engage in different ways. A comfortable observation place, an accessible work surface, and tools for children who prefer not to touch a material can widen participation.</p>
            <p>Observe before intervening. If a group is working through a shared problem, they may need time rather than another instruction. If frustration is stopping participation, a small adjustment may be useful.</p>
            <p>Nature-based learning can grow through returning, comparing, and trying again. Familiarity gives you something to build on at the next visit.</p>
            <h2>Look more closely at the sensory side of outdoor play</h2>
            <p>If these invitations have you noticing how differently children approach outdoor experiences, explore Jena's <Link href="/e-books-and-courses">Nature Play for the 8 Senses</Link> through N Is for Nature Play.</p>
            <p>The ebook introduces children's sensory systems and nature play opportunities at home. Educators can review it as a starting resource for thinking about the experiences they offer, then adapt ideas to their own children, setting, and program requirements.</p>
          </div>
        </section>
      </article>
      <PostHighlights />
    </main>
  );
}
