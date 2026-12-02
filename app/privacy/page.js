import Link from "next/link";
import { pageMeta } from "../lib/meta";

export const metadata = pageMeta({
  title: "Privacy | Jon-Michael Kerestes",
  description: "How applications, visit information, and optional ad measurement are handled.",
  path: "/privacy",
});

export default function Privacy() {
  return (
    <section className="section-first">
      <div className="measure">
        <h1 className="title serif" style={{ marginBottom: "2rem" }}>Privacy</h1>
        <div className="body-text" style={{ display: "grid", gap: "1.5rem" }}>
          <p>
            When you apply, your details are delivered through Formspree so I can
            read your application and reply. This includes the information you
            enter, your selected service, and available information about how you
            reached the site.
          </p>
          <p>
            The site remembers the first page you visited, the referring page,
            and any campaign tags or ad click identifiers within your browser
            tab. That context accompanies your application. Vercel Analytics
            provides visit statistics.
          </p>
          <h2 className="h2 serif">Optional Google ad measurement</h2>
          <p>
            If you choose Allow, the site loads Google Ads measurement. Google
            may use cookies and information about your visit and a successfully
            submitted application to show which ads lead to inquiries. Your name,
            email, and application answers are not sent to Google Ads by this site.
          </p>
          <p>
            You can apply whether you allow or decline this measurement. Your
            browser remembers your choice, and you can change it using Privacy
            preferences at the bottom of any page.
          </p>
          <p className="crosslink">
            Read more about{" "}
            <a href="https://policies.google.com/technologies/partner-sites" target="_blank" rel="noopener noreferrer">how Google uses information from partner sites</a>,{" "}
            <a href="https://formspree.io/legal/privacy-policy/" target="_blank" rel="noopener noreferrer">Formspree privacy</a>, and{" "}
            <a href="https://vercel.com/docs/analytics/privacy-policy" target="_blank" rel="noopener noreferrer">Vercel Analytics privacy</a>.
          </p>
          <p className="crosslink"><Link href="/apply">Return to the application</Link></p>
        </div>
      </div>
    </section>
  );
}
