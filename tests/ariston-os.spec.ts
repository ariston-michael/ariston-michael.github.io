import { test, expect, type Page } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";
import { email, githubUrl, linkedInUrl, projects } from "../lib/content";
import { siteUrl } from "../lib/site";
import { buildVCard, vCardPath } from "../lib/card";

async function noOverflow(page: Page) {
  expect(
    await page.evaluate(
      () => document.documentElement.scrollWidth <= innerWidth,
    ),
  ).toBe(true);
  const clipped = await page
    .locator("h1,h2,h3,p,a,button,article,nav")
    .evaluateAll((elements) =>
      elements
        .filter((element) => {
          if (element.classList.contains("skip-link")) return false;
          const rect = element.getBoundingClientRect();
          return (
            rect.width > 0 &&
            (rect.left < -1 ||
              rect.right > innerWidth + 1 ||
              (element as HTMLElement).scrollWidth >
                (element as HTMLElement).clientWidth + 1)
          );
        })
        .map((element) => ({
          tag: element.tagName,
          text: element.textContent?.slice(0, 60),
          display: getComputedStyle(element).display,
          client: (element as HTMLElement).clientWidth,
          scroll: (element as HTMLElement).scrollWidth,
          left: element.getBoundingClientRect().left,
          right: element.getBoundingClientRect().right,
        })),
    );
  expect(clipped).toEqual([]);
}
for (const width of [
  320, 360, 375, 390, 430, 600, 768, 820, 1024, 1280, 1440, 1920, 2560,
]) {
  test(`workspace reflows at ${width}px`, async ({ page }) => {
    const errors: string[] = [];
    page.on("pageerror", (error) => errors.push(error.message));
    await page.setViewportSize({ width, height: 900 });
    await page.goto("/");
    await expect(page.getByRole("heading", { level: 1 })).toHaveText(
      "AristonMichael.",
    );
    await expect(page.locator(".project-file")).toHaveCount(4);
    await noOverflow(page);
    for (const height of [430, 1100]) {
      await page.setViewportSize({ width, height });
      await noOverflow(page);
    }
    const targets = await page
      .locator(
        ".site-header a,.hero-actions a,.contact-links a,.filter-group button",
      )
      .evaluateAll(
        (elements) =>
          elements
            .map((element) => element.getBoundingClientRect())
            .filter((rect) => rect.height < 44 || rect.width < 44).length,
      );
    expect(targets).toBe(0);
    expect(errors).toEqual([]);
  });
}
for (const width of [320, 375, 430, 768, 1440]) {
  test(`NFC card has phone-friendly links at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 812 });
    const response = await page.goto("/card/");
    expect(response?.status()).toBe(200);
    await expect(page.getByRole("heading", { level: 1 })).toHaveText(
      "Ariston Michael",
    );
    const portrait = page.locator("[data-portrait]");
    await expect(portrait).toBeVisible();
    if ((await portrait.getAttribute("data-portrait")) === "photo") {
      await expect(portrait).toHaveAttribute(
        "alt",
        "Portrait of Ariston Michael",
      );
      await expect(portrait).toHaveAttribute(
        "src",
        "/images/ariston-profile.webp",
      );
      await expect
        .poll(() =>
          portrait.evaluate((img: HTMLImageElement) => img.naturalWidth),
        )
        .toBeGreaterThan(0);
    } else {
      await expect(portrait).toHaveAccessibleName(
        /placeholder for Ariston Michael/,
      );
    }
    await expect(page.getByRole("link", { name: /^LinkedIn/ })).toHaveAttribute(
      "href",
      linkedInUrl,
    );
    await expect(page.getByRole("link", { name: /^GitHub/ })).toHaveAttribute(
      "href",
      githubUrl,
    );
    await expect(page.getByRole("link", { name: /^Email/ })).toHaveAttribute(
      "href",
      `mailto:${email}`,
    );
    await expect(
      page.getByRole("link", { name: /^Visit Portfolio/ }),
    ).toHaveAttribute("href", "/");
    await expect(page.locator('link[rel="canonical"]')).toHaveAttribute(
      "href",
      `${siteUrl}/card/`,
    );
    await noOverflow(page);
    for (const link of await page.locator("[data-action]").all()) {
      const box = await link.boundingBox();
      expect(box?.height).toBeGreaterThanOrEqual(48);
      expect(box?.width).toBeGreaterThanOrEqual(240);
    }
  });
}
test("project explorer filters with keyboard and opens case studies", async ({
  page,
}) => {
  await page.goto("/");
  const filter = page.getByRole("button", { name: "Web & data", exact: true });
  await filter.focus();
  await page.keyboard.press("Enter");
  await expect(filter).toHaveAttribute("aria-pressed", "true");
  await expect(page.locator(".project-file")).toHaveCount(2);
  await expect(page.getByRole("status")).toHaveText("2 projects");
  await expect(page.locator(".project-file h3")).toHaveText([
    "GridIQ",
    "FireGuard XR",
  ]);
  await page.getByRole("button", { name: "Interactive", exact: true }).click();
  await expect(page.locator(".project-file h3")).toHaveText([
    "AirControl",
    "Chicken Shooter",
  ]);
  await page.getByRole("button", { name: "All projects", exact: true }).click();
  await expect(page.locator(".project-file")).toHaveCount(4);
  await page.getByRole("link", { name: "Open case study for AirControl" }).click();
  await expect(page).toHaveURL(/\/projects\/aircontrol\/$/);
  await page.getByRole("link", { name: "All projects" }).click();
  await expect(page).toHaveURL(/\/#projects$/);
  await expect(page.locator("#projects")).toBeInViewport();
});
test("skip link and every main navigation destination work", async ({
  page,
  browserName,
}) => {
  await page.goto("/");
  // macOS WebKit uses Option-Tab for links unless full keyboard navigation is enabled.
  await page.keyboard.press(
    browserName === "webkit" && process.platform === "darwin"
      ? "Alt+Tab"
      : "Tab",
  );
  await expect(
    page.getByRole("link", { name: "Skip to content" }),
  ).toBeFocused();
  await page.keyboard.press("Enter");
  await expect(page.locator("main")).toBeFocused();
  for (const section of ["Projects", "Experience", "Skills", "Contact"]) {
    await page
      .getByRole("navigation", { name: "Main navigation" })
      .getByRole("link", { name: section, exact: true })
      .click();
    await expect(page.locator(`#${section.toLowerCase()}`)).toBeInViewport();
  }
  await page.getByRole("link", { name: "Open contact card" }).click();
  await expect(page).toHaveURL(/\/card\/$/);
});
test("vCard downloads only the approved contact fields", async ({
  page,
  request,
}) => {
  await page.goto("/card/");
  const downloadPromise = page.waitForEvent("download");
  await page.getByRole("link", { name: /^Save Contact/ }).click();
  const download = await downloadPromise;
  expect(download.suggestedFilename()).toBe("ariston-michael.vcf");
  expect(await download.failure()).toBeNull();
  const response = await request.get(vCardPath);
  expect(response.ok()).toBe(true);
  expect(await response.text()).toBe(buildVCard());
});
for (const project of projects) {
  test(`${project.name} notes preserve scope and reflow`, async ({ page }) => {
    for (const width of [320, 768, 1440]) {
      await page.setViewportSize({ width, height: 900 });
      const response = await page.goto(`/projects/${project.id}/`);
      expect(response?.status()).toBe(200);
      await expect(page.getByRole("heading", { level: 1 })).toHaveText(
        project.name,
      );
      await expect(page.locator('link[rel="canonical"]')).toHaveAttribute(
        "href",
        `${siteUrl}/projects/${project.id}/`,
      );
      await expect(page.getByText(project.study!.boundary)).toBeVisible();
      await noOverflow(page);
    }
  });
}
for (const path of ["/", "/card/", "/projects/fireguard/", "/missing-page/"]) {
  for (const width of [375, 1440]) {
    test(`WCAG scan ${path} at ${width}px`, async ({ page }) => {
      await page.setViewportSize({ width, height: 900 });
      await page.goto(path);
      const result = await new AxeBuilder({ page })
        .withTags(["wcag2a", "wcag2aa", "wcag21aa", "wcag22aa"])
        .analyze();
      expect(result.violations).toEqual([]);
    });
  }
}
test("static content, contact routes and filters fallback work without JavaScript", async ({
  browser,
}) => {
  const context = await browser.newContext({
    javaScriptEnabled: false,
    viewport: { width: 375, height: 812 },
  });
  const page = await context.newPage();
  await page.goto(`${test.info().project.use.baseURL}/`);
  await expect(page.locator(".project-file")).toHaveCount(4);
  await page
    .getByRole("link", { name: "Open case study for GridIQ" })
    .click();
  await expect(page.getByRole("heading", { level: 1 })).toHaveText(
    "GridIQ",
  );
  await page.goto(`${test.info().project.use.baseURL}/card/`);
  await expect(page.getByRole("link", { name: /^Save Contact/ })).toBeVisible();
  await noOverflow(page);
  await context.close();
});
test("reduced motion keeps navigation instant and content visible", async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/");
  expect(
    await page.evaluate(
      () => getComputedStyle(document.documentElement).scrollBehavior,
    ),
  ).toBe("auto");
  await page.getByRole("link", { name: "Explore my work" }).click();
  await expect(page.locator("#projects")).toBeInViewport();
  await expect(page.locator(".project-file")).toHaveCount(4);
});
test("static assets and local links exist; withheld media stay excluded", async ({
  page,
  request,
}) => {
  await page.goto("/");
  const links = await page
    .locator("a[href]")
    .evaluateAll((elements) => [
      ...new Set(elements.map((element) => element.getAttribute("href")!)),
    ]);
  for (const href of links.filter((href) => href.startsWith("/"))) {
    expect((await request.get(href)).status(), href).toBe(200);
  }
  for (const href of links.filter((href) => href.startsWith("#"))) {
    await expect(page.locator(href)).toHaveCount(1);
  }
  for (const file of [
    "fireguard-demo-1280.mp4",
    "fireguard-dashboard-1600.jpg",
    "fireguard-forecast-analysis-1600.jpg",
    "fireguard-analytics-1600.jpg",
  ]) {
    expect(
      (await request.get(`/media/projects/fireguard-xr/${file}`)).status(),
    ).toBe(404);
  }
  const image = await request.get(
    "/media/projects/fireguard-xr/fireguard-simulation-1120.jpg",
  );
  expect(image.status()).toBe(200);
  expect((await image.body()).length).toBe(45366);
  await page.goto("/missing-page/");
  await page.getByRole("link", { name: "Return to Ariston OS" }).click();
  await expect(page).toHaveURL("/");
});
test("touch card navigation works on a phone", async ({ browser }) => {
  const context = await browser.newContext({
    hasTouch: true,
    isMobile: test.info().project.name !== "firefox",
    viewport: { width: 390, height: 844 },
  });
  const page = await context.newPage();
  await page.goto(`${test.info().project.use.baseURL}/`);
  await page
    .getByRole("link", { name: "Contact card", exact: false })
    .first()
    .tap();
  await expect(page).toHaveURL(/\/card\/$/);
  await noOverflow(page);
  await context.close();
});

