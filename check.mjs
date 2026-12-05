import assert from "node:assert/strict";
import { chromium } from "playwright-core";
const browser = await chromium.launch({ channel: "chrome" });
try {
  const page = await browser.newPage();
  const errors = [];
  page.on("pageerror", (error) => errors.push(error));
  await page.goto(new URL("index.html", import.meta.url).href);
  const rows = page.locator("dl");
  const inputs = page.locator("input");
  assert.ok((await rows.innerText()).includes("4000 × 2250 px"));
  assert.equal(await rows.locator("dd").count(), 6);
  for (const field of await inputs.all())
    assert.ok(await field.evaluate((node) => node.labels.length));
  for (const [index, value] of [200, 100, 1, 1].entries())
    await inputs.nth(index).fill(String(value));
  assert.ok((await rows.innerText()).includes("100 × 100 px"));
  await page.getByRole("button", { name: "Square", exact: true }).click();
  assert.deepEqual(
    await inputs.evaluateAll((nodes) => nodes.map((node) => node.value)),
    ["3000", "2000", "1", "1"],
  );
  await page.getByRole("button", { name: "Portrait", exact: true }).click();
  assert.deepEqual(
    await inputs.evaluateAll((nodes) => nodes.map((node) => node.value)),
    ["4000", "3000", "4", "5"],
  );
  await page.getByRole("button", { name: "Cinema", exact: true }).click();
  assert.deepEqual(
    await inputs.evaluateAll((nodes) => nodes.map((node) => node.value)),
    ["6000", "4000", "21", "9"],
  );
  await page.getByRole("button", { name: "Story", exact: true }).click();
  assert.deepEqual(
    await inputs.evaluateAll((nodes) => nodes.map((node) => node.value)),
    ["3024", "4032", "9", "16"],
  );
  await page.locator("#reset").click();
  assert.ok((await rows.innerText()).includes("4000 × 2250 px"));
  await page.setViewportSize({ width: 320, height: 640 });
  assert.ok(
    await page.evaluate(() => document.documentElement.scrollWidth <= 320),
  );
  assert.deepEqual(errors, []);
} finally {
  await browser.close();
}
