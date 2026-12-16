import { useState } from "react";
import { buttonOutline } from "../styles.js";

/**
 * Share / copy link button with a status message that screen readers read out.
 * @param {object} props
 * @param {string} props.title Title passed to the share menu.
 * @returns {JSX.Element} The button and the status message.
 */
export default function ShareButton({ title }) {
  const [message, setMessage] = useState("");

  /**
   * Opens the phone's share menu where there is one. Otherwise copies the page URL and shows "Link copied",
   * or a hint to copy the address bar if the browser blocks the clipboard. The message clears after 4 seconds.
   * @returns {Promise<void>}
   */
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
