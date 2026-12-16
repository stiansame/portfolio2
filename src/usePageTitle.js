import { useEffect } from "react";

/**
 * Sets the browser tab title while the page is shown and restores the previous one after.
 * Used instead of a <title> element, which React would add next to the one in index.html (two titles is invalid HTML).
 * @param {string} title The title to show in the browser tab.
 * @returns {void}
 */
export default function usePageTitle(title) {
  useEffect(() => {
    const previous = document.title;
    document.title = title;
    return () => {
      document.title = previous;
    };
  }, [title]);
}
