// Runs the browser test pages (tests.html and page-tests.html) and prints the results.
// Used by "npm test" and by GitHub Actions. It stops with an error if any test fails.
const { chromium } = require("playwright");
const path = require("path");

(async () => {
  const browser = await chromium.launch();
  let anyFailed = false;

  for (const file of ["tests.html", "page-tests.html"]) {
    const page = await browser.newPage();
    page.on("pageerror", function (error) { console.log("JavaScript error in " + file + ": " + error.message); anyFailed = true; });
    await page.goto("file://" + path.resolve(__dirname, file));
    await page.waitForFunction(function () { return window.testSummary; }, null, { timeout: 30000 });

    console.log(file + ": " + (await page.textContent("#summary")));
    for (const text of await page.locator("li.fail").allTextContents()) console.log("  FAIL " + text);

    const result = await page.evaluate(function () { return window.testSummary; });
    if (result.failed > 0) anyFailed = true;
    await page.close();
  }

  await browser.close();
  process.exit(anyFailed ? 1 : 0);
})();
