import { test, expect } from '@playwright/test';

test('home is lab-wide and artist-first, Ramanujan as latest only', async ({ page }) => {
  await page.goto('/');
  await expect(page.getByRole('heading', { name: /Stories after/ })).toBeVisible();
  await expect(page.getByText(/For illustrators, concept & game artists/)).toBeVisible();
  await expect(page.getByRole('link', { name: 'Draw this week' }).first()).toBeVisible();
  await expect(page.getByRole('link', { name: 'Browse roster' })).toBeVisible();
  await expect(page.getByRole('heading', { name: /How a figure becomes a character/ })).toBeVisible();
  await expect(page.getByRole('heading', { name: 'The Myth roster' })).toBeVisible();
  await expect(page.locator('a[href="/myth/prahlada/"]')).toHaveCount(2); // hero wall + roster card
  await expect(page.getByText(/Science & Research/).first()).toBeVisible();
  await expect(page.getByText(/Indian Film/).first()).toBeVisible();
  await expect(page.getByText(/December 29, 2026/)).toBeVisible();
  await expect(page.getByText(/January 2, 2027/)).toBeVisible();
  await expect(page.getByText(/Beat it, don.t copy it/)).toBeVisible();
  await expect(page.getByRole('heading', { name: /Built for Hemanth/ })).toBeVisible();
  await expect(page.getByRole('heading', { name: /Thumbnail → silhouette/ })).toBeVisible();
  const rosterImgs = page.locator('main img[src^="/images/roster/"]');
  await expect(rosterImgs).toHaveCount(19); // 10 hero wall + 9 roster cards
  await expect(rosterImgs.first()).toHaveJSProperty('complete', true);
  await expect(rosterImgs.first()).toHaveAttribute('alt', /Prahlada/);
});

test('Ramanujan figure page has story, design and outcomes', async ({ page }) => {
  await page.goto('/modern-india/ramanujan/');
  await expect(page.getByRole('heading', { name: /Ramanujan, after the slate/ })).toBeVisible();
  await expect(page.getByText(/Do not draw/)).toBeVisible();
  await expect(page.getByRole('heading', { name: /Mathematics you can actually see/ })).toBeVisible();
  await expect(page.getByRole('heading', { name: /My outcomes/ })).toBeVisible();
  await expect(page.getByText(/Hariharan/)).toBeVisible();
});

test('myth archive lists nine figures linking to local story pages', async ({ page }) => {
  await page.goto('/myth/');
  await expect(page.getByRole('heading', { name: 'Myth archive' })).toBeVisible();
  for (const slug of ['prahlada', 'ashwatthama', 'parashurama', 'hanuman', 'mahabali', 'markandeya', 'jambavan', 'nachiketa', 'parikshit']) {
    await expect(page.locator(`a[href="/myth/${slug}/"]`)).toHaveCount(1);
  }
  await page.getByRole('textbox', { name: 'Search' }).fill('countdown');
  await expect(page.getByText(/1 of 9 figures/)).toBeVisible();
});

test('modern India archive filters by motif', async ({ page }) => {
  await page.goto('/modern-india/');
  await expect(page.getByText(/8 of 8 figures/)).toBeVisible();
  await page.getByRole('textbox', { name: 'Search' }).fill('rocket');
  await expect(page.getByText(/1 of 8 figures/)).toBeVisible();
  await expect(page.getByRole('heading', { name: /Vikram Sarabhai/ })).toBeVisible();
});

test('upcoming page has roster and Netlify pick form', async ({ page }) => {
  await page.goto('/upcoming/?sent=1');
  await expect(page.getByRole('heading', { name: 'Upcoming figures' })).toBeVisible();
  await expect(page.getByText(/Pick sent/)).toBeVisible();
  await expect(page.getByText(/Meghnad Saha/).first()).toBeVisible();
  await expect(page.getByText(/Indian Film is the next phase/)).toBeVisible();
  const form = page.locator('form[name="character-lab-pick"]:not([hidden])');
  await expect(form).toHaveCount(1);
  await expect(form.locator('select[name="favourite-figure"]')).toBeVisible();
  await expect(form.locator('input[name="swap-suggestion"]')).toBeVisible();
  await expect(form.locator('textarea[name="message"]')).toBeVisible();
  await expect(form.locator('input[name="bot-field"]')).toHaveCount(1);
});

