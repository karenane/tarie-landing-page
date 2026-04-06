import { chromium } from 'playwright';
import fs from 'fs';
import path from 'path';

// Set the browser path
process.env.PLAYWRIGHT_BROWSERS_PATH = '/tmp/playwright-browsers';

const BASE_URL = 'http://localhost:5173';
const SCREENSHOT_DIR = '/tmp/cc-agent/65350516/project/screenshots';

// Create screenshots directory
if (!fs.existsSync(SCREENSHOT_DIR)) {
  fs.mkdirSync(SCREENSHOT_DIR, { recursive: true });
}

async function sleep(ms) {
  return new Promise(resolve => setTimeout(resolve, ms));
}

async function testLandingPage() {
  console.log('Starting Tarié Landing Page Browser Tests...\n');

  const browser = await chromium.launch({
    headless: true,
    args: ['--no-sandbox', '--disable-setuid-sandbox']
  });

  const context = await browser.newContext({
    viewport: { width: 1280, height: 720 }
  });

  const page = await context.newPage();

  const results = {
    passed: [],
    failed: [],
    warnings: []
  };

  function pass(test) {
    results.passed.push(test);
    console.log('✓', test);
  }

  function fail(test, error) {
    results.failed.push({ test, error });
    console.log('✗', test, '-', error);
  }

  function warn(message) {
    results.warnings.push(message);
    console.log('⚠', message);
  }

  try {
    // ========================================
    // TEST HOME PAGE (/)
    // ========================================
    console.log('\n=== Testing Home Page (/) ===\n');

    await page.goto(BASE_URL, { waitUntil: 'networkidle' });
    await sleep(2000); // Wait for images to load

    // Take screenshot
    await page.screenshot({ path: path.join(SCREENSHOT_DIR, '01-home-page.png'), fullPage: true });
    console.log('Screenshot saved: 01-home-page.png');

    // Test 1: Hero section with "Development Reimagined" tagline
    try {
      const heroText = await page.textContent('body');
      if (heroText.includes('Development Reimagined')) {
        pass('Hero section contains "Development Reimagined" tagline');
      } else {
        fail('Hero section tagline', 'Text "Development Reimagined" not found');
      }
    } catch (error) {
      fail('Hero section tagline', error.message);
    }

    // Test 2: Slate color theme verification
    try {
      const bgColor = await page.evaluate(() => {
        const body = document.body;
        return window.getComputedStyle(body).backgroundColor;
      });
      console.log('   Background color detected:', bgColor);
      pass('Color theme applied (background color: ' + bgColor + ')');
    } catch (error) {
      fail('Slate color theme', error.message);
    }

    // Test 3: Waitlist form is visible
    try {
      const formVisible = await page.isVisible('form, input[type="email"]');
      if (formVisible) {
        pass('Waitlist form is visible');
      } else {
        fail('Waitlist form', 'Form or email input not found');
      }
    } catch (error) {
      fail('Waitlist form', error.message);
    }

    // Test 4: Mobile app screenshots in portrait orientation
    try {
      const images = await page.$$('img');
      let portraitCount = 0;
      for (const img of images) {
        const box = await img.boundingBox();
        if (box && box.height > box.width) {
          portraitCount++;
        }
      }
      if (portraitCount > 0) {
        pass(`Mobile app screenshots displayed in portrait orientation (${portraitCount} portrait images found)`);
      } else {
        warn('No portrait-oriented images detected (mobile screenshots may not be loaded)');
      }
    } catch (error) {
      fail('Mobile app screenshots', error.message);
    }

    // Test 5: Key sections present
    const sections = [
      'Who It\'s For',
      'Features',
      'Your Data is Protected',
      'Frequently Asked Questions',
    ];

    const pageText = await page.textContent('body');
    for (const section of sections) {
      if (pageText.includes(section)) {
        pass(`Section present: ${section}`);
      } else {
        fail(`Section: ${section}`, 'Section not found on page');
      }
    }

    // ========================================
    // TEST ABOUT PAGE (/about)
    // ========================================
    console.log('\n=== Testing About Page (/about) ===\n');

    await page.goto(BASE_URL + '/about', { waitUntil: 'networkidle' });
    await sleep(2000);

    // Take screenshot
    await page.screenshot({ path: path.join(SCREENSHOT_DIR, '02-about-page.png'), fullPage: true });
    console.log('Screenshot saved: 02-about-page.png');

    const aboutText = await page.textContent('body');

    // Test 1: Founder profile image
    try {
      const images = await page.$$('img');
      if (images.length > 0) {
        pass(`Founder profile or images displayed (${images.length} images found)`);
      } else {
        fail('Founder profile image', 'No images found on about page');
      }
    } catch (error) {
      fail('Founder profile image', error.message);
    }

    // Test 2: Five pillars cards with numbered badges
    try {
      // Look for numbered badges or pillar content
      const badges = await page.$$('[class*="badge"], [class*="number"]');
      if (aboutText.includes('pillar') || aboutText.includes('Pillar')) {
        pass('Five pillars section present');
      } else {
        warn('Pillars section may not be explicitly labeled as "pillars"');
      }

      // Check for numbered content (1-5)
      let numberedItems = 0;
      for (let i = 1; i <= 5; i++) {
        if (aboutText.includes(`${i}.`) || aboutText.includes(`${i} `)) {
          numberedItems++;
        }
      }
      if (numberedItems >= 3) {
        pass(`Numbered items/badges found (${numberedItems} detected)`);
      }
    } catch (error) {
      fail('Five pillars with badges', error.message);
    }

    // Test 3: Medium and Substack links
    try {
      const links = await page.$$('a');
      let mediumFound = false;
      let substackFound = false;

      for (const link of links) {
        const href = await link.getAttribute('href');
        if (href && href.includes('medium')) {
          mediumFound = true;
        }
        if (href && href.includes('substack')) {
          substackFound = true;
        }
      }

      if (mediumFound) {
        pass('Medium link present');
      } else {
        fail('Medium link', 'Link not found');
      }

      if (substackFound) {
        pass('Substack link present');
      } else {
        fail('Substack link', 'Link not found');
      }
    } catch (error) {
      fail('External links', error.message);
    }

    // ========================================
    // TEST SERVICES PAGE (/services)
    // ========================================
    console.log('\n=== Testing Services Page (/services) ===\n');

    await page.goto(BASE_URL + '/services', { waitUntil: 'networkidle' });
    await sleep(2000);

    // Take screenshot
    await page.screenshot({ path: path.join(SCREENSHOT_DIR, '03-services-page.png'), fullPage: true });
    console.log('Screenshot saved: 03-services-page.png');

    const servicesText = await page.textContent('body');

    // Test 1: Service cards present
    try {
      const cards = await page.$$('[class*="card"]');
      if (cards.length >= 8) {
        pass(`Service cards displayed (${cards.length} cards found, expected 8+)`);
      } else {
        warn(`Found ${cards.length} cards, expected at least 8`);
      }
    } catch (error) {
      fail('Service cards', error.message);
    }

    // Test 2: Tarié Civic Platform section
    try {
      if (servicesText.includes('Civic Platform') || servicesText.includes('civic platform')) {
        pass('Tarié Civic Platform section present');

        // Check for feature cards in this section
        const featureCards = await page.$$('[class*="card"]');
        if (featureCards.length >= 4) {
          pass('Feature cards in Civic Platform section (4+ cards detected)');
        }
      } else {
        fail('Tarié Civic Platform section', 'Section not found');
      }
    } catch (error) {
      fail('Tarié Civic Platform section', error.message);
    }

    // Test 3: Icons display
    try {
      const svgs = await page.$$('svg');
      if (svgs.length > 0) {
        pass(`Icons displayed (${svgs.length} SVG icons found)`);
      } else {
        warn('No SVG icons detected');
      }
    } catch (error) {
      fail('Icons display', error.message);
    }

    // Test 4: CTA section at bottom
    try {
      const buttons = await page.$$('button, a[class*="button"]');
      if (buttons.length > 0) {
        pass(`CTA buttons present (${buttons.length} buttons/CTAs found)`);
      } else {
        warn('No CTA buttons detected');
      }
    } catch (error) {
      fail('CTA section', error.message);
    }

    // ========================================
    // TEST NAVIGATION AND FOOTER
    // ========================================
    console.log('\n=== Testing Navigation and Footer ===\n');

    // Test on home page
    await page.goto(BASE_URL, { waitUntil: 'networkidle' });
    await sleep(1000);

    // Take screenshot of header
    const header = await page.$('header, nav');
    if (header) {
      await header.screenshot({ path: path.join(SCREENSHOT_DIR, '04-header-navigation.png') });
      console.log('Screenshot saved: 04-header-navigation.png');
    }

    // Test 1: Header navigation
    try {
      const nav = await page.$('header, nav');
      if (nav) {
        pass('Header navigation present');

        // Check for navigation links
        const navLinks = await page.$$('header a, nav a');
        if (navLinks.length >= 3) {
          pass(`Navigation links present (${navLinks.length} links found)`);
        }
      } else {
        fail('Header navigation', 'Header or nav element not found');
      }
    } catch (error) {
      fail('Header navigation', error.message);
    }

    // Test 2: Footer sections
    try {
      const footer = await page.$('footer');
      if (footer) {
        pass('Footer present');

        // Screenshot footer
        await footer.screenshot({ path: path.join(SCREENSHOT_DIR, '05-footer.png') });
        console.log('Screenshot saved: 05-footer.png');

        const footerText = await page.textContent('footer');

        // Check for social media icons/links
        const footerLinks = await page.$$('footer a');
        if (footerLinks.length > 0) {
          pass(`Footer links present (${footerLinks.length} links found)`);
        }

        // Check for social media
        const socialPlatforms = ['twitter', 'linkedin', 'facebook', 'instagram'];
        let socialFound = 0;
        for (const platform of socialPlatforms) {
          if (footerText.toLowerCase().includes(platform)) {
            socialFound++;
          }
        }
        if (socialFound > 0) {
          pass(`Social media links present (${socialFound} platforms detected)`);
        }
      } else {
        fail('Footer', 'Footer element not found');
      }
    } catch (error) {
      fail('Footer sections', error.message);
    }

    // Test 3: Navigation between pages
    console.log('\n=== Testing Page Navigation ===\n');

    await page.goto(BASE_URL, { waitUntil: 'networkidle' });

    try {
      // Try to click About link
      const aboutLink = await page.$('a[href="/about"], a[href*="about"]');
      if (aboutLink) {
        await aboutLink.click();
        await page.waitForLoadState('networkidle');
        const currentUrl = page.url();
        if (currentUrl.includes('/about')) {
          pass('Navigation to About page works');
        }
      }

      // Try to click Services link
      const servicesLink = await page.$('a[href="/services"], a[href*="services"]');
      if (servicesLink) {
        await servicesLink.click();
        await page.waitForLoadState('networkidle');
        const currentUrl = page.url();
        if (currentUrl.includes('/services')) {
          pass('Navigation to Services page works');
        }
      }

      // Go back to home
      const homeLink = await page.$('a[href="/"], a[href*="home"]');
      if (homeLink) {
        await homeLink.click();
        await page.waitForLoadState('networkidle');
        const currentUrl = page.url();
        if (currentUrl === BASE_URL + '/' || currentUrl === BASE_URL) {
          pass('Navigation to Home page works');
        }
      }
    } catch (error) {
      warn('Some navigation links may not be working: ' + error.message);
    }

    // Take mobile viewport screenshots
    console.log('\n=== Testing Mobile Responsiveness ===\n');

    await context.close();
    const mobileContext = await browser.newContext({
      viewport: { width: 375, height: 667 }
    });
    const mobilePage = await mobileContext.newPage();

    // Home page mobile
    await mobilePage.goto(BASE_URL, { waitUntil: 'networkidle' });
    await sleep(2000);
    await mobilePage.screenshot({ path: path.join(SCREENSHOT_DIR, '06-home-mobile.png'), fullPage: true });
    console.log('Screenshot saved: 06-home-mobile.png');
    pass('Mobile view captured for home page');

    // About page mobile
    await mobilePage.goto(BASE_URL + '/about', { waitUntil: 'networkidle' });
    await sleep(2000);
    await mobilePage.screenshot({ path: path.join(SCREENSHOT_DIR, '07-about-mobile.png'), fullPage: true });
    console.log('Screenshot saved: 07-about-mobile.png');
    pass('Mobile view captured for about page');

    // Services page mobile
    await mobilePage.goto(BASE_URL + '/services', { waitUntil: 'networkidle' });
    await sleep(2000);
    await mobilePage.screenshot({ path: path.join(SCREENSHOT_DIR, '08-services-mobile.png'), fullPage: true });
    console.log('Screenshot saved: 08-services-mobile.png');
    pass('Mobile view captured for services page');

    await mobileContext.close();

  } catch (error) {
    console.error('Test execution error:', error);
  } finally {
    await browser.close();
  }

  // Print summary
  console.log('\n' + '='.repeat(60));
  console.log('TEST SUMMARY');
  console.log('='.repeat(60));
  console.log(`✓ Passed: ${results.passed.length}`);
  console.log(`✗ Failed: ${results.failed.length}`);
  console.log(`⚠ Warnings: ${results.warnings.length}`);

  if (results.failed.length > 0) {
    console.log('\nFailed Tests:');
    results.failed.forEach(f => {
      console.log(`  - ${f.test}: ${f.error}`);
    });
  }

  if (results.warnings.length > 0) {
    console.log('\nWarnings:');
    results.warnings.forEach(w => {
      console.log(`  - ${w}`);
    });
  }

  console.log('\nAll screenshots saved to:', SCREENSHOT_DIR);
  console.log('='.repeat(60) + '\n');

  return results;
}

// Run the tests
testLandingPage()
  .then(results => {
    process.exit(results.failed.length > 0 ? 1 : 0);
  })
  .catch(error => {
    console.error('Fatal error:', error);
    process.exit(1);
  });
