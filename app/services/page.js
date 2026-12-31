import Link from "next/link";
import Fade from "../components/Fade";
import Testimonials from "../components/Testimonials";
import { reviews } from "../lib/reviews";
import { pageMeta } from "../lib/meta";

export const metadata = pageMeta({
  title: "Ways to Work Together | Jon-Michael Kerestes",
  description:
    "Individual coaching, from a written answer or one-hour combat fundamentals session to ongoing remote guidance, a private month or in-person work.",
  path: "/services",
});

const SERVICES = [
  {
    title: "Physical Intelligence Lab",
    body:
      "Learn new physical skills, discover what you can already do and track your progress. Personalized learning in movement, strength, balance and coordination for children, teenagers and adults of all abilities.",
    cta: "Explore the Lab",
    href: "/physical-intelligence-lab",
  },
  {
    title: "Athletic & Martial Arts Development",
    body:
      "Individualized coaching in human movement, athletic performance, judo, wrestling, grappling, coordination and peaceful self-defense.",
    cta: "See athletic development",
    href: "/athletic-development",
  },
  {
    title: "Coaching for Athletes and Parents",
    body:
      "Ongoing individual guidance for athletes and their families, with attention to athletic goals, training, competition, habits, family relationships and the decisions that shape an athletic career.",
    cta: "See coaching for athletes and parents",
    href: "/athletes-and-parents",
  },
  {
    title: "One-hour combat fundamentals",
    body:
      "A beginner session on stance, balance and footwork. We explore how to stand, shift your weight and move while keeping a useful base, and how those principles carry across combat sports. One hour of individual instruction, adapted to your experience. We agree on the format, arrangements and fee before you begin.",
    cta: "See the session",
    href: "/fundamentals",
  },
  {
    title: "A single question, answered.",
    body:
      "Send me one question, a problem, or a short video: a movement you want checked, a decision you are stuck on, or a plan you want a second opinion on. I study it myself and send a written response with concrete next steps. This is one paid exchange, with no ongoing conversation or custom plan.",
    cta: "Ask for a proposal",
    href: "/apply?program=question",
  },
  {
    title: "Ongoing remote guidance.",
    body:
      "If you already have a practice and want an experienced eye on it, send me voice or video messages with questions as they arise. We agree how often I respond, for example weekly. I give feedback by message. This does not include scheduled live calls or a full coaching plan.",
    cta: "Ask for a proposal",
    href: "/apply?program=remote",
  },
  {
    title: "Private virtual coaching.",
    body:
      "We assess your current situation, agree on a plan, and speak regularly over live video. I adjust the work as your body and life change. This is an ongoing individual coaching relationship, from wherever you live, at a pace suited to you.",
    cta: "Ask for a proposal",
    href: "/apply?program=virtual",
  },
  {
    title: "The private month.",
    body:
      "My daily attention, for a month, then a year within reach. One hour on day one builds your plan from what you want and where you are. Every morning you send the two or three things that matter and get back what to keep, what to change, and what to watch. Live conversations twice a week, a written review every Friday, and on day thirty a written plan you can run yourself, with a year of follow-up included. I take four people at a time.",
    cta: "Apply",
    href: "/apply?program=private",
  },
  {
    title: "In person, in your city.",
    body:
      "Work with me in the same room on physical training, movement, practical skills or direct coaching. We can arrange an individual session, an intensive day, or several days together. We agree on the work, dates, and travel before anything is booked.",
    cta: "Request your city",
    href: "/in-person",
  },
  {
    title: "Self-defense from zero.",
    body:
      "For adults learning self-defense from the beginning. Three days of individual instruction in person, followed by a month of daily drills I review on video and a year of support. We work on recognizing danger, creating distance, getting away, and responding to physical contact. The aim is greater practical skill and preparedness; training cannot guarantee safety.",
    cta: "See self-defense",
    href: "/self-defense",
  },
];

export default function Services() {
  const remoteReview = reviews.filter((review) => review.author === "Scott W.");
  return (
    <>
      <section className="section-first">
        <Fade>
          <div className="measure" style={{ marginBottom: "2.5rem" }}>
            <div className="eyebrow">Ways to work together</div>
            <h1 className="title serif" style={{ marginBottom: "1.5rem" }}>
              Choose the kind of help that fits your situation.
            </h1>
            <p className="lead">
              You might have one question that needs a considered answer, or you might want to
              work with me regularly as you learn and make changes. We agree on the scope and fee
              privately before you decide to begin.
            </p>
          </div>
        </Fade>
      </section>

      <Fade>
        <section className="section">
          <div className="menu-grid">
            {SERVICES.map((s) => {
              return (
                <div className="menu-card" key={s.title}>
                  <h2 className="h2 serif">{s.title}</h2>
                  <p className="body-text menu-body">{s.body}</p>
                  <Link href={s.href} className="btn menu-action" style={{ alignSelf: "flex-start" }}>
                    {s.cta}
                  </Link>
                </div>
              );
            })}
          </div>
          <p className="proof" style={{ marginTop: "2rem" }}>
            There is no charge to apply. The first conversation helps us decide whether working together makes sense.
          </p>
          <p className="crosslink" style={{ marginTop: "1.25rem" }}>
            Not sure which fits, or what happens after you apply?{" "}
            <Link href="/questions">Read the questions people ask.</Link>
          </p>
        </section>
      </Fade>
      <Fade>
        <section className="section">
          <div className="measure" style={{ marginBottom: "1.5rem" }}>
            <h2 className="h2 serif" style={{ marginBottom: "0.75rem" }}>One client&rsquo;s experience of remote coaching.</h2>
            <p className="proof">Scott describes working with me through messages and calls in his May 2016 review.</p>
          </div>
          <Testimonials reviews={remoteReview} />
          <p className="crosslink" style={{ marginTop: "1.25rem" }}>
            <Link href="/reviews">Read more past clients&rsquo; experiences.</Link>
          </p>
        </section>
      </Fade>
    </>
  );
}
