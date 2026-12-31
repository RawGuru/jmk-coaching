import Link from "next/link";
import Fade from "../components/Fade";
import { pageMeta } from "../lib/meta";

export const metadata = pageMeta({
  title: "Physical Development | Jon-Michael Kerestes",
  description: "Personalized physical learning for children, teenagers and adults. Build strength, balance, coordination and confidence, learn new skills and track your progress in Pittsburgh.",
  path: "/physical-development",
});

export default function PhysicalDevelopment() {
  return (
    <>
      <section className="section-first">
        <Fade>
          <div className="measure">
            <h1 className="title serif" style={{ marginBottom: "1.5rem" }}>Physical Development</h1>
            <p className="lead" style={{ marginBottom: "1.25rem" }}>Learn new physical skills and become more capable throughout life.</p>
            <p className="body-text" style={{ marginBottom: "1rem" }}>
              A personalized program for children, teenagers and adults to develop strength, balance, coordination, movement skills and physical confidence.
              I want to understand what you would like to be able to do, why it matters to you, and how we can recognize progress together.
            </p>
            <p className="body-text">
              No athletic background or interest in competitive sports is necessary. We begin with what you can do today and build from there.
            </p>
          </div>
        </Fade>
      </section>

      <Fade>
        <section className="section">
          <div className="measure">
            <h2 className="h2 serif" style={{ marginBottom: "1.25rem" }}>Explore what your body can do</h2>
            <p className="body-text" style={{ marginBottom: "1.25rem" }}>
              Explore challenges ranging from your first pull-up or juggling three balls to balance, footwork, precision and more advanced athletic skills.
              Martial arts and grappling are optional areas of exploration, not prerequisites for taking part.
            </p>
            <p className="body-text" style={{ marginBottom: "1.25rem" }}>
              The focus is learning, not simply completing a workout. For each activity, we can record what you understand,
              what you can demonstrate, where you started, what you can do now and your personal best.
            </p>
            <p className="body-text">
              Discover what you can already do, learn something new, and track your progress over time.
              Activities are chosen and adapted to your abilities and interests.
            </p>
            <p className="crosslink" style={{ marginTop: "1.25rem" }}>
              If you want to focus on sport or more specific movement skills, explore{" "}
              <Link href="/athletic-development">Athletic &amp; Martial Arts Development.</Link>
            </p>
          </div>
        </section>
      </Fade>

      <Fade>
        <section className="section">
          <div className="measure">
            <h2 className="h2 serif" style={{ marginBottom: "1.25rem" }}>Work together in Pittsburgh</h2>
            <p className="body-text" style={{ marginBottom: "1rem" }}>
              Private and small-group sessions available in Pittsburgh by arrangement.
              We begin with a conversation about your objectives, current abilities and what you would enjoy learning.
              We agree on the setting, format and fee before you begin.
            </p>
            <p className="body-text" style={{ marginBottom: "1.5rem" }}>
              If the participant is under 18, a parent or guardian should apply using their own name and email.
              There is no charge to apply.
            </p>
            <Link className="btn" href="/apply?program=physical-development">Apply for Physical Development</Link>
          </div>
        </section>
      </Fade>
    </>
  );
}
