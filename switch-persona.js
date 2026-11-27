const puppeteer = require('puppeteer');

(async () => {
  // Launch browser - can use Chrome or Edge
  const browser = await puppeteer.launch({
    headless: false,
    // Use Chrome (comment out to use Edge)
    executablePath: 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe'
    // Use Edge instead (uncomment and comment out Chrome above):
    // executablePath: 'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe'
  });
  const page = await browser.newPage();

  // Set the Small Business persona cookie before navigating
  await page.setCookie({
    name: 'ccmp13np',
    value: 'SmallBusiness',
    domain: '.dell.com',
    path: '/'
  });

  // Navigate to Dell Italia
  await page.goto('https://www.dell.com/it-it', { waitUntil: 'networkidle2' });

  // Wait for and click the Accept button on cookie banner
  try {
    await page.waitForSelector('#onetrust-accept-btn-handler', { timeout: 5000 });
    await page.click('#onetrust-accept-btn-handler');
    console.log('Clicked Accept on cookie banner');
  } catch (e) {
    console.log('Cookie banner not found or already accepted');
  }

  console.log('Opened Dell Italia with Small Business persona cookie set');
  console.log('Browser will remain open. Close it manually when done.');

  // Keep browser open - don't call browser.close()
})();
