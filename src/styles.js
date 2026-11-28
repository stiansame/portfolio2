// Button with a background that sweeps in from the left on hover (btn-sweep in new_portfolio).
const button =
  "relative z-0 inline-flex items-center gap-2 overflow-hidden rounded-lg border-2 border-accent px-5 py-2 font-semibold transition-colors duration-500 before:absolute before:inset-y-0 before:left-0 before:-z-10 before:w-0 before:transition-[width] before:duration-500 hover:before:w-full motion-reduce:before:transition-none";

export const buttonOutline = `${button} bg-background text-accent before:bg-accent hover:text-background`;
export const buttonFilled = `${button} bg-accent text-background before:bg-background hover:text-accent`;
