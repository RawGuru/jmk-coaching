import Link from "next/link";
import Fade from "../components/Fade";
import CallConversion from "../components/CallConversion";
import { pageMeta } from "../lib/meta";

export const metadata = pageMeta({
  title: "Your Application Is In | Jon-Michael Kerestes",
  description: "I read every application personally. If it is a fit, I reply with a few proposed times.",
  path: "/call",
  index: false,
});

export default function Call({ searchParams }) {
  const intro = searchParams?.intro === "1";
  const bookingUrl = process.env.NEXT_PUBLIC_BOOKING_URL;
  return (
    <section className="section-first">
      <CallConversion />
      <Fade>
        <div className="measure">
          <h1 className="title serif" style={{ marginBottom: "1.75rem" }}>
            {intro ? "Your experiment is in." : "Your application is in."}
          </h1>
          <p className="lead">
            {intro ? "I will read what you tried and what you noticed. If a five-minute video conversation looks useful, I will send you an invitation. In the meantime, you can keep exploring the small step you chose if it feels useful." : "I read every application personally. If it is a fit, I reply with a few proposed times for a short call: what you want, whether this format fits, and whether I am the right person. If it is not the right fit, I will tell you that too. The plan is built after you decide, not on the call."}
          </p>
          <p className="crosslink" style={{ marginTop: "2rem" }}>
            While you wait, you can{" "}
            <Link href="/questions">read the questions people ask</Link> or{" "}
            <Link href="/services">see the ways to work together</Link>.
          </p>
        </div>
      </Fade>
      {!intro && bookingUrl && (
        <Fade delay={120}>
          <div className="embed">
            <iframe src={bookingUrl} title="Book a call" allow="fullscreen" />
          </div>
        </Fade>
      )}
    </section>
  );
}
