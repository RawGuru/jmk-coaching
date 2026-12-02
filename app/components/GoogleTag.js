"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import {
  ADS_CONSENT_EVENT,
  ADS_CONSENT_KEY,
  getAdsConsent,
  setAdsConsent,
  syncGoogleAdsConsent,
} from "../lib/ads-consent";
import { GOOGLE_ADS_CONFIGURED } from "../lib/google-ads-config";
import styles from "./GoogleTag.module.css";

export default function GoogleTag() {
  const [choice, setChoice] = useState(null);
  const [ready, setReady] = useState(false);
  const [open, setOpen] = useState(false);
  const preferenceButton = useRef(null);
  const noticeHeading = useRef(null);
  const returnFocus = useRef(false);

  useEffect(() => {
    const refresh = () => {
      setChoice(getAdsConsent());
      syncGoogleAdsConsent();
      setReady(true);
    };
    const onStorage = (event) => {
      if (event.key === ADS_CONSENT_KEY || event.key === null) refresh();
    };
    refresh();
    window.addEventListener(ADS_CONSENT_EVENT, refresh);
    window.addEventListener("storage", onStorage);
    return () => {
      window.removeEventListener(ADS_CONSENT_EVENT, refresh);
      window.removeEventListener("storage", onStorage);
    };
  }, []);

  useEffect(() => {
    if (open) noticeHeading.current?.focus();
    if (returnFocus.current && choice !== null && !open) {
      preferenceButton.current?.focus();
      returnFocus.current = false;
    }
  }, [choice, open]);

  if (!GOOGLE_ADS_CONFIGURED || !ready) return null;

  const choose = (nextChoice) => {
    returnFocus.current = true;
    setAdsConsent(nextChoice);
    setOpen(false);
  };

  if (choice !== null && !open) {
    return (
      <button
        ref={preferenceButton}
        type="button"
        className={styles.preferences}
        onClick={() => setOpen(true)}
        aria-expanded="false"
        aria-controls="ad-measurement-options"
      >
        Privacy preferences
      </button>
    );
  }

  return (
    <aside
      className={styles.notice}
      id="ad-measurement-options"
      aria-labelledby="ad-measurement-title"
      onKeyDown={(event) => {
        if (event.key === "Escape" && choice !== null) {
          returnFocus.current = true;
          setOpen(false);
        }
      }}
    >
      <h2 ref={noticeHeading} tabIndex={-1} id="ad-measurement-title" className={styles.title}>Optional ad measurement</h2>
      <p>
        Allow Google to use cookies and visit information to show which ads lead
        to inquiries? Your application works either way.
      </p>
      <div className={styles.actions}>
        <button type="button" onClick={() => choose("granted")}>Allow</button>
        <button type="button" onClick={() => choose("denied")}>Decline</button>
      </div>
      <p className={styles.details}>
        Change your choice anytime. <Link href="/privacy">Privacy details</Link>
      </p>
    </aside>
  );
}