test("project demos play inline and link to the full projects", async ({ page }) => {
  for (const path of ["/", "/projects/aircontrol/"]) {
    await page.goto(path);
    const clip = page.locator(".project-demo video");
    await expect(clip).toHaveJSProperty("loop", true);
    await expect(clip).toHaveJSProperty("muted", true);
    await expect(page.getByRole("link", { name: "Full video on YouTube" })).toHaveAttribute("href", "https://youtu.be/0VTlIwGt77s");
    await clip.scrollIntoViewIfNeeded();
    await expect(page.getByRole("button", { name: "Pause demo" })).toBeVisible();
    await expect(clip).toHaveJSProperty("controls", false);
    await expect.poll(() => clip.evaluate((video: HTMLVideoElement) => video.currentTime)).toBeGreaterThan(0);
    await page.getByRole("button", { name: "Pause demo" }).click();
    await expect(clip).toHaveJSProperty("paused", true);
    await page.getByRole("button", { name: "Play demo" }).click();
    await expect(clip).toHaveJSProperty("paused", false);
  }
  for (const path of ["/", "/projects/energy/"]) {
    await page.goto(path);
    const dashboard = page.getByRole("img", { name: /Open GridIQ/ });
    await dashboard.scrollIntoViewIfNeeded();
    await dashboard.evaluate((img: HTMLImageElement) => img.decode());
    await expect(page.getByRole("link", { name: "Explore GridIQ" })).toHaveAttribute("href", "https://gridiq-five.vercel.app/");
  }
});


