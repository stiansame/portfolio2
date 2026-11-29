// Button with a background that sweeps in from the left on hover (btn-sweep in new_portfolio).
const sweep =
  "relative z-0 inline-flex items-center whitespace-nowrap justify-center gap-2 overflow-hidden border-2 border-accent font-semibold transition-colors duration-500 before:absolute before:inset-y-0 before:left-0 before:-z-10 before:w-0 before:transition-[width] before:duration-500 hover:before:w-full motion-reduce:before:transition-none disabled:opacity-60";
const outline = `${sweep} bg-background text-accent before:bg-accent hover:text-background`;

export const buttonOutline = `${outline} rounded-lg px-5 py-2`;
export const buttonFilled = `${sweep} rounded-lg px-5 py-2 bg-accent text-background before:bg-background hover:text-accent`;
export const buttonIcon = `${outline} size-10 rounded-full`;
// scroll-mt keeps section titles clear of the sticky header when jumping to #projects, #about or #contact.
export const section = "scroll-mt-20 py-16";
// Type scale: page title 36–48 px, section title 28–32 px, subtitle 24 px. Intro text is text-lg, body is the 16 px default.
export const pageTitle = "text-[clamp(2.25rem,5vw,3rem)] leading-tight font-bold tracking-tight";
export const sectionTitle = "mb-8 text-[clamp(1.75rem,3vw,2rem)] font-bold text-accent";
export const subtitle = "text-2xl font-bold";
