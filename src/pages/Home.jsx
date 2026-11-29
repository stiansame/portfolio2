import { useEffect } from "react";
import About from "../components/About.jsx";
import ContactForm from "../components/ContactForm.jsx";
import GitHubLink from "../components/GitHubLink.jsx";
import ProjectCarousel from "../components/ProjectCarousel.jsx";
import { buttonFilled, buttonIcon, buttonOutline, section, sectionTitle } from "../styles.js";

export default function Home() {
  // Coming from another page to /#contact: the browser looks for the section before React has drawn it.
  useEffect(() => {
    document.getElementById(location.hash.slice(1))?.scrollIntoView();
  }, []);

  return (
    <>
      {/* Lives here, not in index.html, so a project page can set its own description without a duplicate. */}
      <meta
        name="description"
        content="Frontend projects by Stian Rostad, built during the Frontend Development studies at Noroff."
      />
      <section>
        <h1 className="text-[clamp(2.5rem,5vw,4rem)] leading-tight font-bold tracking-tight">Hi, I’m Stian</h1>
        <p className="mt-3 text-[clamp(1.4rem,2.4vw,2.1rem)] font-bold text-accent">Frontend Developer</p>
        <p className="mt-5 max-w-xl text-lg leading-relaxed">
          Projects from my Frontend Development studies at Noroff, polished and documented. Open a card to read
          how each was built and what I improved.
        </p>
        <div className="mt-7 flex flex-wrap gap-3">
          <a href="#contact" className={buttonFilled}>
            Say hi
          </a>
          <a href="#projects" className={buttonOutline}>
            See my work
          </a>
          <GitHubLink className={buttonIcon} />
        </div>
      </section>
      <section id="projects" className={section}>
        <h2 className={sectionTitle}>See my work</h2>
        <ProjectCarousel />
      </section>
      <About />
      <ContactForm />
    </>
  );
}
