import Link from "next/link";
import Fade from "../components/Fade";
import { pageMeta } from "../lib/meta";

export const metadata = pageMeta({
  title: "One-Hour Combat Fundamentals | Jon-Michael Kerestes",
  description:
    "A one-hour individual beginner session on stance, balance and footwork with Jon-Michael Kerestes, a US Olympic Training Center judo athlete and Air Force Academy wrestler.",
  path: "/fundamentals",
});

export default function Fundamentals() {
  return (
    <>
      <section className="section-first">
        <Fade>
          <div className="measure">
            <p className="eyebrow">One-hour combat fundamentals</p>
            <h1 className="title serif" style={{ marginBottom: "1.5rem" }}>Start with your feet.</h1>
            <p className="lead" style={{ marginBottom: "1.5rem" }}>
              If you are curious about combat sports and want a place to begin, we can spend one
              hour working on the foundation: how you stand, balance, shift your weight and move.
            </p>
            <p className="body-text" style={{ marginBottom: "2rem" }}>
              I teach you individually, starting with your experience and how you move. We explore
              principles shared across combat sports and how a change in your position changes
              what you can do next.
            </p>
            <Link href="/apply?program=fundamentals" className="btn">Ask about a session</Link>
            <p className="proof" style={{ marginTop: "1.5rem" }}>
              US Olympic Training Center athlete &rsquo;98&ndash;&rsquo;00 &middot; Ranked sixth in the country in judo &middot; Air Force Academy wrestler &middot; Coaching since 2004
            </p>
          </div>
        </Fade>
      </section>

      <Fade>
        <section className="section">
          <div className="measure">
            <h2 className="h2 serif" style={{ marginBottom: "1.5rem" }}>What we work on.</h2>
            <h3 className="practice-heading serif">Stance and balance</h3>
            <p className="body-text">
              Explore where your feet and weight are, how that affects your stability, and what
              changes when you need to move. We find a starting position you can understand and use.
            </p>
            <h3 className="practice-heading serif">Footwork and weight transfer</h3>
            <p className="body-text">
              Practice moving forward, backward and sideways, turning, and shifting your weight.
              Notice when your position supports your next movement and when you need to adjust it.
            </p>
            <h3 className="practice-heading serif">Connecting the principles</h3>
            <p className="body-text">
              Look at how the same questions about balance and movement appear in different combat
              sports. The details change with the activity; we make those differences tangible
              through practice at a pace suited to you.
            </p>
          </div>
        </section>
      </Fade>

      <Fade>
        <section className="section">
          <div className="measure">
            <h2 className="h2 serif" style={{ marginBottom: "1.5rem" }}>A focused first session.</h2>
            <p className="body-text" style={{ marginBottom: "1.5rem" }}>
              This is one hour of beginner instruction. The purpose is to give you a practical
              starting point for further learning: one foundation you can keep practicing
              and build on afterward.
            </p>
            <p className="body-text" style={{ marginBottom: "2rem" }}>
              Tell me what interests you and any experience you bring. We discuss whether the
              session fits, then agree on the format, arrangements and fee privately. There is
              no cost or obligation to inquire.
            </p>
            <Link href="/apply?program=fundamentals" className="btn">Ask about a session</Link>
            <p className="crosslink" style={{ marginTop: "1.5rem" }}>
              <Link href="/services">See all ways to work together.</Link>
            </p>
          </div>
        </section>
      </Fade>
    </>
  );
}
