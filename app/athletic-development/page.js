import Link from "next/link";
import Fade from "../components/Fade";
import { pageMeta } from "../lib/meta";

export const metadata = pageMeta({
  title: "Athletic & Martial Arts Development | Jon-Michael Kerestes",
  description: "Individualized coaching in movement, athletic performance, judo, wrestling and grappling for children, adults, families and competitive athletes. Based in Pittsburgh.",
  path: "/athletic-development",
});

export default function AthleticDevelopment() {
  return (
    <>
      <section className="section-first">
        <Fade>
          <div className="measure">
            <h1 className="title serif" style={{ marginBottom: "1.5rem" }}>
              Athletic &amp; Martial Arts Development
            </h1>
            <p className="lead" style={{ marginBottom: "1.25rem" }}>
              Individualized coaching in human movement, athletic performance, judo, wrestling, grappling, coordination and peaceful self-defense.
            </p>
            <p className="body-text">Available to children, adults, families and competitive athletes.</p>
            <p className="crosslink" style={{ marginTop: "1.25rem" }}>
              Looking for broader physical skill development?{" "}
              <Link href="/physical-intelligence-lab">Explore Physical Intelligence Lab.</Link>
            </p>
          </div>
        </Fade>
      </section>

      <Fade>
        <section className="section">
          <div className="measure">
            <h2 className="h2 serif" style={{ marginBottom: "1.5rem" }}>Coaching options</h2>
            <ul className="body-text" style={{ paddingInlineStart: "1.25rem", marginBottom: "1.5rem" }}>
              <li><strong>Private coaching:</strong> From $800/month</li>
              <li><strong>Small-group coaching:</strong> From $350/month per participant</li>
              <li><strong>Group training:</strong> From $250/month per participant</li>
            </ul>
            <p className="body-text" style={{ marginBottom: "1rem" }}>
              Based in Pittsburgh. National and international coaching arrangements are available by proposal.
            </p>
            <p className="body-text" style={{ marginBottom: "1.5rem" }}>
              All programs begin with a conversation about your objectives, current capabilities and desired development.
            </p>
            <Link className="btn" href="/apply?program=athletic-development">Apply for Coaching</Link>
          </div>
        </section>
      </Fade>
    </>
  );
}
