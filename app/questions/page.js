import Link from "next/link";
import Fade from "../components/Fade";
import { pageMeta } from "../lib/meta";

export const metadata = pageMeta({
  title: "Questions People Ask | Jon-Michael Kerestes",
  description:
    "What happens after you apply, how remote and in-person work differ, what it costs, and who this is not for. Straight answers before you reach out.",
  path: "/questions",
});

// Honest answers built only from what the rest of the site already states.
// No new promises, no outcomes, no prices beyond the two that are set.
const QA = [
  {
    q: "What happens after I apply?",
    a: "I read every application personally, the day it arrives. If it looks like a fit, I reply with a few proposed times for a short call about what you want, whether this format suits you, and whether I am the right person. If it is not a fit, I will tell you that too. There is no cost and no obligation to apply or to talk, and the plan is built after you decide, not on the call.",
  },
  {
    q: "Is this remote or in person?",
    a: "Either. Remote work happens by voice and video from anywhere in the world. In-person work is arranged in your own city or where we agree to meet, and is priced separately because it uses different resources. You tell me which you want on the application, or that you are open to either.",
  },
  {
    q: "How is this different from an app or a group program?",
    a: "There is no app, no template, and no cohort. You work directly with me. I read your actual situation, build from it, and adjust as your body and your life change. That is the whole point: the approach follows the person in front of me, not a program decided in advance.",
  },
  {
    q: "What does it cost?",
    a: "The private month is $10,000, with the year of follow-up included. Self-defense from zero is $15,000 plus travel, and families can ask. The other ways of working, from a single question to ongoing remote guidance to in-person intensives, are scoped and priced for you before anything begins. Nothing is charged until you decide to start.",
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
    q: "Who is this not for?",
    a: "Anyone looking for the cheapest option, a quick fix, or something they can buy once and run without me. This is individual coaching with a real person’s time and attention, and it is priced that way.",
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
              If you are deciding whether to spend real money on this, these are the things worth
              knowing first. If your question is not here, ask it in the application and I will answer
              it myself.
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
