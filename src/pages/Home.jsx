import { useEffect } from "react";
import About from "../components/About.jsx";
import ContactForm from "../components/ContactForm.jsx";
import GitHubLink from "../components/GitHubLink.jsx";
import ProjectCarousel from "../components/ProjectCarousel.jsx";
import ProjectFan from "../components/ProjectFan.jsx";
import { buttonFilled, buttonIcon, buttonOutline, pageTitle, section, sectionTitle, subtitle } from "../styles.js";

/**
 * The home page: intro with the project fan, About me, the project carousel and Contact me.
 * Scrolls to `#projects`, `#about` or `#contact` when arriving from another page.
 * @returns {JSX.Element} The home page content.
 */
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
      <section className="grid items-center gap-10 md:grid-cols-2">
        <div>
          <h1 className={pageTitle}>Hi, I’m Stian</h1>
          <p className={`${subtitle} mt-3 text-accent`}>Frontend Developer</p>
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
        </div>
        <ProjectFan />
      </section>
      <About />
      <section id="projects" className={section}>
        <h2 className={sectionTitle}>See my work</h2>
        <ProjectCarousel />
      </section>
      <ContactForm />
    </>
  );
}
