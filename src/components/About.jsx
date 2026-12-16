import { section, sectionTitle } from "../styles.js";

const skills = [
  "HTML",
  "CSS",
  "JavaScript",
  "TypeScript",
  "React",
  "Next.js",
  "Tailwind CSS",
  "PHP",
  "MySQL",
  "REST API",
  "WordPress",
  "Git",
];

/**
 * The "About me" section: framed photo with an "available" dot, the intro text, and the tools and technologies.
 * @returns {JSX.Element} The section with id `about`.
 */
export default function About() {
  return (
    <section id="about" className={section}>
      <h2 className={sectionTitle}>About me</h2>
      {/* Photo first, then the text; tools and technologies underneath both. */}
      <div className="grid items-start gap-8 sm:grid-cols-[auto_1fr]">
        {/* Accent frame like the sketch, black and white until hover. The green dot on the frame says "I'm on". */}
        <figure className="group relative w-40 rounded-lg border-2 border-accent p-1.5 md:w-48">
          <img
            src="/images/stian-profil-gta.jpg"
            alt="Illustrated portrait of Stian Rostad with a moustache, smiling with eyes closed, in a colourful shirt against a neon-lit beach street at sunset"
            width="800"
            height="800"
            loading="lazy"
            className="aspect-square w-full rounded-lg object-cover"
          />
          <span className="absolute -right-1.5 -bottom-1.5 flex size-4" title="Available">
            <span className="absolute inset-0 animate-ping rounded-full bg-green-500 opacity-60 motion-reduce:hidden" />
            <span className="relative size-4 rounded-full bg-green-500 ring-2 ring-background" />
          </span>
          <figcaption className="sr-only">Available for new projects</figcaption>
        </figure>
        <div className="max-w-2xl space-y-5 leading-relaxed">
          <p>
            I’m Stian, a frontend developer from Norway who likes turning ideas into fast, friendly websites.
            Design, user experience, code: I enjoy every part of the process, from the first sketch in Figma to the
            last line of code.
          </p>
          <p>
            I studied Frontend Development at Noroff, and when I’m not building something, I’m probably thinking
            about what to build next. Got an idea you want to make real?
            <br />
            Say hi.
          </p>
        </div>
      </div>
      <h3 className="mt-10 mb-4 font-semibold">Tools and technologies</h3>
      <ul className="flex flex-wrap gap-2">
        {skills.map((skill) => (
          <li key={skill} className="rounded-lg border-2 border-accent px-3 py-1 text-sm font-semibold">
            {skill}
          </li>
        ))}
      </ul>
    </section>
  );
}
