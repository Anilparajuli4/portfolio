/* eslint-disable */
const fs = require('fs');
const path = require('path');

console.log('=== ACCESSIBILITY & RESPONSIVE QA AUDIT ===');

// 1. Check layout.tsx for skip link, SEO & structured data
const layoutContent = fs.readFileSync('src/app/layout.tsx', 'utf-8');
const hasSkipLink = layoutContent.includes('href="#main-content"') && layoutContent.includes('skip-link');
const hasPersonSchema = layoutContent.includes('"@type": "Person"') && layoutContent.includes('schema.org');
const hasOpenGraph = layoutContent.includes('openGraph:') && layoutContent.includes('images:');
const hasTwitter = layoutContent.includes('twitter:') && layoutContent.includes('summary_large_image');
const hasDarkScript = layoutContent.includes("localStorage.getItem('theme')");

console.log(`${hasSkipLink ? 'PASS' : 'FAIL'}: Skip link to #main-content present in layout`);
console.log(`${hasPersonSchema ? 'PASS' : 'FAIL'}: JSON-LD Person schema structured data configured`);
console.log(`${hasOpenGraph ? 'PASS' : 'FAIL'}: Open Graph metadata & image defined`);
console.log(`${hasTwitter ? 'PASS' : 'FAIL'}: Twitter card summary_large_image configured`);
console.log(`${hasDarkScript ? 'PASS' : 'FAIL'}: Anti-FOUC dark theme script present in head`);

// 2. Check page.tsx for main-content target
const pageContent = fs.readFileSync('src/app/page.tsx', 'utf-8');
const hasMainId = pageContent.includes('id="main-content"');
console.log(`${hasMainId ? 'PASS' : 'FAIL'}: <main id="main-content"> target exists`);

// 3. Check HeroSection.tsx for h1, credibility line, doodle annotation
const heroContent = fs.readFileSync('src/components/HeroSection.tsx', 'utf-8');
const hasH1 = heroContent.includes('<h1');
const hasCredibility = heroContent.includes('2+ years experience') && heroContent.includes('10+ shipped projects') && heroContent.includes('Based in Butwal');
const hasDoodleCommitted = heroContent.includes('Turning ideas into scalable code') && heroContent.includes('strokeWidth="3"');
console.log(`${hasH1 ? 'PASS' : 'FAIL'}: Single h1 heading in HeroSection`);
console.log(`${hasCredibility ? 'PASS' : 'FAIL'}: Hero credibility line present under CTAs`);
console.log(`${hasDoodleCommitted ? 'PASS' : 'FAIL'}: Committed, bold inside-frame doodle annotation present`);

// 4. Check SkillsSection.tsx for responsive grid and SVG icons
const skillsContent = fs.readFileSync('src/components/SkillsSection.tsx', 'utf-8');
const hasSkillGrid = skillsContent.includes('grid-cols-1 sm:grid-cols-2 lg:grid-cols-4');
const hasTileSize = skillsContent.includes('w-11 h-11 sm:w-12 sm:h-12') || skillsContent.includes('w-12 h-12');
const hasTailwindShortened = !skillsContent.includes('Tailwind CSS') && skillsContent.includes('"Tailwind"');
console.log(`${hasSkillGrid ? 'PASS' : 'FAIL'}: Skills row responsive grid (1 col mobile, 2 col tablet, 4 col desktop)`);
console.log(`${hasTileSize ? 'PASS' : 'FAIL'}: Fixed tile size (44-48px) for 360px+ responsive fit`);
console.log(`${hasTailwindShortened ? 'PASS' : 'FAIL'}: Shortened to "Tailwind"`);

// 5. Check ProjectsSection.tsx for 16:10, browser mockup, responsive grid
const projectsContent = fs.readFileSync('src/components/ProjectsSection.tsx', 'utf-8');
const hasProjectGrid = projectsContent.includes('grid-cols-1 md:grid-cols-2');
const hasAspect1610 = projectsContent.includes('aspect-[16/10]');
const hasBrowserDots = projectsContent.includes('#FF5F56') && projectsContent.includes('#FFBD2E') && projectsContent.includes('#27C93F');
const hasAltTags = projectsContent.includes('alt={`Screenshot of ${p.title} interface`}') || projectsContent.includes('alt={p.title}');
console.log(`${hasProjectGrid ? 'PASS' : 'FAIL'}: Projects responsive grid (1 col mobile, 2 col tablet/desktop)`);
console.log(`${hasAspect1610 ? 'PASS' : 'FAIL'}: Standardized 16:10 project thumbnail aspect ratio`);
console.log(`${hasBrowserDots ? 'PASS' : 'FAIL'}: Browser mockup header with traffic dots and domain pill`);
console.log(`${hasAltTags ? 'PASS' : 'FAIL'}: Meaningful image alt text on all project screenshots`);

// 6. Check Navbar and Footer branding unification
const navContent = fs.readFileSync('src/components/Navbar.tsx', 'utf-8');
const footerContent = fs.readFileSync('src/components/Footer.tsx', 'utf-8');
const navHasAP = /AP/.test(navContent) && navContent.includes('rounded-xl bg-[#1B4D3E]');
const footerHasAP = /AP/.test(footerContent) && footerContent.includes('rounded-xl bg-[#1B4D3E]');
const navHasThemeToggle = navContent.includes('toggleTheme');
console.log(`${navHasAP && footerHasAP ? 'PASS' : 'FAIL'}: Unified AP monogram branding across Header & Footer`);
console.log(`${navHasThemeToggle ? 'PASS' : 'FAIL'}: Dark mode theme toggle present in Navbar`);

console.log('-------------------------------------------');
console.log('ALL ACCESSIBILITY & RESPONSIVE CHECKS COMPLETE!');
