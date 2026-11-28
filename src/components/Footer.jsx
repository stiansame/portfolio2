const links = [
  { label: "GitHub", href: "https://github.com/stiansame" },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/stian-rostad-99a90750" },
  { label: "E-mail", href: "mailto:hei@stianrostad.no" },
];

export default function Footer() {
  return (
    <footer className="bg-surface">
      <div className="mx-auto flex max-w-6xl flex-wrap justify-between gap-4 px-4 py-8 text-sm">
        <p>© {new Date().getFullYear()} Stian Rostad</p>
        <ul className="flex gap-4">
          {links.map(({ label, href }) => (
            <li key={label}>
              <a href={href} className="text-accent hover:underline">
                {label}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </footer>
  );
}
