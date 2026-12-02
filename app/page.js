import Link from "next/link";
import Fade from "./components/Fade";
import Testimonials from "./components/Testimonials";
import { reviews, featuredAuthors } from "./lib/reviews";
import { pageMeta } from "./lib/meta";

export const metadata = pageMeta({
  title: "Jon-Michael Kerestes | Personal Coaching on Movement, Habits, and Skill",
  description:
    "Personal coaching on movement, food habits, physical skill, and self-defense with a US Olympic Training Center athlete ’98–’00 and Air Force Academy wrestler. The approach follows your actual situation, not a predetermined program.",
  path: "/",
});

const CREDENTIALS =
  "US Olympic Training Center athlete ’98–’00 · Ranked sixth in the country in judo · Air Force Academy wrestler · Coaching since 2004";

export default function Home() {
  const videoUrl = process.env.NEXT_PUBLIC_VIDEO_URL;

  return (
    <>
      {/* SECTION 1 — first screen */}
      <section className="section-first">
        <div className="hero-grid">
          <div className="measure">
            <Fade>
              <div className="eyebrow" style={{ letterSpacing: "0.12em", lineHeight: 1.6, marginBottom: "1.75rem" }}>
                Personal coaching · Movement, habits and physical skill
              </div>
            </Fade>
            <Fade delay={80}>
              <h1 className="title serif" style={{ marginBottom: "1.75rem" }}>
                If a plan only works when you force yourself to follow it, what exactly has it solved?
              </h1>
            </Fade>
            <Fade delay={140}>
              <p className="lead" style={{ marginBottom: "1.5rem" }}>
                Wanting a result and wanting the life that produces it are different things. You may
                want to become stronger, change the way you eat, learn a physical skill, or feel
                better prepared in an unfamiliar situation.
              </p>
            </Fade>
            <Fade delay={200}>
              <p className="body-text" style={{ marginBottom: "2.25rem" }}>
                I work with you personally. We start with what you want and what happens when you
                try. I help you find the part that needs attention, decide what to change first,
                and adjust the work as we learn from your experience.
              </p>
            </Fade>
            <Fade delay={260}>
              <div style={{ display: "flex", flexWrap: "wrap", gap: "1.25rem", alignItems: "center" }}>
                <Link href="/services" className="btn">Ways to work together</Link>
                <a href="#useful-question" className="crosslink">
                  <span style={{ borderBottom: "1px solid var(--clay)", color: "var(--clay)" }}>
                    Try a practical exercise
                  </span>
                </a>
              </div>
            </Fade>
            <p className="proof hero-credentials">{CREDENTIALS}</p>
          </div>
          <img className="hero-photo" src="/jon-michael.jpg" alt="Jon-Michael Kerestes" />
        </div>
      </section>

      {/* SECTION 2 — video, only when configured */}
      {videoUrl && (
        <Fade>
          <section className="section">
            <h2 className="h2 serif measure">Watch how I think about one person&rsquo;s problem.</h2>
            <div className="embed">
              <iframe
                src={videoUrl}
                title="Watch how I think about one person's problem"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
            </div>
          </section>
        </Fade>
      )}

      {/* SECTION 3 — a useful question */}
      <Fade>
        <section className="section" id="useful-question">
          <div className="measure">
            <p className="eyebrow">Something you can use today</p>
            <h2 className="h2 serif" style={{ marginBottom: "1.25rem" }}>
              Find the part you can change.
            </h2>
            <p className="body-text" style={{ marginBottom: "1.5rem" }}>
              Choose one thing you would like to do more often or do better. Think of the last time
              you tried. Write down what you intended to do, what actually happened, and the first
              point at which you had difficulty.
            </p>
            <div className="practice-panel">
              <h3 className="practice-heading serif">What made it difficult?</h3>
              <p className="body-text">
                If you struggle to get into the starting position of a movement, try practicing the
                missing part on its own within a comfortable range. If you dread your next workout
                because the last one left you exhausted, try an easier or shorter session and see how
                you feel afterward. Each situation calls for a different change.
              </p>
              <h3 className="practice-heading serif">Change one thing and try again.</h3>
              <p className="body-text">
                Keep the rest of the situation as similar as you can. Notice what becomes easier,
                what remains difficult, and whether you want to return. Write down what you learned
                before deciding what to change next.
              </p>
            </div>
            <p className="body-text" style={{ marginTop: "1.5rem" }}>
              You have turned a general difficulty into a specific question. That is a useful place
              to begin, whether you keep working on it yourself or we look at it together.
            </p>
            <p className="crosslink" style={{ marginTop: "1.25rem" }}>
              <Link href="/apply?program=question">Apply for a paid written response to one question.</Link>
            </p>
          </div>
        </section>
      </Fade>

      {/* SECTION 4 — what working together can look like */}
      <Fade>
        <section className="section">
          <div className="measure">
            <h2 className="h2 serif" style={{ marginBottom: "1.75rem" }}>
              What working together can look like.
            </h2>
            <p className="body-text" style={{ marginBottom: "1.5rem" }}>
              Bring one specific problem for a considered response, or work with me over time through
              voice and video messages, regular private conversations, or concentrated work in person.
              The amount of guidance and structure we put in place depends on what you want and
              what would help you move toward it.
            </p>
            <p className="body-text">
              That can mean practical self-defense from the beginning, hands-on physical instruction,
              remote work by voice and video from anywhere, or private engagements arranged in your own
              city.{" "}
              <Link href="/services" className="crosslink">
                <span style={{ borderBottom: "1px solid var(--clay)", color: "var(--clay)" }}>
                  See the ways to work together.
                </span>
              </Link>
            </p>
            <p className="body-text" style={{ marginTop: "1.5rem" }}>
              New to combat sports? <Link href="/fundamentals" className="crosslink">One-hour combat fundamentals</Link>{" "}
              is an individual beginner session on stance, balance and footwork, with the format
              and fee agreed privately before you begin.
            </p>
          </div>
        </section>
      </Fade>

      {/* SECTION 4b — testimonials */}
      <Fade>
        <section className="section">
          <h2 className="h2 serif" style={{ marginBottom: "0.75rem" }}>What past clients say.</h2>
          <p className="proof" style={{ marginBottom: "1.5rem" }}>Experiences from earlier individual training and coaching.</p>
          <Testimonials reviews={reviews.filter((r) => featuredAuthors.includes(r.author))} />
          <p style={{ marginTop: "2rem" }}>
            <Link href="/reviews" className="crosslink">
              <span style={{ borderBottom: "1px solid var(--clay)", color: "var(--clay)" }}>
                Read more of what clients say.
              </span>
            </Link>
          </p>
        </section>
      </Fade>

      {/* SECTION 5 — who I am */}
      <Fade>
        <section className="section">
          <div className="measure">
            <h2 className="h2 serif" style={{ marginBottom: "1.75rem" }}>Who I am.</h2>
            <p className="body-text" style={{ marginBottom: "1.5rem" }}>
              I trained in judo as a US Olympic Training Center athlete from 1998 to 2000,
              was ranked sixth in the United States, wrestled at the Air Force Academy, and served as
              an Air Force captain. I&rsquo;ve coached since 2004. That experience has given me
              practical tools for teaching physical skill and an enduring interest in how individual
              people learn, make choices, build habits, and discover what they enjoy doing.
            </p>
            <p className="body-text">
              I bring that experience to the particular person I work with. We establish what
              matters to you and use observation, instruction, and practice to find a useful way forward.
            </p>
          </div>
        </section>
      </Fade>

      {/* SECTION 6 — a conversation can be the beginning */}
      <Fade>
        <section className="section">
          <div className="measure">
            <h2 className="h2 serif" style={{ marginBottom: "1.75rem" }}>
              A conversation can be the beginning.
            </h2>
            <p className="lead" style={{ marginBottom: "2.25rem" }}>
              Tell me what you want to do, learn, or change. If working together looks promising,
              we can discuss the right kind of help and the fee privately. There is no cost or
              obligation to apply.
            </p>
            <Link href="/apply?program=not-sure" className="btn">Tell me what brings you here</Link>
            <p className="crosslink" style={{ marginTop: "2rem" }}>
              Also: <Link href="/self-defense">self-defense, from zero.</Link>
            </p>
          </div>
        </section>
      </Fade>
    </>
  );
}
