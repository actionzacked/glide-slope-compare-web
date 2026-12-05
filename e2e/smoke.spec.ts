import { expect, test } from "@playwright/test";

test("the built site shows the labelled profile canvas", async ({ page }) => {
  await page.goto("/");

  await expect(page.getByRole("img", { name: "Glide profile" })).toBeVisible();
});

test("the aircraft panel shows the example aircraft's glide numbers", async ({
  page,
}) => {
  await page.goto("/");

  const panel = page.getByRole("complementary", { name: "Aircraft" });
  const card = panel.getByRole("article", { name: "Example 9:1" });
  await expect(card).toContainText("4.4 NM");
  await expect(card).toContainText("4 min 6 s");
  await expect(card).toContainText("731 fpm");
});
