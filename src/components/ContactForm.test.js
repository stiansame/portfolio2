import { expect, test } from "vitest";
import { invalidFields } from "./ContactForm.jsx";

const valid = { name: "Stian", email: "hei@stianrostad.no", subject: "Hello", message: "A message long enough" };
const names = (fields) => fields.map((f) => f.name);

test("valid values give no errors", () => {
  expect(invalidFields(valid)).toEqual([]);
});

test("an invalid e-mail address is reported", () => {
  expect(names(invalidFields({ ...valid, email: "hei@stianrostad" }))).toEqual(["email"]);
});

test("empty fields are skipped with onlyFilled, but reported on submit", () => {
  const values = { ...valid, subject: "", message: "short" };
  expect(names(invalidFields(values, true))).toEqual(["message"]);
  expect(names(invalidFields(values))).toEqual(["subject", "message"]);
});
