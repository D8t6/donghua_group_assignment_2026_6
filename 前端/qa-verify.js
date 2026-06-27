const { chromium } = require('playwright-core');
const path = require('path');

(async () => {
  const browser = await chromium.launch({
    executablePath: 'C:\\Users\\29664\\AppData\\Local\\ms-playwright\\chromium-1228\\chrome.exe',
    headless: true,
  });

  // 1. Desktop viewport verification
  const context = await browser.newContext({ viewport: { width: 1440, height: 1200 } });
  const page = await context.newPage();
  
  page.on('console', msg => console.log('CONSOLE:', msg.type(), msg.text()));
  page.on('pageerror', err => console.log('PAGE_ERROR:', err.message));

  await page.goto('file:///C:/Users/29664/Desktop/作业2/test/index.html', { waitUntil: 'networkidle' });
  await page.waitForTimeout(2000);

  // Check SVGs
  const svgCount = await page.evaluate(() => document.querySelectorAll('.product-card__svg').length);
  console.log('SVG count:', svgCount);

  const svgInfo = await page.evaluate(() => {
    const svgs = document.querySelectorAll('.product-card__svg');
    return Array.from(svgs).map((svg, i) => {
      const rect = svg.getBoundingClientRect();
      return {
        index: i,
        tag: svg.tagName,
        viewBox: svg.getAttribute('viewBox'),
        width: Math.round(rect.width * 10) / 10,
        height: Math.round(rect.height * 10) / 10,
        paths: svg.querySelectorAll('path, rect, circle, ellipse, line').length,
        stroke: svg.getAttribute('stroke'),
        fill: svg.getAttribute('fill')
      };
    });
  });
  console.log('SVG details:', JSON.stringify(svgInfo, null, 2));

  // Check for old circle placeholders
  const oldCircles = await page.evaluate(() => document.querySelectorAll('.product-card__image-circle').length);
  console.log('Old circle count:', oldCircles);

  // Verify CSS hover rule exists
  const cssCheck = await page.evaluate(() => {
    const sheets = document.styleSheets;
    let found = false;
    for (let sheet of sheets) {
      try {
        for (let rule of sheet.cssRules) {
          if (rule.selectorText && rule.selectorText.includes('product-card:hover .product-card__svg')) {
            found = true;
          }
        }
      } catch(e) {}
    }
    return found;
  });
  console.log('Hover CSS rule found:', cssCheck);

  // Full page screenshot
  await page.screenshot({ path: 'qa-fullpage.png', fullPage: true });
  
  // Products section screenshot
  await page.evaluate(() => {
    document.querySelector('#products')?.scrollIntoView({ behavior: 'instant' });
  });
  await page.waitForTimeout(500);
  await page.screenshot({ path: 'qa-products.png', fullPage: false });

  // 2. Mobile viewport (480px)
  console.log('\n--- Mobile viewport (480px) ---');
  await page.setViewportSize({ width: 480, height: 900 });
  await page.waitForTimeout(500);

  const mobileSvgInfo = await page.evaluate(() => {
    const svgs = document.querySelectorAll('.product-card__svg');
    return Array.from(svgs).map((svg, i) => {
      const rect = svg.getBoundingClientRect();
      return {
        index: i,
        width: Math.round(rect.width * 10) / 10,
        height: Math.round(rect.height * 10) / 10
      };
    });
  });
  console.log('Mobile SVG sizes:', JSON.stringify(mobileSvgInfo, null, 2));

  // Check cart badge exists
  const cartBadge = await page.evaluate(() => {
    const badge = document.getElementById('cartBadge');
    return badge ? badge.textContent : 'not found';
  });
  console.log('Cart badge:', cartBadge);

  // Check login button redirect
  const loginBtn = await page.evaluate(() => {
    const btn = document.getElementById('loginBtn');
    return btn ? btn.href : 'not found';
  });
  console.log('Login button href:', loginBtn);

  // Check add-to-cart buttons
  const addToCartCount = await page.evaluate(() => document.querySelectorAll('.add-to-cart-btn').length);
  console.log('Add-to-cart buttons:', addToCartCount);

  // Check reveal elements
  const revealCount = await page.evaluate(() => document.querySelectorAll('.reveal').length);
  console.log('Reveal elements:', revealCount);

  // Check hamburger display at desktop
  const hamburgerDisplay = await page.evaluate(() => {
    const ham = document.getElementById('hamburgerBtn');
    return window.getComputedStyle(ham).display;
  });
  console.log('Hamburger display at desktop:', hamburgerDisplay);

  // Test mobile menu at 768px
  console.log('\n--- Testing mobile menu ---');
  await page.setViewportSize({ width: 768, height: 900 });
  await page.waitForTimeout(500);
  
  const hamDisplay768 = await page.evaluate(() => {
    const ham = document.getElementById('hamburgerBtn');
    return window.getComputedStyle(ham).display;
  });
  console.log('Hamburger display at 768px:', hamDisplay768);

  // Click hamburger
  await page.click('#hamburgerBtn');
  await page.waitForTimeout(500);
  
  const overlayOpen = await page.evaluate(() => {
    const overlay = document.getElementById('mobileOverlay');
    return overlay.classList.contains('mobile-overlay--open');
  });
  console.log('Overlay open after click:', overlayOpen);

  // Close menu via link
  await page.evaluate(() => {
    document.querySelector('.mobile-overlay__link').click();
  });
  await page.waitForTimeout(500);

  // Test add-to-cart without login
  console.log('\n--- Testing add-to-cart without login ---');
  await page.evaluate(() => {
    localStorage.removeItem('shop_logged_in');
  });
  
  await page.evaluate(() => {
    const btn = document.querySelector('.add-to-cart-btn');
    if (btn) btn.click();
  });
  await page.waitForTimeout(500);
  console.log('URL after add-to-cart (no login):', page.url());

  // Test logged in state
  console.log('\n--- Testing logged in state ---');
  await page.evaluate(() => {
    localStorage.setItem('shop_logged_in', 'true');
    localStorage.setItem('shop_account', '测试用户');
  });
  await page.reload({ waitUntil: 'networkidle' });
  await page.waitForTimeout(1000);

  const userState = await page.evaluate(() => {
    const loginBtn = document.getElementById('loginBtn');
    const navUser = document.getElementById('navUser');
    const userName = document.getElementById('userName');
    return {
      loginBtnDisplay: loginBtn.style.display,
      navUserDisplay: navUser.style.display,
      userName: userName.textContent
    };
  });
  console.log('User state after login:', JSON.stringify(userState));

  // Click add-to-cart while logged in
  await page.evaluate(() => {
    const btn = document.querySelector('.add-to-cart-btn');
    if (btn) btn.click();
  });
  await page.waitForTimeout(1500);
  
  const cartAfterAdd = await page.evaluate(() => {
    const badge = document.getElementById('cartBadge');
    return badge ? badge.textContent : 'not found';
  });
  console.log('Cart badge after add:', cartAfterAdd);

  // Check nav scroll effect
  await page.evaluate(() => window.scrollTo(0, 200));
  await page.waitForTimeout(300);
  const navScrolled = await page.evaluate(() => {
    const nav = document.getElementById('navbar');
    return nav.classList.contains('nav--scrolled');
  });
  console.log('Nav scrolled class after scroll:', navScrolled);

  await browser.close();
  console.log('\n=== ALL TESTS COMPLETED ===');
})();
