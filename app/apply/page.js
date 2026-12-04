import ApplyForm from "../components/ApplyForm";
import Fade from "../components/Fade";
import { pageMeta } from "../lib/meta";

export const metadata = pageMeta({
  title: "Apply | Jon-Michael Kerestes",
  description:
    "Apply to work with Jon-Michael, from a single question to the private month, self-defense, or in-person work. He reads every application personally.",
  path: "/apply",
});

// searchParams makes the correct program preselect on the server, so the right
// service and price acknowledgment render on first paint (before hydration)
// when a visitor follows a service link such as /apply?program=virtual.
export default function Apply({ searchParams }) {
  const intro = searchParams?.intro === "1";
  const program = typeof searchParams?.program === "string" ? searchParams.program : undefined;
  return (
    <section className="section-first">
      <Fade>
        <div className="measure" style={{ marginBottom: "2.5rem" }}>
          <div className="eyebrow">{intro ? "Start with one useful step" : "Apply"}</div>
          <h1 className="title serif" style={{ marginBottom: "1.5rem" }}>
            {intro ? "Apply for a five-minute video conversation." : "Apply to work with me."}
          </h1>
          <p className="lead">
            {intro ? "Before we talk, I want you to try something that may help you already. Work through the exercise below. I read your responses personally and invite people to a free five-minute video conversation when I think it would be useful." : "Tell me what you want to do, learn, or change. I read every application personally. If it looks like a fit, I reply with a few times to talk. Share enough to describe your goal; you can keep sensitive personal details for our conversation."}
          </p>
        </div>
      </Fade>
      <Fade delay={120}>
        <ApplyForm key={intro ? "intro" : program || "default"} defaultProgram={program} intro={intro} />
      </Fade>
    </section>
  );
}
