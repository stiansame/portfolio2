import { useState } from "react";
import { buttonOutline } from "../styles.js";

// Opens the phone's share menu where there is one, otherwise copies the page link.
export default function ShareButton({ title }) {
  const [message, setMessage] = useState("");

  async function share() {
    const url = location.href;
    if (navigator.share) {
      try {
        await navigator.share({ title, url });
      } catch {
        // The visitor closed the share menu.
      }
      return;
    }
    try {
      await navigator.clipboard.writeText(url);
      setMessage("Link copied");
    } catch {
      // Clipboard blocked by the browser: the visitor can still copy the address bar.
      setMessage("Could not copy. Copy the link from the address bar.");
    }
    setTimeout(() => setMessage(""), 4000);
  }

  return (
    <div className="flex flex-wrap items-center gap-3">
      <button type="button" onClick={share} className={`${buttonOutline} text-sm`}>
        Share / copy link
      </button>
      <span aria-live="polite" className="text-sm text-accent">
        {message}
      </span>
    </div>
  );
}
