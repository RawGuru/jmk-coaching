"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { track } from "@vercel/analytics";
import { FORMSPREE_ENDPOINT } from "../lib/meta";
import { reportConversion } from "../lib/conversion";
import { getAttribution } from "../lib/attribution";

// Each option carries an `interest` label (PREMIUM | SMALLER | NOT SURE). The
// label is for sorting and the email subject only — it is a service-interest
// tag, not a decision about who gets a call. `consent` is the price-fit
// acknowledgment of paid work. Discuss the scope and fee privately before
// any commitment; keep exact prices out of the public form.
const PROGRAMS = [
  {
    value: "The private month",
    param: "private",
    interest: "PREMIUM",
    consent: "I understand the private month is paid coaching, with scope and pricing agreed before we begin.",
  },
  {
    value: "Self-defense from zero",
    param: "self-defense",
    interest: "PREMIUM",
    consent: "I understand self-defense is paid individual instruction, with scope and pricing agreed before we begin.",
  },
  {
    value: "One-hour combat fundamentals",
    param: "fundamentals",
    interest: "SMALLER",
    consent: "I understand this is a paid one-hour introductory session, with the format, scope and fee agreed before we begin.",
  },
  {
    value: "A single question, answered",
    param: "question",
    interest: "SMALLER",
    consent: "I understand this is individual coaching, scoped and priced for me before we begin.",
  },
  {
    value: "Ongoing remote guidance",
    param: "remote",
    interest: "SMALLER",
    consent: "I understand this is individual coaching, scoped and priced for me before we begin.",
  },
  {
    value: "Private virtual coaching",
    param: "virtual",
    interest: "SMALLER",
    consent: "I understand this is individual coaching, scoped and priced for me before we begin.",
  },
  {
    value: "Physical Intelligence Lab",
    param: "physical-intelligence-lab",
    interest: "NOT SURE",
    consent: "I understand this is paid coaching, with the format, scope and fee agreed before we begin.",
  },
  {
    value: "Athletic & Martial Arts Development",
    param: "athletic-development",
    interest: "NOT SURE",
    consent: "I understand this is paid coaching, with the format, scope and fee agreed before we begin.",
  },
  {
    value: "Coaching for Athletes and Parents",
    param: "athletes-and-parents",
    interest: "NOT SURE",
    consent: "I understand this is paid coaching, with the format, scope and fee agreed before we begin.",
  },
  {
    value: "Not sure yet",
    param: "not-sure",
    interest: "NOT SURE",
    consent: "I understand this is paid individual coaching, scoped before any price is set.",
  },
];

const QUESTIONS = [
  { id: "goal", label: "What do you want to be different, and by when?", required: true },
  { id: "driving", label: "What is driving this right now? (Optional)", required: false },
];

// A short introductory conversation is a separate request, not a paid service
// or an automatic booking. The exercise is useful even if we never speak.
const INTRO_QUESTIONS = [
  { id: "goal", label: "1. What would you like to be different in your daily life?", placeholder: "Describe one concrete change you would value." },
  { id: "driving", label: "2. Think of the last time you tried. Where did it become difficult?", placeholder: "Describe what actually happened, without judging yourself." },
  { id: "firstStep", label: "3. Choose one small, safe action and try it. What did you do?", placeholder: "For example, make the next meal a little more enjoyable or try a comfortable movement. If it feels too difficult, make the step smaller." },
  { id: "observation", label: "4. What did you notice, and what would you try next?", placeholder: "There is no correct result. Even an unsuccessful attempt can teach us something." },
];

const INTRO_CONSENT = "I understand that the five-minute introductory video conversation is free if invited, and any paid coaching would be agreed separately.";

const FORMATS = ["Remote", "In person", "Either"];

function programValue(param) {
  const match = PROGRAMS.find((p) => p.param === param);
  return match ? match.value : PROGRAMS[0].value;
}

