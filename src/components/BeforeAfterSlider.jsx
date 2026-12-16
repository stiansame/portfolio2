import { useState } from "react";

/**
 * Two screenshots on top of each other. A range input sets how much of the "before" image shows,
 * so the slider works with mouse, touch and the arrow keys, and screen readers announce the value.
 * @param {object} props
 * @param {string} props.before Path to the "before" screenshot.
 * @param {string} props.after Path to the "after" screenshot.
 * @param {string} props.alt What the screenshots show; prefixed with "Before:" and "After:".
 * @param {string} [props.caption] Caption under the slider. Defaults to a short how-to.
 * @returns {JSX.Element} A figure with both images, the slider and the caption.
 */
export default function BeforeAfterSlider({
  before,
  after,
  alt,
  caption = "Drag the slider, or use the arrow keys, to compare before and after.",
}) {
  const [position, setPosition] = useState(50);

  return (
    <figure>
      <div className="relative aspect-video overflow-hidden rounded-lg shadow-card has-[input:focus-visible]:outline-2 has-[input:focus-visible]:outline-offset-4 has-[input:focus-visible]:outline-accent">
        <img src={after} alt={`After: ${alt}`} className="absolute inset-0 size-full object-cover" />
        <img
          src={before}
          alt={`Before: ${alt}`}
          className="absolute inset-0 size-full object-cover"
          style={{ clipPath: `inset(0 ${100 - position}% 0 0)` }}
        />
        {/* Divider with a handle, following the slider value. Decorative: the input carries the meaning. */}
        <div aria-hidden="true" className="pointer-events-none absolute inset-y-0 w-0.5 bg-accent" style={{ left: `${position}%` }}>
          <span className="absolute top-1/2 left-1/2 flex size-9 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-2 border-accent bg-background text-sm font-bold text-accent">
            ⇆
          </span>
        </div>
        <span aria-hidden="true" className="pointer-events-none absolute top-3 left-3 rounded bg-background/90 px-2 py-0.5 text-sm font-semibold">
          Before
        </span>
        <span aria-hidden="true" className="pointer-events-none absolute top-3 right-3 rounded bg-background/90 px-2 py-0.5 text-sm font-semibold">
          After
        </span>
        <input
          type="range"
          min="0"
          max="100"
          value={position}
          onChange={(event) => setPosition(Number(event.target.value))}
          aria-label="Share of the before screenshot shown"
          aria-valuetext={`${position}% before, ${100 - position}% after`}
          className="absolute inset-0 size-full cursor-ew-resize opacity-0"
        />
      </div>
      <figcaption className="mt-2 text-sm text-foreground/70">{caption}</figcaption>
    </figure>
  );
}
