import { expect, test } from "@playwright/test";

test("support page shows operator notes workspace", async ({ page }) => {
  await page.goto("/support");

  await expect(
    page.getByRole("heading", { name: "Support Operator Workspace" }),
  ).toBeVisible();
  await expect(page.getByText("Operator notes", { exact: true })).toBeVisible();
  await expect(page.getByRole("textbox", { name: "Message" })).toBeVisible();
});
