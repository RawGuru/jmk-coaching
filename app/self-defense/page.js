import Fade from "../components/Fade";
import ApplyForm from "../components/ApplyForm";
import { pageMeta } from "../lib/meta";

export const metadata = pageMeta({
  title: "Self-Defense From Zero | Jon-Michael Kerestes",
  description:
    "Private self-defense coaching for adults starting from the beginning. Three days in person with a US Olympic Training Center athlete ’98–’00 and Air Force Academy wrestler, then a month of coached drills and a year of support.",
  path: "/self-defense",
});

const CREDENTIALS =
  "US Olympic Training Center athlete ’98–’00 · Ranked sixth in the country in judo · Air Force Academy wrestler · Coaching since 2004";

export default function SelfDefense() {
  return (
    <>
      {/* first screen */}
      <section className="section-first">
        <div className="measure-wide">
          <Fade>
            <div className="eyebrow" style={{ letterSpacing: "0.12em", lineHeight: 1.6, marginBottom: "1.75rem" }}>
              {CREDENTIALS}
            </div>
          </Fade>
          <Fade delay={80}>
            <h1 className="title serif" style={{ marginBottom: "1.75rem" }}>
              Learn what to do when someone threatens your safety.
            </h1>
          </Fade>
          <Fade delay={140}>
            <p className="lead">
              I start with your body, your experience, and the situations that concern you. We work
              together on recognizing danger, creating distance, getting away, and using your body
              when someone grabs or pushes you. I teach at a pace suited to your abilities, so you
              can develop practical skills and a clearer sense of what you can do.
            </p>
          </Fade>
        </div>
      </section>

      {/* who this is for */}
      <Fade>
        <section className="section">
          <h2 className="h2 serif" style={{ marginBottom: "1.75rem" }}>Who this is for.</h2>
          <p className="body-text measure">
            Adults who want to learn self-defense from the beginning. Someone who travels alone,
            someone living independently, or a family who wants to feel better prepared. The training
            is adapted to your experience and physical abilities.
          </p>
        </section>
      </Fade>

      {/* what happens */}
      <Fade>
        <section className="section">
          <h2 className="h2 serif" style={{ marginBottom: "1.75rem" }}>What happens.</h2>
          <p className="body-text measure">
            On the first day I assess your movement and how you respond to controlled exercises.
            Over three days we practice ways to respond to a grab, a shove, being on the ground,
            and unwanted proximity. We work on creating space and getting to safety. During the
            first month, short daily drills and my video feedback help you refine and retain what
            you learn. I remain available for guidance for the rest of the year. The aim is greater
            preparedness, practical skill, and confidence. Real situations are unpredictable, and
            training cannot guarantee safety.
          </p>
        </section>
      </Fade>

      {/* structure + apply */}
      <Fade>
        <section className="section">
          <p className="body-text measure" style={{ marginBottom: "2rem" }}>
            Three days together in person, where you live or in Pittsburgh. Then I stay with you:
            daily drills I review on video through the first month, and for the rest of the year you
            send me a video whenever something feels uncertain and I answer within a day. We discuss the
            scope, travel arrangements, and fee together before you decide to begin. Families are welcome to inquire.
          </p>
          <a href="#apply-form" className="btn">Apply</a>
        </section>
      </Fade>

      {/* application form */}
      <Fade>
        <section id="apply-form" className="section">
          <div className="measure" style={{ marginBottom: "2.5rem" }}>
            <h2 className="h2 serif" style={{ marginBottom: "1.5rem" }}>Apply.</h2>
            <p className="lead">
              Tell me what you want to be different and what is driving it. I read every application
              personally. If it is a fit, I reply with a few times to talk.
            </p>
          </div>
          <ApplyForm defaultProgram="self-defense" />
        </section>
      </Fade>
    </>
  );
}
