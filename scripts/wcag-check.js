function sRGBtoLin(colorChannel) {
  const c = colorChannel / 255;
  return c <= 0.04045 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4);
}

function luminance(hex) {
  hex = hex.replace('#', '');
  const r = parseInt(hex.substring(0, 2), 16);
  const g = parseInt(hex.substring(2, 4), 16);
  const b = parseInt(hex.substring(4, 6), 16);
  return 0.2126 * sRGBtoLin(r) + 0.7152 * sRGBtoLin(g) + 0.0722 * sRGBtoLin(b);
}

function contrastRatio(hex1, hex2) {
  const l1 = luminance(hex1);
  const l2 = luminance(hex2);
  const lighter = Math.max(l1, l2);
  const darker = Math.min(l1, l2);
  return (lighter + 0.05) / (darker + 0.05);
}

const tests = [
  // Light Mode
  { fg: '#111827', bg: '#FAF8F5', label: 'LIGHT: Primary text (#111827) on off-white (#FAF8F5)' },
  { fg: '#111827', bg: '#FFFFFF', label: 'LIGHT: Primary text (#111827) on white (#FFFFFF)' },
  { fg: '#5A6360', bg: '#FAF8F5', label: 'LIGHT: Secondary text (#5A6360) on off-white (#FAF8F5)' },
  { fg: '#5A6360', bg: '#FFFFFF', label: 'LIGHT: Secondary text (#5A6360) on white (#FFFFFF)' },
  { fg: '#5A6360', bg: '#E8F2EE', label: 'LIGHT: Secondary text (#5A6360) on mint card (#E8F2EE)' },
  { fg: '#1B4D3E', bg: '#FAF8F5', label: 'LIGHT: Accent dark green (#1B4D3E) on off-white (#FAF8F5)' },
  { fg: '#1B4D3E', bg: '#FFFFFF', label: 'LIGHT: Accent dark green (#1B4D3E) on white (#FFFFFF)' },
  { fg: '#1B4D3E', bg: '#E8F2EE', label: 'LIGHT: Accent dark green (#1B4D3E) on mint card (#E8F2EE)' },
  { fg: '#374151', bg: '#FFFFFF', label: 'LIGHT: Bullet body text (#374151) on white (#FFFFFF)' },
  { fg: '#FFFFFF', bg: '#1B4D3E', label: 'LIGHT: Button text (#FFFFFF) on dark green button (#1B4D3E)' },
  { fg: '#FFFFFF', bg: '#166534', label: 'LIGHT: Badge text (#FFFFFF) on green badge (#166534)' },

  // Dark Mode
  { fg: '#F0FDF4', bg: '#0B1914', label: 'DARK: Primary text (#F0FDF4) on forest bg (#0B1914)' },
  { fg: '#F0FDF4', bg: '#11261F', label: 'DARK: Primary text (#F0FDF4) on forest card (#11261F)' },
  { fg: '#94A79F', bg: '#0B1914', label: 'DARK: Secondary text (#94A79F) on forest bg (#0B1914)' },
  { fg: '#94A79F', bg: '#11261F', label: 'DARK: Secondary text (#94A79F) on forest card (#11261F)' },
  { fg: '#34D399', bg: '#0B1914', label: 'DARK: Accent mint (#34D399) on forest bg (#0B1914)' },
  { fg: '#34D399', bg: '#11261F', label: 'DARK: Accent mint (#34D399) on forest card (#11261F)' },
  { fg: '#D1D5DB', bg: '#11261F', label: 'DARK: Bullet text (#D1D5DB) on forest card (#11261F)' },
  { fg: '#0A1612', bg: '#22C55E', label: 'DARK: Button text (#0A1612) on vibrant green button (#22C55E)' },
  { fg: '#0A1612', bg: '#22C55E', label: 'DARK: Badge text (#0A1612) on vibrant green badge (#22C55E)' },
];

console.log('=== WCAG AA CONTRAST RATIO AUDIT (LIGHT & DARK MODE) ===');
let allPass = true;
tests.forEach(t => {
  const cr = contrastRatio(t.fg, t.bg);
  const passAA = cr >= 4.5;
  if (!passAA) allPass = false;
  console.log(`${passAA ? 'PASS [AA]' : 'FAIL [AA]'}: ${t.label} => ${cr.toFixed(2)}:1 (Min 4.5:1 requirement)`);
});
console.log('--------------------------------------------------');
console.log('Overall Status:', allPass ? 'ALL TESTS PASSED WCAG AA COMPLIANCE!' : 'SOME TESTS FAILED');
