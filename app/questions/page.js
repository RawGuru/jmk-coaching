import Link from "next/link";
import Fade from "../components/Fade";
import { pageMeta } from "../lib/meta";

export const metadata = pageMeta({
  title: "Questions People Ask | Jon-Michael Kerestes",
  description:
    "What happens after you apply, how remote and in-person work differ, how fees are agreed, and who the coaching is for. Straight answers before you reach out.",
  path: "/questions",
});

// Honest answers built only from what the rest of the site already states.
// Discuss fees privately after understanding the prospective client's situation.
const QA = [
  {
    q: "What happens after I apply?",
    a: "I read every application personally. If it looks like a fit, I reply with a few proposed times for a short call about what you want, whether this format suits you, and whether I am the right person. If it is not a fit, I will tell you that too. There is no cost and no obligation to apply or to talk, and the plan is built after you decide, not on the call.",
  },
  {
    q: "Is this remote or in person?",
    a: "Either. Remote work happens by voice and video from anywhere in the world. In-person work is arranged in your own city or where we agree to meet, and is priced separately because it uses different resources. You tell me which you want on the application, or that you are open to either.",
  },
  {
    q: "What makes the coaching individual?",
    a: "You work directly with me. We look at what you want, what you can do now, and how the work fits your life. As we learn from your experience, I help you decide what to keep, what to change, and what to work on next.",
  },
  {
    q: "What does it cost?",
    a: "We start with what you want to accomplish and how we might work together. I discuss the scope and fee with you personally before you decide whether to begin. There is no cost to apply or have that initial conversation.",
  },
  {
    q: "Why only four people at a time in the private month?",
    a: "The private month is my daily attention for thirty days. I can give that honestly to four people at once, and no more. When those places are full, there is a wait.",
  },
  {
    q: "I am not sure which option fits. Should I still reach out?",
    a: "Yes. Choose “Not sure yet” on the application and tell me what you want to be different and what is driving it. Part of what the first conversation is for is deciding together which way of working makes sense, if any.",
  },
  {
    q: "Do you guarantee results?",
    a: "No. The accounts on this site are individual experiences, not promises of what yours will be. I can bring attention, experience, instruction, and direct guidance, and I will be honest with you about what I think is possible. What we reach depends on your situation and the work we do.",
  },
  {
    q: "Who might benefit from working with you?",
    a: "If you have something you want to learn or change and would value individual instruction, feedback, or a clearer way of proceeding, there may be a useful way for us to work together. We can explore that in an initial conversation.",
  },
];

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: QA.map(({ q, a }) => ({
    "@type": "Question",
    name: q,
    acceptedAnswer: { "@type": "Answer", text: a },
  })),
};

export default function Questions() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />
      <section className="section-first">
        <Fade>
          <div className="measure" style={{ marginBottom: "2.5rem" }}>
            <div className="eyebrow">Questions people ask</div>
            <h1 className="title serif" style={{ marginBottom: "1.5rem" }}>
              Straight answers, before you reach out.
            </h1>
            <p className="lead">
              Here is how the work begins, what the different arrangements involve, and how we
              decide whether to work together. You are welcome to include a question of your own
              when you apply.
            </p>
          </div>
        </Fade>
      </section>

      <Fade>
        <section className="section">
          <div className="measure">
            <dl className="qa">
              {QA.map(({ q, a }) => (
                <div className="qa-item" key={q}>
                  <dt className="qa-q serif">{q}</dt>
                  <dd className="qa-a body-text">{a}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>
      </Fade>

      <Fade>
        <section className="section">
          <div className="measure">
            <h2 className="h2 serif" style={{ marginBottom: "1.75rem" }}>
              Still deciding?
            </h2>
            <p className="lead" style={{ marginBottom: "2.25rem" }}>
              Tell me what you want to be different and what is driving it. I read every application
              personally, and there is no cost or obligation to begin a conversation.
            </p>
            <div style={{ display: "flex", flexWrap: "wrap", gap: "1.25rem", alignItems: "center" }}>
              <Link href="/apply?program=not-sure" className="btn">Tell me what brings you here</Link>
              <Link href="/services" className="crosslink">
                <span style={{ borderBottom: "1px solid var(--clay)", color: "var(--clay)" }}>
                  See the ways to work together
                </span>
              </Link>
            </div>
          </div>
        </section>
      </Fade>
    </>
  );
}