test('challenge and about pages render', async ({ page }) => {
  await page.goto('/challenge/');
  await expect(page.getByRole('heading', { name: /Beat Romi/ })).toBeVisible();
  await expect(page.getByText(/This space is yours/)).toBeVisible();
  await page.goto('/about/');
  await expect(page.getByText(/public portfolio built for Hemanth to own/)).toBeVisible();
  await expect(page.getByText(/AI-assisted studies/)).toBeVisible();
});


test('private jobs board renders leads only, unlinked from home', async ({ page }) => {
  await page.goto('/');
  await expect(page.locator('a[href="/jobs/"]')).toHaveCount(0);
  await expect(page.locator('a[href="/contests/"]')).toHaveCount(0);
  await page.goto('/jobs/');
  await expect(page.getByRole('heading', { name: /Job leads\./ })).toBeVisible();
  await expect(page.getByText(/Private board/)).toBeVisible();
  await expect(page.getByRole('heading', { name: /Apply this week/ })).toBeVisible();
  await expect(page.getByText(/Walt Disney Animation Studios/)).toBeVisible();
  await expect(page.locator('a[href^="https://www.disneycareers.com/"]')).toHaveCount(1);
  // Contests moved to their own page: no contest section or entries here,
  // just the private cross-link.
  await expect(page.getByRole('heading', { name: /Contests & open calls/ })).toHaveCount(0);
  await expect(page.getByText(/TCG National/)).toHaveCount(0);
  await expect(page.locator('a[href="/contests/"]')).toHaveCount(1);
  await expect(page.locator('meta[name="robots"][content="noindex, nofollow"]')).toHaveCount(1);
});

test('private contests board renders contests only', async ({ page }) => {
  await page.goto('/contests/');
  await expect(page.getByRole('heading', { name: /Art contests\./ })).toBeVisible();
  await expect(page.getByText(/Private board/)).toBeVisible();
  await expect(page.getByRole('heading', { name: /Contests & open calls/ })).toBeVisible();
  await expect(page.getByRole('heading', { name: /Post Wave Prize/ })).toBeVisible();
  await expect(page.getByText(/World Illustration Awards 2027/)).toBeVisible();
  // No job leads here, just the private cross-link back.
  await expect(page.getByText(/Walt Disney Animation Studios/)).toHaveCount(0);
  await expect(page.locator('a[href="/jobs/"]')).toHaveCount(1);
  await expect(page.locator('meta[name="robots"][content="noindex, nofollow"]')).toHaveCount(1);
});

test('mobile navigation lands at top of page and section', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/');
  await page.evaluate(() => window.scrollTo(0, 2500));
  await expect.poll(() => page.evaluate(() => window.scrollY)).toBeGreaterThan(1000);
  await page.getByRole('link', { name: 'Modern India', exact: true }).click();
  await expect(page.getByRole('heading', { name: /Modern India/ })).toBeVisible();
  await expect.poll(() => page.evaluate(() => window.scrollY)).toBeLessThan(5);
  await page.evaluate(() => window.scrollTo(0, 2000));
  await page.getByRole('link', { name: 'Home', exact: true }).click();
  await expect.poll(() => page.evaluate(() => window.scrollY)).toBeLessThan(5);
  await page.getByRole('link', { name: 'Browse roster' }).click();
  await expect.poll(async () => page.evaluate(() => {
    const el = document.getElementById('roster');
    const header = document.querySelector('header');
    if (!el || !header) return 9999;
    return Math.abs(el.getBoundingClientRect().top - header.getBoundingClientRect().height);
  })).toBeLessThan(60);
});
