import { buttonFilled, buttonOutline } from "../styles.js";

export default function Home() {
  return (
    <section>
      <h1 className="text-[clamp(2.5rem,5vw,4rem)] leading-tight font-bold tracking-tight">Hi, I’m Stian</h1>
      <p className="mt-3 text-[clamp(1.4rem,2.4vw,2.1rem)] font-bold text-accent">Frontend Developer</p>
      <p className="mt-5 max-w-xl text-lg leading-relaxed">
        Projects from my Frontend Development studies at Noroff, polished and documented. Open a card to read
        how each was built and what I improved.
      </p>
      <div className="mt-7 flex flex-wrap gap-3">
        <a href="#projects" className={buttonFilled}>
          See projects
        </a>
        <a href="https://github.com/stiansame" className={buttonOutline}>
          GitHub profile
        </a>
      </div>
    </section>
  );
}
