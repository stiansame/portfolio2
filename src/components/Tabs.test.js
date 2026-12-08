import { expect, test } from "vitest";
import { tabAfterKey } from "./Tabs.jsx";

test("Right and Left move one tab and wrap around", () => {
  expect(tabAfterKey("ArrowRight", 0, 2)).toBe(1);
  expect(tabAfterKey("ArrowRight", 1, 2)).toBe(0);
  expect(tabAfterKey("ArrowLeft", 0, 2)).toBe(1);
  expect(tabAfterKey("ArrowLeft", 2, 3)).toBe(1);
});

test("Home and End go to the first and last tab", () => {
  expect(tabAfterKey("Home", 2, 3)).toBe(0);
  expect(tabAfterKey("End", 0, 3)).toBe(2);
});

test("other keys do not move", () => {
  expect(tabAfterKey("Enter", 1, 3)).toBeNull();
  expect(tabAfterKey("ArrowDown", 1, 3)).toBeNull();
});
