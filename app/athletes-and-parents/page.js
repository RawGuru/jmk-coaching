import Link from "next/link";
import Fade from "../components/Fade";
import { pageMeta } from "../lib/meta";

export const metadata = pageMeta({
  title: "Coaching for Athletes and Parents | Jon-Michael Kerestes",
  description: "Long-term coaching for athletes and their families, including athletic development, training decisions, family relationships, college recruiting, scholarships and NIL opportunities.",
  path: "/athletes-and-parents",
});

export default function AthletesAndParents() {
  return (
    <>
      <section className="section-first">
        <Fade>
          <div className="measure">
            <h1 className="title serif" style={{ marginBottom: "1.5rem" }}>
              Coaching for Athletes and Parents
            </h1>
            <p className="lead" style={{ marginBottom: "1.25rem" }}>
              I work with athletes and their families over time to understand what the athlete wants to accomplish,
              what stands in the way, and how their daily choices are contributing to their development.
            </p>
            <p className="body-text" style={{ marginBottom: "1rem" }}>
              Together, we examine training, competition, habits, motivation, priorities and the decisions that shape an athletic career.
            </p>
            <p className="body-text">
              I maintain a continuing understanding of your situation as it evolves, helping you recognize what deserves more attention,
              what deserves less, and what to do next.
            </p>
          </div>
        </Fade>
      </section>

      <Fade>
        <section className="section">
          <div className="measure">
            <h2 className="h2 serif" style={{ marginBottom: "1.25rem" }}>Areas of focus</h2>
            <ul className="body-text" style={{ paddingInlineStart: "1.25rem", marginBottom: "1.5rem" }}>
              <li>Long-term athletic development</li>
              <li>Competitive performance and preparation</li>
              <li>Parent and athlete relationships</li>
              <li>Training and lifestyle decisions</li>
              <li>College athletics, recruiting, scholarships and name, image and likeness (NIL) opportunities</li>
            </ul>
            <p className="body-text">
              A parent&rsquo;s ambition and an athlete&rsquo;s ambition deserve to be understood separately.
              This work gives both a place to be heard. It complements existing coaches and instructors.
            </p>
          </div>
        </section>
      </Fade>

      <Fade>
        <section className="section">
          <div className="measure">
            <h2 className="h2 serif" style={{ marginBottom: "1.25rem" }}>What the relationship can include</h2>
            <ul className="body-text" style={{ paddingInlineStart: "1.25rem", marginBottom: "1.5rem" }}>
              <li>Weekly written, voice or video updates from the family</li>
              <li>My personal review and response each week</li>
              <li>Monthly conversations with the athlete and parents</li>
              <li>A continuing record of objectives, progress and emerging difficulties</li>
              <li>Reassessment of priorities throughout the year</li>
            </ul>
            <p className="body-text">We agree on the format and scope before beginning. The aim is development and clearer decisions, not any guaranteed competitive, recruiting, scholarship or NIL outcome.</p>
          </div>
        </section>
      </Fade>

      <Fade>
        <section className="section">
          <div className="measure">
            <h2 className="h2 serif" style={{ marginBottom: "1.25rem" }}>My background</h2>
            <ul className="body-text" style={{ paddingInlineStart: "1.25rem" }}>
              <li>U.S. Air Force Academy graduate, B.S. in Human Factors Engineering</li>
              <li>Former United States Air Force captain</li>
              <li>Former NCAA wrestler</li>
              <li>U.S. Olympic Training Center athlete, 1998 to 2000</li>
              <li>Ranked sixth nationally in judo</li>
              <li>Coaching since 2004</li>
            </ul>
          </div>
        </section>
      </Fade>

      <Fade>
        <section className="section">
          <div className="measure">
            <h2 className="h2 serif" style={{ marginBottom: "1.25rem" }}>Starting prices</h2>
            <ul className="body-text" style={{ paddingInlineStart: "1.25rem", marginBottom: "1.5rem" }}>
              <li><strong>$1,000:</strong> Comprehensive individual assessment, including background review, extended conversation and written developmental priorities.</li>
              <li><strong>$3,000:</strong> Six months of ongoing guidance.</li>
              <li><strong>$5,400:</strong> Twelve months of ongoing guidance.</li>
            </ul>
            <p className="body-text" style={{ marginBottom: "1rem" }}>
              The initial $1,000 assessment applies entirely toward either longer engagement.
            </p>
            <p className="body-text" style={{ marginBottom: "1rem" }}>
              We begin with a conversation about your objectives and whether working together makes sense.
              I limit enrollment initially to ten families so I can give each relationship sustained attention.
            </p>
            <p className="body-text" style={{ marginBottom: "1.5rem" }}>
              If the athlete is under 18, a parent or guardian should apply using their own name and email.
              There is no charge to apply.
            </p>
            <Link className="btn" href="/apply?program=athletes-and-parents">Apply for Coaching</Link>
          </div>
        </section>
      </Fade>
    </>
  );
}