test("reduced motion leaves the gesture demo paused", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/projects/aircontrol/");
  const clip = page.locator(".project-demo video");
  await clip.scrollIntoViewIfNeeded();
  await expect(page.getByRole("button", { name: "Play demo" })).toBeVisible();
  await expect(clip).toHaveJSProperty("paused", true);
});

test("arcade panel supports play, pause and puzzle turns", async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 700 });
  await page.goto("/");
  await page.locator("#contact + #arcade").getByRole("link", { name: "Launch Arcade" }).click();
  await expect(page).toHaveURL(/\/games\/$/);
  await noOverflow(page);
  await page.getByRole("button", { name: "Start game" }).click();
  const status = page.getByRole("status");
  await expect(status).toContainText("1/36");
  await page.keyboard.press("Escape");
  await expect(status).toContainText("Paused");
  await page.getByRole("button", { name: /Pixel Pairs/ }).click();
  await page.getByRole("button", { name: "Tile 1, hidden" }).click();
  await page.getByRole("button", { name: "Tile 2, hidden" }).click();
  await expect(status).toContainText("Turns 1");
  await page.getByRole("button", { name: /Switchboard/ }).click();
  for (const id of [1, 4, 6, 10, 15]) {
    await page.getByRole("button", { name: new RegExp("Tile " + id + ",") }).click();
  }
  await expect(status).toContainText("Solved!");
  await page.getByRole("button", { name: "Restart" }).click();
  await expect(status).toContainText("Turns 0");
  await noOverflow(page);
  await page.setViewportSize({ width: 1440, height: 900 });
  await noOverflow(page);
});

