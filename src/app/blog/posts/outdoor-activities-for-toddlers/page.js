import Image from "next/image";
import Link from "next/link";

import styles from "../posts.module.css";
import WaveBottom from "../../../components/waveBottom";
import WaveTop from "../../../components/waveTop";
import PostHighlights from "../postHighlight";
import OrganicButton from "../../../components/organicButton";

const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL || "https://nisfornatureplay.com";
const path = "/blog/posts/outdoor-activities-for-toddlers";
const pageUrl = `${siteUrl}${path}`;
const title = "12 Easy Outdoor Activities for Toddlers With Simple Materials";
const description =
  "Try 12 easy outdoor activities for toddlers using water, shadows, movement, and everyday materials, with simple ways to adapt play to your child.";

// Replace the shared placeholder with the approved article-specific image.
const featuredImage = "/watercolor-two.png";

export const metadata = {
  title: "12 Easy Outdoor Activities for Toddlers | Nature Play",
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

export default function OutdoorActivitiesForToddlersPost() {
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
                "Outdoor activities for toddlers can begin with a cup of water, a patch of shade, or something interesting happening in a tree. You do not need to turn the backyard into a miniature activity center before heading outside."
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
                "Start with one invitation and see what your child does with it. Repeating the same action, watching quietly, or wandering over to investigate something else can all be part of the experience."
              }
            </p>

            <p>
              {
                "These outdoor sensory play activities work in a backyard or another suitable outdoor space where you can stay close and supervise. Choose materials for your child's stage, especially if they still put objects in their mouth. Skip small loose items, unknown plants, sharp objects, and anything damaged. Keep water play within arm's reach and empty containers afterward."
              }
            </p>

            <h2>{"1. Paint with water"}</h2>

            <p>
              {
                "Offer a large brush and a small amount of water. Let your toddler brush a suitable outdoor surface and watch the wet marks change as they dry."
              }
            </p>

            <p>
              {
                "Try a broad brush with an easy-to-grip handle. Keep the painting away from steps and walking routes that could become slippery. If your child would rather watch you make a mark first, start there."
              }
            </p>

            <h2>{"2. Water a plant together"}</h2>

            <p>
              {
                "Partially fill a small watering can so it is manageable to carry. Show your child one plant that needs watering, then help them aim at the soil."
              }
            </p>

            <p>
              {
                "You may need to share the weight or guide the handle. Keep the job small enough that the plant gets what it needs without becoming the unfortunate recipient of seventeen refills."
              }
            </p>

            <h2>{"3. Follow a shadow"}</h2>

            <p>
              {
                "Find your shadows on level ground. Move a hand, take a step, or lift an arm and notice what changes."
              }
            </p>

            <p>
              {
                "This activity needs no supplies and can last as long as your toddler is interested. Avoid looking directly at the sun; the interesting part is on the ground."
              }
            </p>

            <h2>{"4. Wash a large outdoor toy"}</h2>

            <p>
              {
                "Set out a washable toy, a damp cloth, and a small amount of clean water. Your child can wipe wheels, seats, and other reachable surfaces while you stay beside them."
              }
            </p>

            <p>
              {
                "Choose a toy with no small removable parts and skip cleaning chemicals. A cloth also offers a way to participate without putting hands directly into water."
              }
            </p>

            <h2>{"5. Deliver soft toys"}</h2>

            <p>
              {
                "Place two baskets a short distance apart on a clear, level route. Invite your toddler to move a few large, lightweight soft toys from one to the other."
              }
            </p>

            <p>
              {
                "Keep the load small and the destination easy to see. Children can carry, push a suitable toy trolley with supervision, or hand items to you from a seated position."
              }
            </p>

            <h2>{"6. Listen from a blanket"}</h2>

            <p>
              {
                "Sit together in a comfortable spot and listen. You might hear leaves, a bird, footsteps, or a vehicle in the distance."
              }
            </p>

            <p>
              {
                "Name one sound and wait. Your toddler does not have to identify it correctly or sit still for several minutes. A brief shared pause is enough."
              }
            </p>

            <h2>{"7. Explore a leaf while it is still growing"}</h2>

            <p>
              {
                "Choose a plant you have confirmed is child-safe to approach and touch. Look at the leaf's shape, watch it move, or gently feel its surface if your child wants to."
              }
            </p>

            <p>
              {
                "Keep plants out of mouths and avoid pulling leaves from unfamiliar plants. Looking closely is a complete activity on its own."
              }
            </p>

            <h2>{"8. Pour between two cups"}</h2>

            <p>
              {
                "Offer two sturdy, toddler-safe cups and a little water in a stable shallow tray. Demonstrate pouring once, then let your child experiment while you remain within arm's reach."
              }
            </p>

            <p>
              {
                "Use a manageable amount of water and expect spills. Put the tray at a comfortable height and keep the surrounding surface from becoming slippery. Empty everything when you finish."
              }
            </p>

            <h2>{"9. Watch bubbles move"}</h2>

            <p>
              {
                "Have an adult blow bubbles over clear, level ground. Your toddler can watch, point, reach, or follow at their own pace."
              }
            </p>

            <p>
              {
                "Keep the solution and wand with the adult, away from mouths and eyes. Choose a spot away from steps, traffic, and surfaces made slippery by drips."
              }
            </p>

            <h2>{"10. Make marks in clean sand"}</h2>

            <p>
              {
                "Use a maintained sand play area or a stable container of clean sand. Offer a large scoop or tool suited to your child's age and show how it makes a line or a hollow."
              }
            </p>

            <p>
              {
                "For children who mouth materials or dislike the texture, choose another activity. Wash hands afterward and protect the sand from animals between play sessions."
              }
            </p>

            <p>
              {
                'Note: if you\'re purchasing sand for this activity, read the label. Often "play sand" that you can purchase in bags from the hardware store contains silica, a known carcinogen, and not safe for your child to interact with. Purchase clean construction sand instead.'
              }
            </p>

            <h2>{"11. Take a noticing walk"}</h2>

            <p>
              {
                "Choose one thing to look for on a short, supervised walk: moving leaves, round shapes, or patches of shade. You can point out discoveries without collecting them."
              }
            </p>

            <p>
              {
                "This works especially well when you have no outdoor space at home. Let your toddler's pace shape the experience, even when most of the noticing happens before you have left the first tree."
              }
            </p>

            <h2>{"12. Give a toy an outdoor picnic"}</h2>

            <p>
              {
                "Bring a large washable toy and a small blanket outside. Offer sturdy, empty cups or other age-appropriate pretend-play items and let your child decide what happens next."
              }
            </p>

            <p>
              {
                "Keep pretend ingredients separate from real food. There is no need to add berries, pebbles, or other small objects to make the activity feel more natural. Being outside already supplies the changing light, air, and sounds."
              }
            </p>

            <h2>{"Adapt outdoor sensory play to the child in front of you"}</h2>

            <p>
              {
                "If your toddler moves away from an activity, notice what might be uncomfortable. The ground may be hot, the area noisy, or the material unfamiliar. Offer shade, a different position, a tool, or another option."
              }
            </p>

            <p>
              {
                "Some children prefer to watch before joining. Others want to repeat pouring long after you expected to move on. You can keep the invitation simple and follow their interest without requiring a particular result."
              }
            </p>

            <h2>{"Choose one easy activity to repeat"}</h2>

            <p>
              {
                "For screen-free outdoor time, convenience matters. Keep a brush, a washable cloth, and a couple of sturdy cups where you can find them. A familiar activity that takes two minutes to set up is easier to return to on a busy day."
              }
            </p>

            <p>
              {
                "Pay attention to what your child enjoys and what makes participation easier. Those observations can also help you decide which features belong in a future "
              }
              <Link href="/blog/posts/sensory-garden-ideas-for-kids">
                backyard play space
              </Link>
              {"."}
            </p>
            <div className={styles.listenBox}>
              <h2>{"Explore more nature play with Jena"}</h2>
              <p>
                {
                  "For more guidance on sensory experiences and nature play at home, explore Jena's Nature Play for the 7 Senses ebook. You can find it with the other digital resources from N Is for Nature Play."
                }
              </p>
              <OrganicButton
                variant="green"
                href="/e-books-and-courses"
                fontSize={"2rem"}
              >
                {"Explore Nature Play for the 7 Senses"} {">"}
              </OrganicButton>
            </div>
          </div>
        </section>
      </article>
      <PostHighlights />
    </main>
  );
}
