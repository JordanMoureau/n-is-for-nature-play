"use client";

import { useEffect, useRef } from "react";
import styles from "./purchase.module.css";

export default function DownloadButton({ sessionId }) {
  const button = useRef(null);
  const started = useRef(null);

  useEffect(() => {
    if (started.current === sessionId) return;

    started.current = sessionId;
    button.current?.click();
  }, [sessionId]);

  return (
    <a
      ref={button}
      href={`/purchase-success/download?session_id=${encodeURIComponent(
        sessionId
      )}`}
      download
      referrerPolicy="no-referrer"
      className={styles.download}
    >
      Download your PDF
    </a>
  );
}
