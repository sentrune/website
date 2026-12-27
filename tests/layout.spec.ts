import { expect, test } from '@playwright/test';

test('navigation and footer align while sections stay centered within their bounds', async ({
  page, isMobile,
}) => {
  const widths = isMobile ? [320, 390, 768] : [901, 1081, 1440, 1920, 2560];
  for (const path of ['/', '/product/', '/docs/', '/changelog/']) {
    await page.goto(path);
    const footer = page.getByRole('contentinfo');
    await expect(footer.locator('.footer-wordmark svg')).toBeVisible();
    await expect(footer.locator('.footer-wordmark')).toHaveJSProperty('tabIndex', -1);
    await expect(footer.getByRole('link', { name: /Back to top/ })).toHaveAttribute('href', '#home');
    await expect(page.getByRole('link', { name: 'Sentrune home' })).toHaveAttribute('href', '/');
    await page.evaluate(() => document.fonts.ready);
    for (const width of widths) {
      await page.setViewportSize({ width, height: 900 });
      const { overflow, edges } = await page.evaluate(() => {
        const root = document.documentElement;
        const blocks = document.querySelectorAll('.header-inner, .section, .product-tour, .guides, footer, .footer-wordmark svg');
        return {
          overflow: root.scrollWidth - root.clientWidth,
          edges: Array.from(blocks, (block) => {
            const rect = block.getBoundingClientRect();
            return {
              left: rect.left, right: root.clientWidth - rect.right,
              shell: block.matches('.header-inner, .product-tour, footer, .footer-wordmark svg'),
            };
          }),
        };
      });
      const label = path + ' at ' + width;
      expect(overflow, label).toBe(0);
      expect(edges.length, label).toBeGreaterThanOrEqual(3);
      const gutter = edges[0].left;
      expect(gutter, label).toBeGreaterThanOrEqual(Math.max(12, Math.min(48, width * 0.025)));
      expect(gutter, label).toBeLessThanOrEqual(Math.max(16, width * 0.04, (width - 1760) / 2));
      for (const { left, right, shell } of edges) {
        expect(Math.abs(left - right), label).toBeLessThan(1);
        expect(left, label).toBeGreaterThanOrEqual(gutter - 1);
        const maxInset = shell ? gutter : Math.max(gutter, (width - 1280) / 2);
        expect(left, label).toBeLessThanOrEqual(maxInset + 1);
      }
    }
  }
});

test('demos, paired sections and articles use their own wide-screen limits', async ({ page, isMobile }) => {
  const panels = [
    ['/', '.console', 1760],
    ['/', '.lineup, .finding, .extension-body, .notifications .section', 1600],
    ['/product/', '.product-tour .console', 1760],
    ['/infrastructure/', '.fleet, .fleet-foot', 1600],
    ['/ai-engineer/', '.host-choices', 1440],
    ['/applications/', '.workload-result', 1600],
    ['/integrations/', '.correlator', 1600],
    ['/solutions/', '.billing-demo', 1600],
    ['/proactive-operations/', '.response-path, .response-decision', 1600],
    ['/source-releases/', '.release-pass', 1600],
    ['/privacy/', '.legal', 1280],
    ['/terms/', '.legal', 1280],
    ['/changelog/', '.updates', 1280],
    ['/docs/', '.guides', 1480],
  ] as const;
  await page.setViewportSize({ width: isMobile ? 390 : 1920, height: 900 });
  for (const [path, selectors, limit] of panels) {
    await page.goto(path);
    const edges = await page.locator(selectors).evaluateAll((elements) =>
      elements.map((element) => {
        const rect = element.getBoundingClientRect();
        return [rect.left, document.documentElement.clientWidth - rect.right];
      }),
    );
    expect(edges, path).toHaveLength(selectors.split(',').length);
    for (const [left, right] of edges) {
      expect(Math.abs(left - right), path).toBeLessThan(1);
      expect(left, path).toBeCloseTo(isMobile ? 16 : (1920 - limit) / 2, 0);
    }
  }
});

