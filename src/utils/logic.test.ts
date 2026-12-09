import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { BRAND_INFO, PHONE_NUMBERS, PORTFOLIO_ITEMS } from '../data/siteData';
import {
  SITE_ROUTES,
  buildCategoryGalleryUrl,
  buildContactUrl,
  buildProjectUrl,
} from '../data/routes';
import {
  formatPhoneDisplay,
  normalizeDigits,
  normalizePersianText,
  toPersianDigits,
} from './persian';
import {
  filterPortfolioItems,
  getAvailableSubCategories,
  getCategoryCounts,
  getNextLightboxIndex,
} from './portfolioLogic';
import {
  buildInquiryMessageText,
  isValidIranPhone,
  normalizeIranPhone,
  validateContactForm,
} from './contactValidation';
import {
  getAdjacentProjects,
  getRelatedProjects,
  isNavGroupActive,
  parseSubCategoryParam,
  resolveInitialContactContext,
  resolveProjectById,
} from './navigation';
import { getBasePath, withBase } from './url';

test('all referenced brand and portfolio image assets exist in public/assets/aistudio', () => {
  const logoPath = path.resolve(
    process.cwd(),
    'public',
    BRAND_INFO.logoSrc.replace(/^\//, '')
  );
  assert.equal(fs.existsSync(logoPath), true, `Missing logo file: ${logoPath}`);

  for (const item of PORTFOLIO_ITEMS) {
    const filePath = path.resolve(
      process.cwd(),
      'public',
      item.src.replace(/^\//, '')
    );
    assert.equal(
      fs.existsSync(filePath),
      true,
      `Missing portfolio image: ${filePath}`
    );
  }
});

test('all 12 multi-page HTML files exist, have RTL fa attributes, unique SEO titles/descriptions, canonical, and valid entry scripts', () => {
  const routes = Object.values(SITE_ROUTES);
  assert.equal(routes.length, 12);

  const seenTitles = new Set<string>();
  const seenDescriptions = new Set<string>();

  for (const route of routes) {
    const htmlPath = path.resolve(process.cwd(), route.file);
    assert.equal(fs.existsSync(htmlPath), true, `Missing HTML page: ${route.file}`);

    const html = fs.readFileSync(htmlPath, 'utf8');
    assert.match(html, /<html[^>]+lang="fa"[^>]+dir="rtl"/, `Missing fa RTL on ${route.file}`);
    assert.match(html, /rel="icon"[^>]+favicon\.svg/, `Missing favicon on ${route.file}`);
    assert.match(html, /rel="canonical"\s+href="https:\/\/iranshargh\.github\.io\/-\//, `Missing canonical on ${route.file}`);
    assert.match(html, /property="og:title"/, `Missing og:title on ${route.file}`);
    assert.match(html, /property="og:url"\s+content="https:\/\/iranshargh\.github\.io\/-\//, `Missing og:url on ${route.file}`);
    assert.match(html, /property="og:locale"\s+content="fa_IR"/, `Missing og:locale on ${route.file}`);
    assert.match(html, /property="og:image"\s+content="https:\/\/iranshargh\.github\.io\/-\/assets\/aistudio\//, `Missing og:image on ${route.file}`);
    assert.match(html, /name="twitter:image"\s+content="https:\/\/iranshargh\.github\.io\/-\/assets\/aistudio\//, `Missing twitter:image on ${route.file}`);

    const titleMatch = html.match(/<title>([^<]+)<\/title>/);
    assert.ok(titleMatch && titleMatch[1].trim().length > 10, `Missing title on ${route.file}`);
    assert.equal(
      seenTitles.has(titleMatch[1].trim()),
      false,
      `Duplicate <title> on ${route.file}`
    );
    seenTitles.add(titleMatch[1].trim());

    const descMatch = html.match(/<meta\s+name="description"\s+content="([^"]+)"/s);
    assert.ok(
      descMatch && descMatch[1].trim().length >= 140 && descMatch[1].trim().length <= 160,
      `Meta description on ${route.file} must be 140-160 chars (got ${descMatch?.[1].trim().length ?? 0})`
    );
    assert.equal(
      seenDescriptions.has(descMatch[1].trim()),
      false,
      `Duplicate meta description on ${route.file}`
    );
    seenDescriptions.add(descMatch[1].trim());

    const scriptMatch = html.match(/<script\s+type="module"\s+src="\/([^"]+)"/);
    assert.ok(scriptMatch, `Missing entry script on ${route.file}`);
    const entryPath = path.resolve(process.cwd(), scriptMatch[1]);
    assert.equal(
      fs.existsSync(entryPath),
      true,
      `Missing entry script file ${scriptMatch[1]} referenced by ${route.file}`
    );
  }

  assert.equal(fs.existsSync(path.resolve(process.cwd(), 'public/favicon.svg')), true);
  assert.equal(fs.existsSync(path.resolve(process.cwd(), 'public/404.html')), true);

  assert.equal(SITE_ROUTES.home.path, '/index.html');
  assert.equal(SITE_ROUTES.overview.path, '/home.html');

  // Verify no fake href="#" links remain in any TSX component or page
  const scanDir = (dir: string) => {
    for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
      const fullPath = path.join(dir, entry.name);
      if (entry.isDirectory()) {
        scanDir(fullPath);
      } else if (entry.name.endsWith('.tsx')) {
        const code = fs.readFileSync(fullPath, 'utf8');
        assert.equal(
          /href=["']#/.test(code),
          false,
          `Found fake hash link href="#..." in ${fullPath}`
        );
      }
    }
  };
  scanDir(path.resolve(process.cwd(), 'src'));
});

test('category counts match all 53 uploaded project photos (41 elevators + 12 wood) and new lift photos appear first', () => {
  const counts = getCategoryCounts(PORTFOLIO_ITEMS);
  assert.equal(counts.elevator, 41);
  assert.equal(counts.wood, 12);
  assert.equal(counts.all, 53);

  const elevatorItems = filterPortfolioItems(PORTFOLIO_ITEMS, {
    category: 'elevator',
    subCategory: 'all',
    query: '',
  });
  assert.equal(elevatorItems[0].id, 'work-43');
  assert.equal(elevatorItems[1].id, 'work-44');

  const industrialItems = filterPortfolioItems(PORTFOLIO_ITEMS, {
    category: 'elevator',
    subCategory: 'industrial-cargo',
    query: '',
  });
  assert.equal(industrialItems[0].id, 'work-43');
  assert.equal(industrialItems[1].id, 'work-44');
});

test('Persian numeral and Arabic/Persian character normalization works accurately', () => {
  assert.equal(toPersianDigits('51 پروژه'), '۵۱ پروژه');
  assert.equal(normalizeDigits('۰۹۱۲۳۴۵۶۷۸۹'), '09123456789');
  assert.equal(
    normalizePersianText('دكوراسيون چوبي'),
    normalizePersianText('دکوراسیون چوبی')
  );
  assert.equal(formatPhoneDisplay('09123456789'), '0912 345 6789');
});

test('portfolio filtering supports main category, sub-category, and Persian/Arabic search', () => {
  const woodOnly = filterPortfolioItems(PORTFOLIO_ITEMS, {
    category: 'wood',
    subCategory: 'all',
    query: '',
  });
  assert.equal(woodOnly.length, 12);

  const stairLifts = filterPortfolioItems(PORTFOLIO_ITEMS, {
    category: 'elevator',
    subCategory: 'accessibility-stair',
    query: '',
  });
  assert.equal(stairLifts.length, 2);

  const searchCabinet = filterPortfolioItems(PORTFOLIO_ITEMS, {
    category: 'all',
    subCategory: 'all',
    query: 'كابينت',
  });
  assert.ok(searchCabinet.length >= 2);

  assert.deepEqual(getAvailableSubCategories('wood'), [
    'all',
    'ceiling-lighting',
    'cabinet-mdf',
  ]);
  assert.equal(getAvailableSubCategories('elevator').length, 5);
});

test('multi-page navigation, project detail resolution, and URL query builders work cleanly', () => {
  assert.equal(isNavGroupActive('elevators', 'services'), true);
  assert.equal(isNavGroupActive('wood-decor', 'services'), true);
  assert.equal(isNavGroupActive('portfolio-wood', 'portfolio'), true);
  assert.equal(isNavGroupActive('project', 'portfolio'), true);
  assert.equal(isNavGroupActive('about', 'services'), false);

  const item = resolveProjectById('work-18');
  assert.equal(item.id, 'work-18');
  assert.equal(resolveProjectById('nonexistent').id, PORTFOLIO_ITEMS[0].id);

  const adjacent = getAdjacentProjects('work-18');
  assert.notEqual(adjacent.prev.id, 'work-18');
  assert.notEqual(adjacent.next.id, 'work-18');

  const related = getRelatedProjects(item, 4);
  assert.equal(related.length, 4);
  assert.ok(related.every((r) => r.id !== item.id && r.category === 'elevator'));

  assert.equal(
    parseSubCategoryParam('accessibility-stair', ['all', 'accessibility-stair']),
    'accessibility-stair'
  );
  assert.equal(
    parseSubCategoryParam('invalid', ['all', 'accessibility-stair']),
    'all'
  );

  assert.equal(buildProjectUrl('work-18'), '/pages/project.html?id=work-18');
  assert.equal(
    buildCategoryGalleryUrl('elevator', 'accessibility-stair'),
    '/pages/portfolio-elevators.html?sub=accessibility-stair'
  );
  assert.equal(
    buildContactUrl({ project: 'wood-6' }),
    '/contact.html?project=wood-6'
  );

  const contactCtx = resolveInitialContactContext('?project=wood-6');
  assert.equal(contactCtx.referencedProject?.id, 'wood-6');
  assert.ok(contactCtx.initialServiceType.includes('دکوراسیون'));
});

test('lightbox index navigation wraps cleanly in both directions', () => {
  assert.equal(getNextLightboxIndex(0, 5, 'prev'), 4);
  assert.equal(getNextLightboxIndex(4, 5, 'next'), 0);
  assert.equal(getNextLightboxIndex(2, 5, 'next'), 3);
  assert.equal(getNextLightboxIndex(0, 0, 'next'), -1);
});

test('contact form validation catches empty/invalid fields and accepts Persian mobile digits', () => {
  const emptyErrors = validateContactForm({
    fullName: '',
    phone: '',
    serviceType: 'درخواست بازدید و کارشناسی در محل',
    projectRef: '',
    message: '',
  });
  assert.ok(emptyErrors.fullName);
  assert.ok(emptyErrors.phone);
  assert.ok(emptyErrors.message);

  assert.equal(isValidIranPhone('۰۹۱۲-۳۴۵-۶۷۸۹'), true);
  assert.equal(isValidIranPhone('12345'), false);
  assert.equal(normalizeIranPhone('۰۹۳۵ ۱۲۳ ۴۵۶۷'), '09351234567');

  const validErrors = validateContactForm({
    fullName: 'محمد رضایی',
    phone: '۰۹۱۲۳۴۵۶۷۸۹',
    serviceType: 'بالابر مسکونی و منازل فاقد آسانسور',
    projectRef: 'EL-18',
    message: 'نیاز به کارشناسی بالابر برای ساختمان سه طبقه دارم.',
  });
  assert.deepEqual(validErrors, {});

  const summary = buildInquiryMessageText({
    fullName: 'محمد رضایی',
    phone: '۰۹۱۲۳۴۵۶۷۸۹',
    serviceType: 'بالابر مسکونی و منازل فاقد آسانسور',
    projectRef: 'EL-18',
    message: 'نیاز به کارشناسی بالابر دارم.',
  });
  assert.ok(summary.includes('09123456789'));
  assert.ok(summary.includes('EL-18'));
});

test('contact name uses Jamshidi only (zero Ali-Asghar) and only the 3 verified phone numbers exist', () => {
  assert.equal(BRAND_INFO.manager, 'جمشیدی');
  assert.equal(PHONE_NUMBERS.length, 3, 'Expected exactly 3 verified phone numbers');
  assert.deepEqual(
    PHONE_NUMBERS.map((p) => p.number),
    ['09195068613', '09358951889', '09200693716']
  );
  assert.deepEqual(
    PHONE_NUMBERS.map((p) => p.tel),
    ['+989195068613', '+989358951889', '+989200693716']
  );

  for (const entry of PHONE_NUMBERS) {
    assert.equal(
      isValidIranPhone(entry.number),
      true,
      `Invalid published phone number: ${entry.number}`
    );
  }

  const forbiddenNames = ['علی‌اصغر', 'علی اصغر'];

  // Check all standalone HTML files
  for (const route of Object.values(SITE_ROUTES)) {
    const html = fs.readFileSync(path.resolve(process.cwd(), route.file), 'utf8');
    for (const name of forbiddenNames) {
      assert.equal(
        html.includes(name),
        false,
        `Found forbidden name ${name} in ${route.file}`
      );
    }
  }

  // Check all TS/TSX source files (excluding this test file)
  const scanSrc = (dir: string) => {
    for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
      const fullPath = path.join(dir, entry.name);
      if (entry.isDirectory()) {
        scanSrc(fullPath);
      } else if (
        (entry.name.endsWith('.tsx') || entry.name.endsWith('.ts')) &&
        !entry.name.endsWith('.test.ts')
      ) {
        const code = fs.readFileSync(fullPath, 'utf8');
        for (const name of forbiddenNames) {
          assert.equal(
            code.includes(name),
            false,
            `Found forbidden name ${name} in ${fullPath}`
          );
        }
      }
    }
  };
  scanSrc(path.resolve(process.cwd(), 'src'));
});

test('no unprofessional item counts or phone-line counts appear in HTML pages or UI source code', () => {
  const forbiddenPatterns = [
    '۵۱ نمونه‌کار',
    '۵۱ پروژه',
    '۳۹ نمونه‌کار',
    '۳۹ پروژه',
    '۳۹ تصویر',
    '۱۲ نمونه‌کار',
    '۱۲ پروژه',
    '۱۲ تصویر',
    '(۵۱',
    '(۳۹)',
    '(۱۲)',
    '۳ شماره',
    'سه شماره',
    'مورد باقی‌مانده',
    '09123456789',
    '09351234567',
    '09901234567',
    '+989123456789',
    '+989351234567',
    '+989901234567',
    'تابلو برق و مکانیزم',
    'مسکونی و پانوراما',
    'پانوراما دو',
    'مکانیزم',
    'رایگان',
    'process.env',
    'GEMINI_API_KEY',
  ];

  for (const route of Object.values(SITE_ROUTES)) {
    const html = fs.readFileSync(path.resolve(process.cwd(), route.file), 'utf8');
    for (const pattern of forbiddenPatterns) {
      assert.equal(
        html.includes(pattern),
        false,
        `Found forbidden count "${pattern}" in ${route.file}`
      );
    }
  }

  const scanSrc = (dir: string) => {
    for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
      const fullPath = path.join(dir, entry.name);
      if (entry.isDirectory()) {
        scanSrc(fullPath);
      } else if (
        (entry.name.endsWith('.tsx') || entry.name.endsWith('.ts')) &&
        !entry.name.endsWith('.test.ts')
      ) {
        const code = fs.readFileSync(fullPath, 'utf8');
        for (const pattern of forbiddenPatterns) {
          assert.equal(
            code.includes(pattern),
            false,
            `Found forbidden count "${pattern}" in ${fullPath}`
          );
        }
      }
    }
  };
  scanSrc(path.resolve(process.cwd(), 'src'));
});

test('withBase and getBasePath resolve GitHub Pages subpath "/-/" and dev root "/" accurately', () => {
  assert.equal(getBasePath('/'), '/');
  assert.equal(getBasePath('/-/'), '/-/');
  assert.equal(getBasePath('/-'), '/-/');
  assert.equal(getBasePath('-'), '/-/');

  assert.equal(withBase('/home.html', '/'), '/home.html');
  assert.equal(withBase('/home.html', '/-/'), '/-/home.html');
  assert.equal(
    withBase('/pages/elevators.html', '/-/'),
    '/-/pages/elevators.html'
  );
  assert.equal(
    withBase('/assets/aistudio/photo_c3db0b6b.jpg', '/-/'),
    '/-/assets/aistudio/photo_c3db0b6b.jpg'
  );
  // Avoid double-prefixing
  assert.equal(withBase('/-/home.html', '/-/'), '/-/home.html');
  // Preserve external, hash, tel, and sms links untouched
  assert.equal(withBase('tel:09123456789', '/-/'), 'tel:09123456789');
  assert.equal(withBase('https://example.com', '/-/'), 'https://example.com');
  assert.equal(withBase('#top', '/-/'), '#top');
});

test('GitHub Pages deployment configuration builds dist with "/-/" base and has no duplicate artifact uploads', () => {
  const viteConfig = fs.readFileSync(
    path.resolve(process.cwd(), 'vite.config.ts'),
    'utf8'
  );
  assert.match(
    viteConfig,
    /base:\s*command\s*===\s*['"]build['"]\s*\?\s*['"]\/-\/['"]\s*:\s*['"]\/['"]/,
    'vite.config.ts must configure base "/-/" for production build'
  );

  const nojekyllPath = path.resolve(process.cwd(), 'public/.nojekyll');
  assert.equal(fs.existsSync(nojekyllPath), true, 'Missing public/.nojekyll');

  const workflowDir = path.resolve(process.cwd(), '.github/workflows');
  const workflowFiles = fs
    .readdirSync(workflowDir)
    .filter((f) => f.endsWith('.yml') || f.endsWith('.yaml'));
  assert.equal(
    workflowFiles.length,
    1,
    `Expected exactly 1 GitHub Pages workflow file, found: ${workflowFiles.join(', ')}`
  );

  const workflow = fs.readFileSync(
    path.join(workflowDir, workflowFiles[0]),
    'utf8'
  );
  assert.match(workflow, /npm run build/, 'Workflow must execute npm run build');
  assert.match(
    workflow,
    /path:\s*\.\/dist/,
    'Workflow must upload only ./dist directory'
  );
  const uploadMatches = workflow.match(/actions\/upload-pages-artifact/g) ?? [];
  assert.equal(
    uploadMatches.length,
    1,
    'Workflow must call actions/upload-pages-artifact exactly once'
  );
});





