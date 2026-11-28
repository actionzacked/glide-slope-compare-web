import { expect, test, type Page } from "@playwright/test";

function aircraftPanel(page: Page) {
  return page.getByRole("complementary", { name: "Aircraft" });
}

async function expectCards(page: Page, names: string[]) {
  const cards = aircraftPanel(page).getByRole("article");
  await expect(cards).toHaveCount(names.length);
  for (const [index, name] of names.entries()) {
    await expect(cards.nth(index)).toHaveAccessibleName(name);
  }
}

test("opens comparing Example 9:1 and Example 12:1", async ({ page }) => {
  await page.goto("/");

  await expectCards(page, ["Example 9:1", "Example 12:1"]);
});

test("Add aircraft adds a card for a new aircraft", async ({ page }) => {
  await page.goto("/");

  await page.getByRole("button", { name: "Add aircraft" }).click();

  await expect(
    aircraftPanel(page).getByRole("article", { name: "Aircraft 3" }),
  ).toBeVisible();
});

test("the trash can removes its aircraft", async ({ page }) => {
  await page.goto("/");

  await page.getByRole("button", { name: "Remove Example 9:1" }).click();

  await expectCards(page, ["Example 12:1"]);
});

test("a glide ratio of 0 says why and shows a dash for the glide distance", async ({
  page,
}) => {
  await page.goto("/");
  const card = aircraftPanel(page).getByRole("article", {
    name: "Example 9:1",
  });

  await card.getByLabel("Glide ratio").fill("0");

  await expect(card.getByLabel("Glide ratio")).toHaveAccessibleDescription(
    "Glide ratio can't be 0 or below.",
  );
  await expect(card.getByRole("definition").first()).toHaveText("—");
});

test("an invalid field is marked invalid for screen readers", async ({
  page,
}) => {
  await page.goto("/");
  const card = aircraftPanel(page).getByRole("article", {
    name: "Example 9:1",
  });

  await card.getByLabel("Starting altitude").fill("-100");

  await expect(card.getByLabel("Starting altitude")).toHaveAttribute(
    "aria-invalid",
    "true",
  );
});

test("a collapsed card is one row showing its glide distance", async ({
  page,
}) => {
  await page.goto("/");
  const card = aircraftPanel(page).getByRole("article", {
    name: "Example 9:1",
  });

  await card
    .getByRole("button", { name: "Show details for Example 9:1" })
    .click();

  await expect(card.getByRole("textbox")).toHaveCount(0);
  await expect(card).toContainText("4.4 NM");
});

test("picking a colour gives the aircraft that colour", async ({ page }) => {
  await page.goto("/");
  const card = aircraftPanel(page).getByRole("article", {
    name: "Example 9:1",
  });

  await card
    .getByRole("button", { name: "Colour for Example 9:1: Blue" })
    .click();
  await card.getByRole("radio", { name: "Teal" }).check();

  await expect(
    card.getByRole("button", { name: "Colour for Example 9:1: Teal" }),
  ).toBeVisible();
});
