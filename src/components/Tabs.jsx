import { useId, useRef, useState } from "react";

/**
 * The tab a key moves to from tab `index` of `count`: Left/Right wrap around, Home and End go to the first and last.
 * Returns null for any other key.
 * @param {string} key The `KeyboardEvent.key` that was pressed.
 * @param {number} index Index of the selected tab.
 * @param {number} count Number of tabs.
 * @returns {number | null} Index of the tab to select, or null when the key does not move between tabs.
 */
// eslint-disable-next-line react-refresh/only-export-components -- exported only so Tabs.test.js can test it
export function tabAfterKey(key, index, count) {
  if (key === "ArrowRight") return (index + 1) % count;
  if (key === "ArrowLeft") return (index - 1 + count) % count;
  if (key === "Home") return 0;
  if (key === "End") return count - 1;
  return null;
}

/**
 * Accessible tabs (WAI-ARIA tabs pattern, automatic activation): only the selected tab is in the tab order,
 * and the arrow keys, Home and End move between tabs. The first tab is selected.
 * @param {object} props
 * @param {string} props.label Accessible name of the tab list.
 * @param {Array<{ id: string, label: string, content: React.ReactNode }>} props.tabs The tabs, in order.
 * @returns {JSX.Element} The tab list and one panel per tab.
 */
export default function Tabs({ label, tabs }) {
  const [selected, setSelected] = useState(0);
  const buttons = useRef([]);
  const baseId = useId();
  /**
   * @param {string} id The tab's id.
   * @returns {string} A page-unique id for the tab button.
   */
  const tabId = (id) => `${baseId}-tab-${id}`;
  /**
   * @param {string} id The tab's id.
   * @returns {string} A page-unique id for the tab panel.
   */
  const panelId = (id) => `${baseId}-panel-${id}`;

  /**
   * Moves to and selects the tab given by `tabAfterKey`, and focuses it.
   * @param {React.KeyboardEvent} event Key press on the tab list.
   * @returns {void}
   */
  function handleKeyDown(event) {
    const next = tabAfterKey(event.key, selected, tabs.length);
    if (next === null) return;
    event.preventDefault();
    setSelected(next);
    buttons.current[next].focus();
  }

  return (
    <div>
      <div role="tablist" aria-label={label} onKeyDown={handleKeyDown} className="flex flex-wrap gap-2 border-b-2 border-accent">
        {tabs.map(({ id, label: tabLabel }, i) => (
          <button
            key={id}
            ref={(el) => {
              buttons.current[i] = el;
            }}
            type="button"
            role="tab"
            id={tabId(id)}
            aria-selected={i === selected}
            aria-controls={panelId(id)}
            tabIndex={i === selected ? 0 : -1}
            onClick={() => setSelected(i)}
            className={`-mb-0.5 rounded-t-lg border-2 border-accent px-4 py-2 font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent ${
              i === selected ? "bg-accent text-background" : "border-transparent text-accent hover:border-accent/40"
            }`}
          >
            {tabLabel}
          </button>
        ))}
      </div>
      {tabs.map(({ id, content }, i) => (
        <div key={id} role="tabpanel" id={panelId(id)} aria-labelledby={tabId(id)} hidden={i !== selected} className="pt-8">
          {content}
        </div>
      ))}
    </div>
  );
}
