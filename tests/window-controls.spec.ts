import { expect, test } from "@playwright/test";

for (const width of [320, 1440]) {
  for (const route of ["/", "/card/", "/games/"]) {
    test(`window actions work at ${width}px on ${route}`, async ({ page }) => {
      await page.setViewportSize({ width, height: 900 });
      await page.goto(route);
      const windows = page.locator("[data-window]");
      const count = await windows.count();
      expect(count).toBeGreaterThan(0);
      for (let i = 0; i < count; i++) {
        const window = windows.nth(i);
        const title = await window.getAttribute("data-window");
        const minimize = window.getByRole("button", { name: `Minimize ${title}`, exact: true });
        await minimize.click();
        await expect(window).toHaveAttribute("data-window-state", "minimized");
        expect(await window.boundingBox()).toMatchObject({ height: expect.any(Number) });
        expect((await window.boundingBox())!.height).toBeLessThan(150);
        await window.getByRole("button", { name: `Restore ${title}`, exact: true }).click();
        await expect(window).toHaveAttribute("data-window-state", "normal");
        await window.getByRole("button", { name: `Maximize ${title}`, exact: true }).click();
        await expect(window).toHaveAttribute("data-window-state", "maximized");
        const rect = (await window.boundingBox())!;
        expect(rect.x).toBeGreaterThanOrEqual(0);
        expect(rect.width).toBeGreaterThan(width - 30);
        expect(rect.height).toBeGreaterThan(870);
        expect(await window.evaluate(el => el.scrollWidth <= el.clientWidth + 1)).toBe(true);
        await page.keyboard.press("Escape");
        await expect(window).toHaveAttribute("data-window-state", "normal");
        await window.getByRole("button", { name: `Close ${title}`, exact: true }).click();
        const reopen = window.getByRole("button", { name: `Reopen ${title}`, exact: true });
        await expect(reopen).toBeFocused();
        await page.keyboard.press("Enter");
        await expect(window).toHaveAttribute("data-window-state", "normal");
        await expect(minimize).toBeFocused();
      }
      await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
    });
  }
}

test("window controls stay out of the no-JavaScript experience", async ({ browser }) => {
  const context = await browser.newContext({ javaScriptEnabled: false });
  const page = await context.newPage();
  for (const route of ["/", "/card/", "/games/"]) {
    await page.goto(route);
    await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
    await expect(page.getByRole("button", { name: /^Minimize / })).toHaveCount(0);
  }
  await context.close();
});