test('homepage scales the demo and keeps the first review action reachable', async ({
  page, isMobile,
}) => {
  const sizes = isMobile
    ? [[320, 568], [390, 844], [768, 1024]]
    : [[1440, 900], [1920, 1080], [2560, 1440]];
  await page.goto('/');
  await page.evaluate(() => document.fonts.ready);
  for (const [width, height] of sizes) {
    await page.setViewportSize({ width, height });
    const layout = await page.evaluate(() => {
      const box = (selector: string) => document.querySelector(selector)!.getBoundingClientRect();
      return {
        demo: box('#console').width,
        pair: box('.notifications .section').width,
        actionBottom: box('#console .proposal').bottom,
        answerSize: parseFloat(getComputedStyle(document.querySelector('.answer > p')!).fontSize),
        titleLines: Math.round(box('h1').height / parseFloat(getComputedStyle(document.querySelector('h1')!).lineHeight)),
      };
    });
    expect(layout.titleLines).toBe(2);
    expect(layout.demo).toBeGreaterThanOrEqual(width * 0.8);
    expect(layout.pair).toBeGreaterThanOrEqual(width * 0.7);
    expect(layout.pair).toBeLessThanOrEqual(layout.demo);
    if (isMobile) {
      expect(layout.answerSize).toBeGreaterThanOrEqual(13);
      const review = page.getByRole('button', { name: 'Review proposed fix' });
      await review.scrollIntoViewIfNeeded();
      await expect(review).toBeInViewport({ ratio: 1 });
      await review.tap({ trial: true });
    } else {
      expect(layout.actionBottom, String(width)).toBeLessThanOrEqual(height);
      expect(layout.answerSize).toBeGreaterThanOrEqual(width >= 1920 ? 16 : 14);
    }
  }
});

test('guide content uses the space between the rails and the expanded Console stays wide', async ({
  page, isMobile,
}) => {
  await page.setViewportSize({ width: isMobile ? 390 : 1920, height: 900 });
  await page.goto('/docs/');
  const gaps = await page.evaluate(() => {
    const box = (selector: string) => document.querySelector(selector)!.getBoundingClientRect();
    const article = box('.guide-article');
    if (innerWidth <= 780) return [article.left, innerWidth - article.right];
    return [article.left - box('.guide-rail').right, box('.guide-toc').left - article.right];
  });
  for (const gap of gaps) {
    expect(gap).toBeGreaterThan(0);
    expect(gap).toBeLessThanOrEqual(isMobile ? 24 : 60);
  }

  await page.goto('/');
  const consolePanel = page.locator('#console');
  const width = await consolePanel.evaluate((element) => element.clientWidth);
  await consolePanel.getByLabel('Expand Console').click();
  await expect(page.locator('.console-dialog:modal')).toBeVisible();
  expect(await consolePanel.evaluate((element) => element.clientWidth)).toBeGreaterThanOrEqual(width);
});

test('initial Console fits its panel and compact actions have room to tap', async ({ page, isMobile }) => {
  for (const path of ['/', '/product/']) {
    await page.goto(path);
    await page.evaluate(() => document.fonts.ready);
    for (const width of isMobile ? [320, 390, 768] : [1440, 1920, 2560]) {
      await page.setViewportSize({ width, height: 900 });
      const demo = page.locator('#console');
      const clipped = await demo.locator('.toolbar, .rail, .conversation, .context, .desk').evaluateAll(
        (nodes) => nodes.filter((node) => node.scrollWidth > node.clientWidth ||
          node.scrollHeight > node.clientHeight).map((node) => node.className),
      );
      expect(clipped, path + ' at ' + width).toEqual([]);
      if (isMobile) {
        const actions = demo.locator('.toolbar .icon:visible, .more-questions, .checks button, .dispatch .jump');
        const heights = await actions.evaluateAll((nodes) => nodes.map((node) => node.clientHeight));
        expect(heights.length).toBeGreaterThan(1);
        expect(Math.min(...heights)).toBeGreaterThanOrEqual(40);
      }
    }
  }
});
