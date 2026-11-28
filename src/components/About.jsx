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

export default function About() {
  return (
    <section id="about" className={section}>
      <h2 className={sectionTitle}>About me</h2>
      <div className="grid gap-10 lg:grid-cols-[3fr_2fr]">
        <div className="max-w-2xl space-y-5 text-lg leading-relaxed">
          <p>
            I’m Stian Rostad, and I build websites that look great, are easy to use and work in practice. I take
            care of the whole project, from design and user experience to everything under the hood.
          </p>
          <p>
            You get clean work, clear communication and a solution that’s easy to maintain. Have a project in mind?
            Get in touch for a no-obligation chat.
          </p>
        </div>
        <div>
          <h3 className="mb-4 font-semibold">Tools and technologies</h3>
          <ul className="flex flex-wrap gap-2">
            {skills.map((skill) => (
              <li key={skill} className="rounded-lg border-2 border-accent px-3 py-1 text-sm font-semibold">
                {skill}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
