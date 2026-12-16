import { useState } from "react";
import { buttonFilled, buttonOutline, section, sectionTitle } from "../styles.js";

// Fields, rules and messages from the contact form on stianrostad.no.
const fields = [
  {
    name: "name",
    label: "Name",
    placeholder: "your name",
    error: "Name must be at least 2 characters",
    valid: (v) => v.length >= 2,
  },
  {
    name: "email",
    label: "Email",
    placeholder: "your email-address",
    error: "Please enter a valid email address",
    valid: (v) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v),
  },
  {
    name: "subject",
    label: "Subject",
    placeholder: "the topic of your inquiry",
    error: "Subject must be at least 3 characters",
    valid: (v) => v.length >= 3,
  },
  {
    name: "message",
    label: "Message",
    placeholder: "tell me a bit about your project",
    error: "Message must be at least 10 characters",
    valid: (v) => v.length >= 10,
  },
];
const sent = { text: "Thanks! Your message has been sent.", success: true };
const failed = { text: "Could not send the message. Please try again, or email me directly.", success: false };
const empty = { name: "", email: "", subject: "", message: "" };
const inputClass =
  "w-full rounded-lg border border-foreground/15 bg-foreground/[0.03] px-4 py-2.5 caret-accent transition-colors focus:border-accent focus:bg-accent/8";

/**
 * Fields that fail validation. Values are trimmed before they are checked.
 * @param {{ name: string, email: string, subject: string, message: string }} values The current field values.
 * @param {boolean} [onlyFilled=false] Skip empty fields, so leaving a field shows only real mistakes.
 * @returns {Array<{ name: string, label: string, placeholder: string, error: string, valid: (value: string) => boolean }>}
 *   The invalid fields, in form order. Empty when everything is valid.
 */
// eslint-disable-next-line react-refresh/only-export-components -- exported only so ContactForm.test.js can test it
export function invalidFields(values, onlyFilled = false) {
  return fields.filter(({ name, valid }) => {
    const value = values[name].trim();
    return !(onlyFilled && value === "") && !valid(value);
  });
}

/**
 * The "Contact me" section: intro, e-mail link and the contact form. Shows an error under each invalid field
 * and a status message after sending. Posts to Netlify Forms.
 * @returns {JSX.Element} The section with id `contact`.
 */
export default function ContactForm() {
  const [values, setValues] = useState(empty);
  const [errors, setErrors] = useState([]);
  const [status, setStatus] = useState(null);
  const [sending, setSending] = useState(false);

  /**
   * Validates every field, then posts the form to Netlify Forms and shows a success or failure message.
   * @param {SubmitEvent} event The form's submit event.
   * @returns {Promise<void>}
   */
  async function handleSubmit(event) {
    event.preventDefault();
    setStatus(null);
    const found = invalidFields(values);
    setErrors(found);
    if (found.length > 0) return;

    setSending(true);
    try {
      // Netlify Forms: posted as an ordinary form to "/". The matching hidden form is in index.html.
      const res = await fetch("/", {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: new URLSearchParams(new FormData(event.target)).toString(),
      });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      setValues(empty);
      setStatus(sent);
    } catch {
      setStatus(failed);
    } finally {
      setSending(false);
    }
  }

  /**
   * Empties the fields and removes the errors and the status message.
   * @returns {void}
   */
  function clear() {
    setValues(empty);
    setErrors([]);
    setStatus(null);
  }

  return (
    <section id="contact" className={section}>
      <h2 className={sectionTitle}>Contact me</h2>
      <div className="grid gap-10 lg:grid-cols-[2fr_3fr]">
        <div className="space-y-6">
          <p className="leading-relaxed">
            Have a project or an idea? Send me a message and I’ll get back to you as soon as I can – usually within
            one working day.
          </p>
          <div>
            <p className="mb-2 text-sm font-semibold">Or reach me directly</p>
            <a href="mailto:hei@stianrostad.no" className="font-semibold text-accent hover:underline">
              hei@stianrostad.no
            </a>
          </div>
        </div>

        <form name="contact" onSubmit={handleSubmit} noValidate className="grid max-w-xl content-start gap-4">
          <input type="hidden" name="form-name" value="contact" />
          {/* Honeypot: hidden from people, often filled in by spam bots. Netlify drops those messages. */}
          <p hidden>
            <label>
              Leave this empty: <input name="bot-field" tabIndex={-1} autoComplete="off" />
            </label>
          </p>
          {fields.map(({ name, label, placeholder, error }) => {
            const Field = name === "message" ? "textarea" : "input";
            const invalid = errors.some((f) => f.name === name);
            return (
              <div key={name}>
                <label htmlFor={name} className="mb-1 block text-sm font-semibold">
                  {label}:
                </label>
                <Field
                  id={name}
                  name={name}
                  type={Field === "input" ? (name === "email" ? "email" : "text") : undefined}
                  required
                  placeholder={placeholder}
                  value={values[name]}
                  onChange={(e) => setValues({ ...values, [name]: e.target.value })}
                  onBlur={() => setErrors(invalidFields(values, true))}
                  aria-invalid={invalid || undefined}
                  aria-describedby={`${name}-error`}
                  className={name === "message" ? `${inputClass} min-h-28` : inputClass}
                />
                <p id={`${name}-error`} aria-live="polite" className="mt-1 min-h-5 text-sm text-accent italic">
                  {invalid && error}
                </p>
              </div>
            );
          })}
          <div className="flex gap-3 pt-2">
            <button type="submit" disabled={sending} className={buttonFilled}>
              {sending ? "Sending..." : "Send"}
            </button>
            <button type="button" onClick={clear} className={buttonOutline}>
              Clear Form
            </button>
          </div>
          <p aria-live="polite" className={`min-h-5 text-sm italic ${status?.success ? "text-green-600" : "text-red-600"}`}>
            {status?.text}
          </p>
        </form>
      </div>
    </section>
  );
}