test("Snake grows, turns, pauses and restarts after a wall collision", async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 720 });
  await page.goto("/games/");
  await page.getByRole("button", { name: /Snake/ }).click();
  await noOverflow(page);
  const status = page.getByRole("status");
  const head = page.getByRole("img", { name: /Snake board/ }).locator("g").nth(1);
  await page.clock.install();
  await page.clock.pauseAt(new Date(Date.now() + 2000));
  await page.getByRole("button", { name: "Start game" }).click();
  await page.keyboard.press("ArrowLeft");
  await page.clock.runFor(900);
  await expect(status).toContainText("Score 1");
  await page.keyboard.press("ArrowUp");
  await page.clock.runFor(220);
  await expect(head).toHaveAttribute("transform", "translate(210 150)");
  await page.getByRole("button", { name: "Move right" }).click();
  await page.clock.runFor(220);
  await expect(head).toHaveAttribute("transform", "translate(230 150)");
  await page.keyboard.press("Escape");
  await page.clock.runFor(3000);
  await expect(status).toContainText("Paused");
  await page.getByRole("button", { name: "Resume" }).click();
  await page.clock.runFor(2000);
  await expect(status).toContainText("Game over");
  await page.getByRole("button", { name: "Play again" }).click();
  await expect(status).toContainText("Score 0");
});
