const { chromium } = require('playwright');

(async () => {
  const url = process.argv[2] || 'http://localhost:5000/';
  const browser = await chromium.launch();
  const page = await browser.newPage();

  const logs = [];

  page.on('console', msg => {
    logs.push({ type: 'console.' + msg.type(), text: msg.text() });
  });

  page.on('pageerror', err => {
    logs.push({ type: 'pageerror', text: err.message, stack: err.stack });
  });

  page.on('requestfailed', req => {
    logs.push({ type: 'requestfailed', url: req.url(), errorText: req.failure()?.errorText });
  });

  try {
    const resp = await page.goto(url, { waitUntil: 'load', timeout: 20000 });
    logs.push({ type: 'response', status: resp.status(), url: resp.url() });

    // Wait a bit for any async runtime errors
    await page.waitForTimeout(2000);
  } catch (e) {
    logs.push({ type: 'goto-error', text: e.message });
  }

  console.log('--- Captured Logs ---');
  for (const l of logs) {
    console.log(JSON.stringify(l));
  }

  await browser.close();

  // Exit with non-zero if any pageerror or console.error found
  const hasError = logs.some(l => l.type === 'pageerror' || (l.type.startsWith('console.') && /error|warn/i.test(l.type) ) || (l.type === 'console.log' && /error/i.test(l.text)) );
  process.exit(hasError ? 1 : 0);
})();