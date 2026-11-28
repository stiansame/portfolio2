import { useState } from "react";

// The slider from portfolio1/stianrostad.no: a dot that bounces across, blue in light mode and red in dark mode.
const slider =
  "m-2 box-content h-4 w-10 cursor-pointer appearance-none rounded-full p-[0.1rem] origin-[0.6rem_50%] [background:radial-gradient(farthest-side,#15202a_96%,#0000)_var(--p,0%)/1rem_content-box_no-repeat,var(--c,#00b7ff)] [transition:transform_cubic-bezier(0,300,1,300)_0.5s,background_0.3s_0.1s_ease-in] checked:origin-[calc(100%-0.6rem)_50%] checked:[transform:rotate(0.1deg)] checked:[--c:#ee4238] checked:[--p:100%] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent";

export default function ThemeToggle() {
  const [dark, setDark] = useState(() => document.documentElement.classList.contains("dark"));

  function toggle() {
    document.documentElement.classList.toggle("dark", !dark);
    try {
      localStorage.setItem("theme", dark ? "light" : "dark");
    } catch {
      // Storage blocked: the theme still switches, it just isn't remembered.
    }
    setDark(!dark);
  }

  return <input type="checkbox" checked={dark} onChange={toggle} aria-label="Dark mode" className={slider} />;
}