// defaultProgram: a program param (e.g. "private", "self-defense", "virtual")
// resolved on the server from the ?program= query or passed directly (e.g. on
// /self-defense), so the correct program is selected on first paint. The page
// remounts this form when the param changes (via `key`), so no client-side
// re-sync is needed.
export default function ApplyForm({ defaultProgram, intro = false } = {}) {
  const router = useRouter();
  const [form, setForm] = useState(() => ({
    name: "", email: "",
    program: programValue(intro ? "not-sure" : defaultProgram),
    location: "", format: intro ? "Remote" : "", start: "",
    goal: "", driving: "", firstStep: "", observation: "",
    consent: false,
  }));
  const [status, setStatus] = useState("idle");

  const set = (k, v) => setForm((prev) => ({ ...prev, [k]: v }));
  const current = PROGRAMS.find((p) => p.value === form.program) || PROGRAMS[0];

  const acknowledgment = intro ? INTRO_CONSENT : current.consent;

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (intro && INTRO_QUESTIONS.some((q) => !form[q.id].trim())) {
      setStatus("incomplete");
      return;
    }
    setStatus("sending");
    try {
      const res = await fetch(FORMSPREE_ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          _subject: intro ? "Introductory video conversation request" : `Application: ${current.value} [${current.interest}]`,
          name: form.name,
          email: form.email,
          program: form.program,
          interest: current.interest,
          location: form.location,
          format: form.format,
          start: form.start,
          goal: form.goal,
          driving: form.driving,
          consent: acknowledgment,
          ...(intro ? { intro_request: true, first_step: form.firstStep.trim(), observation: form.observation.trim() } : {}),
          ...getAttribution(),
        }),
      });
      if (res.ok) {
        // Optional analytics must not turn an accepted application into a retry.
        try {
          track("application", { program: form.program, interest: current.interest });
        } catch {
          // Continue to the receipt even if analytics is unavailable.
        }
        await reportConversion(form.program);
        router.push(intro ? "/call?intro=1" : "/call");
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    }
  };

  return (
    <form onSubmit={handleSubmit} className="form" action={FORMSPREE_ENDPOINT} method="POST">
      {intro && (
        <fieldset className="field" style={{ border: 0 }}>
          <legend className="field-label" style={{ marginBottom: "0.75rem" }}>A small experiment before we speak</legend>
          <p className="body-text" style={{ marginBottom: "1.25rem" }}>
            Take your time with these questions. Try one action suited to your abilities and circumstances.
            A small, honest observation is enough. Please keep medical or other sensitive details private.
          </p>
          {INTRO_QUESTIONS.map((q) => (
            <div key={q.id} className="field">
              <label className="field-label" htmlFor={q.id}>{q.label}</label>
              <textarea className="input" id={q.id} name={q.id} rows={3} placeholder={q.placeholder}
                value={form[q.id]} onChange={(e) => set(q.id, e.target.value)} required />
            </div>
          ))}
        </fieldset>
      )}

      {!intro && ["athletes-and-parents", "physical-intelligence-lab"].includes(current.param) && (
        <p className="body-text" style={{ marginBottom: "1.25rem" }}>
          If the participant is under 18, a parent or guardian should apply using their own name and email.
          Please leave the child&rsquo;s identifying details and sensitive information out of the application.
        </p>
      )}

      {/* name + email */}
      <div className="two-input">
        <div className="field">
          <label className="field-label" htmlFor="name">Name</label>
          <input className="input" id="name" name="name" type="text" placeholder="Your name"
            value={form.name} onChange={(e) => set("name", e.target.value)} required />
        </div>
        <div className="field">
          <label className="field-label" htmlFor="email">Email</label>
          <input className="input" id="email" name="email" type="email" placeholder="you@example.com"
            value={form.email} onChange={(e) => set("email", e.target.value)} required />
        </div>
      </div>

      {!intro && <>
      {/* program */}
      <fieldset className="field" style={{ border: 0 }}>
        <legend className="field-label" style={{ marginBottom: "0.5rem" }}>Which program?</legend>
        <div className="chips">
          {PROGRAMS.map((p) => (
            <label key={p.value} className={`chip${form.program === p.value ? " sel" : ""}`}>
              <input type="radio" name="program" value={p.value} className="visually-hidden"
                checked={form.program === p.value} onChange={() => setForm((prev) => ({ ...prev, program: p.value, consent: false }))} required />
              {p.value}
            </label>
          ))}
        </div>
      </fieldset>

      {/* location + desired start */}
      <div className="two-input">
        <div className="field">
          <label className="field-label" htmlFor="location">Where are you?</label>
          <input className="input" id="location" name="location" type="text" placeholder="City, country"
            value={form.location} onChange={(e) => set("location", e.target.value)} required />
        </div>
        <div className="field">
          <label className="field-label" htmlFor="start">When do you want to start?</label>
          <input className="input" id="start" name="start" type="text" placeholder="e.g. this month, in January, as soon as possible"
            value={form.start} onChange={(e) => set("start", e.target.value)} required />
        </div>
      </div>

      {/* remote / in person preference */}
      <fieldset className="field" style={{ border: 0 }}>
        <legend className="field-label" style={{ marginBottom: "0.5rem" }}>Remote, in person, or either?</legend>
        <div className="chips">
          {FORMATS.map((f) => (
            <label key={f} className={`chip${form.format === f ? " sel" : ""}`}>
              <input type="radio" name="format" value={f} className="visually-hidden"
                checked={form.format === f} onChange={(e) => set("format", e.target.value)} required />
              {f}
            </label>
          ))}
        </div>
      </fieldset>

      {/* open questions */}
      {QUESTIONS.map((q) => (
        <div key={q.id} className="field">
          <label className="field-label" htmlFor={q.id}>{q.label}</label>
          <textarea className="input" id={q.id} name={q.id} rows={3} placeholder="Write here"
            value={form[q.id]} onChange={(e) => set(q.id, e.target.value)} required={q.required} />
        </div>
      ))}

      </>}

      {/* consent */}
      <div className="field">
        <label className="consent">
          <input type="checkbox" name="consent" value={acknowledgment}
            checked={form.consent} onChange={(e) => set("consent", e.target.checked)} required />
          <span>{acknowledgment}</span>
        </label>
      </div>

      <div style={{ paddingTop: "0.5rem" }}>
        <button type="submit" className="btn" disabled={status === "sending"}>
          {status === "sending" ? "Sending..." : intro ? "Send my experiment for review" : "Submit application"}
        </button>
        <p role="alert" aria-atomic="true"
          style={{ marginTop: status === "error" || status === "incomplete" ? "1rem" : 0, color: "var(--clay)", fontSize: "0.88rem" }}>
          {status === "error" ? "The application could not be sent. Your answers are still here. Please try again." : status === "incomplete" ? "Please complete each question before sending your experiment." : ""}
        </p>
        <p style={{ marginTop: "1.25rem", fontSize: "0.78rem", color: "var(--faint)" }}>
          {intro ? "I review these requests personally. If a brief conversation looks useful, I will invite you to choose a time. There is no charge or obligation." : "I read every application personally. There is no cost and no obligation to apply, and nothing is charged until you decide to start."}
        </p>
      </div>
    </form>
  );
}
