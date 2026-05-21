import { expect, test } from "@playwright/test";

test("user chat page shows multimodal composer", async ({ page }) => {
  await page.goto("/chat");

  await expect(
    page.getByRole("heading", { name: "Customer Service Assistant" }),
  ).toBeVisible();
  await expect(page.getByRole("textbox", { name: "Message" })).toBeVisible();
  await expect(page.getByRole("button", { name: "Add image" })).toBeVisible();
  await expect(page.getByRole("button", { name: "Add audio" })).toBeVisible();
});
