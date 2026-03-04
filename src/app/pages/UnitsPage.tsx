import { CodeBlock } from '../components/CodeBlock';
import { ExampleBox } from '../components/ExampleBox';
import { InfoBox } from '../components/InfoBox';
import { Ruler, Maximize2 } from 'lucide-react';

export function UnitsPage() {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-4xl font-bold text-zinc-900 dark:text-zinc-100 mb-4">CSS Units</h1>
        <p className="text-lg text-zinc-600 dark:text-zinc-400">
          Understanding absolute and relative units is crucial for responsive design. Learn when to use px, em, rem, %, vw, vh, and more.
        </p>
      </div>

      <InfoBox type="info" title="Units Overview">
        CSS supports two main categories of units: Absolute units (fixed size like px, pt, cm) and Relative units (based on other values like em, rem, %, vw, vh). Absolute units are consistent across devices but don't scale. Relative units adapt to context (font size, viewport, parent element) making them ideal for responsive design. Modern best practice: use rem for typography, % or viewport units for layout, and px only when you need exact values.
      </InfoBox>

      <div className="bg-gradient-to-r from-violet-50 to-purple-50 dark:from-violet-950/30 dark:to-purple-950/30 border border-violet-200 dark:border-violet-800 rounded-xl p-6">
        <h3 className="text-xl font-semibold text-violet-900 dark:text-violet-300 mb-3">Definition</h3>
        <p className="text-zinc-700 dark:text-zinc-300 leading-relaxed">
          <strong className="text-violet-700 dark:text-violet-400">CSS Units</strong> define sizes and distances in stylesheets.
          <strong>Absolute units</strong> have fixed sizes: <strong>px</strong> (pixels), <strong>pt</strong> (points - 1pt = 1.33px),
          <strong>cm</strong> (centimeters - 1cm = 37.8px), <strong>mm</strong> (millimeters - 1mm = 3.78px),
          <strong>in</strong> (inches - 1in = 96px), <strong>pc</strong> (picas - 1pc = 16px).
          <strong>Relative units</strong> scale based on context: <strong>em</strong> (relative to parent font-size),
          <strong>rem</strong> (relative to root font-size), <strong>%</strong> (percentage of parent),
          <strong>vw/vh</strong> (viewport width/height), <strong>vmin/vmax</strong> (smallest/largest viewport dimension),
          <strong>ch</strong> (width of "0" character), <strong>ex</strong> (x-height of font).
          Choose units based on use case: rem for scalable typography, % for flexible layouts, vw/vh for viewport-relative sizing.
        </p>
      </div>

      {/* Absolute Units */}
      <section>
        <div className="flex items-center gap-3 mb-4">
          <Ruler className="w-6 h-6 text-violet-600 dark:text-violet-400" />
          <h2 className="text-2xl font-semibold text-zinc-900 dark:text-zinc-100">Absolute Units</h2>
        </div>
        <p className="text-zinc-700 dark:text-zinc-300 mb-4">
          Absolute units have fixed sizes that don't change based on context. They're consistent across devices.
        </p>

        <CodeBlock
          title="Absolute Units - Pixel Conversions"
          code={`/* ========== PIXELS (px) - Most Common ========== */
/* 1px = 1 pixel on screen */
/* Standard unit for precise control */

.box-16px {
  width: 16px;
  height: 16px;
  /* Exactly 16 pixels */
}

.box-32px {
  width: 32px;
  height: 32px;
  /* Exactly 32 pixels */
}

.font-14px {
  font-size: 14px;
  /* Exactly 14 pixels tall */
}

.font-16px {
  font-size: 16px;
  /* Default browser size */
}

.font-24px {
  font-size: 24px;
  /* Exactly 24 pixels tall */
}

/* Common pixel values */
/* 8px, 12px, 14px, 16px, 18px, 20px, 24px, 32px, 48px, 64px */

/* ========== POINTS (pt) ========== */
/* Primarily used in print media */
/* 1pt = 1.33px (approximately) */

.font-12pt {
  font-size: 12pt;
  /* = 16px (12 × 1.33 = 16) */
}

.font-14pt {
  font-size: 14pt;
  /* = 18.67px (14 × 1.33 ≈ 19px) */
}

.font-16pt {
  font-size: 16pt;
  /* = 21.33px (16 × 1.33 ≈ 21px) */
}

/* ========== INCHES (in) ========== */
/* Physical measurement */
/* 1in = 96px */

.width-1in {
  width: 1in;
  /* = 96px */
}

.width-2in {
  width: 2in;
  /* = 192px (2 × 96) */
}

.margin-half-inch {
  margin: 0.5in;
  /* = 48px (0.5 × 96) */
}

/* ========== CENTIMETERS (cm) ========== */
/* Physical measurement */
/* 1cm = 37.8px (approximately) */

.width-5cm {
  width: 5cm;
  /* = 189px (5 × 37.8) */
}

.padding-1cm {
  padding: 1cm;
  /* = 37.8px ≈ 38px */
}

.height-10cm {
  height: 10cm;
  /* = 378px (10 × 37.8) */
}

/* ========== MILLIMETERS (mm) ========== */
/* Physical measurement */
/* 1mm = 3.78px (approximately) */

.border-5mm {
  border-width: 5mm;
  /* = 18.9px (5 × 3.78 ≈ 19px) */
}

.width-50mm {
  width: 50mm;
  /* = 189px (50 × 3.78) */
}

/* ========== PICAS (pc) ========== */
/* Typographic unit */
/* 1pc = 16px */

.font-1pc {
  font-size: 1pc;
  /* = 16px */
}

.margin-2pc {
  margin: 2pc;
  /* = 32px (2 × 16) */
}

/* ========== CONVERSION TABLE ========== */
/* 
Unit    | Pixels       | Use Case
--------|--------------|------------------
1px     | 1px          | Precise control
1pt     | 1.33px       | Print media
1in     | 96px         | Print media
1cm     | 37.8px       | Print media
1mm     | 3.78px       | Print media
1pc     | 16px         | Typography

Common conversions:
12pt = 16px
14pt = 19px
16pt = 21px
1cm  = 38px
1in  = 96px
*/`}
        />

        <ExampleBox title="Absolute Units Comparison - All in Pixels">
          <div className="space-y-6">
            {/* Pixel Examples */}
            <div>
              <h4 className="font-semibold mb-3 text-zinc-700 dark:text-zinc-300">Pixels (px) - Base Unit</h4>
              <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
                {[
                  { px: 8, label: '8px' },
                  { px: 16, label: '16px' },
                  { px: 24, label: '24px' },
                  { px: 32, label: '32px' },
                  { px: 48, label: '48px' }
                ].map(({ px, label }) => (
                  <div key={px} className="text-center">
                    <div 
                      className="bg-violet-500 mx-auto mb-2"
                      style={{ width: `${px}px`, height: `${px}px` }}
                    />
                    <p className="text-sm text-zinc-600 dark:text-zinc-400">{label}</p>
                    <p className="text-xs text-zinc-500 dark:text-zinc-500">{px}px</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Points to Pixels */}
            <div className="bg-blue-50 dark:bg-blue-950/30 border border-blue-200 dark:border-blue-800 rounded-lg p-4">
              <h4 className="font-semibold mb-3 text-blue-900 dark:text-blue-300">Points (pt) → Pixels (1pt = 1.33px)</h4>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {[
                  { pt: 12, px: 16, label: '12pt = 16px' },
                  { pt: 14, px: 19, label: '14pt ≈ 19px' },
                  { pt: 16, px: 21, label: '16pt ≈ 21px' },
                  { pt: 18, px: 24, label: '18pt = 24px' }
                ].map(({ pt, px, label }) => (
                  <div key={pt} className="text-center">
                    <div 
                      className="bg-blue-500 mx-auto mb-2"
                      style={{ width: `${px}px`, height: `${px}px` }}
                    />
                    <p className="text-sm text-zinc-700 dark:text-zinc-300">{label}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Inches to Pixels */}
            <div className="bg-green-50 dark:bg-green-950/30 border border-green-200 dark:border-green-800 rounded-lg p-4">
              <h4 className="font-semibold mb-3 text-green-900 dark:text-green-300">Inches (in) → Pixels (1in = 96px)</h4>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                {[
                  { inch: 0.25, px: 24, label: '0.25in = 24px' },
                  { inch: 0.5, px: 48, label: '0.5in = 48px' },
                  { inch: 1, px: 96, label: '1in = 96px' }
                ].map(({ inch, px, label }) => (
                  <div key={inch} className="text-center">
                    <div 
                      className="bg-green-500 mx-auto mb-2"
                      style={{ width: `${px}px`, height: `${px}px` }}
                    />
                    <p className="text-sm text-zinc-700 dark:text-zinc-300">{label}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Centimeters to Pixels */}
            <div className="bg-purple-50 dark:bg-purple-950/30 border border-purple-200 dark:border-purple-800 rounded-lg p-4">
              <h4 className="font-semibold mb-3 text-purple-900 dark:text-purple-300">Centimeters (cm) → Pixels (1cm ≈ 38px)</h4>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                {[
                  { cm: 1, px: 38, label: '1cm ≈ 38px' },
                  { cm: 2, px: 76, label: '2cm ≈ 76px' },
                  { cm: 3, px: 113, label: '3cm ≈ 113px' }
                ].map(({ cm, px, label }) => (
                  <div key={cm} className="text-center">
                    <div 
                      className="bg-purple-500 mx-auto mb-2"
                      style={{ width: `${px}px`, height: `${px}px` }}
                    />
                    <p className="text-sm text-zinc-700 dark:text-zinc-300">{label}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Conversion Reference Table */}
            <div className="bg-zinc-100 dark:bg-zinc-800 rounded-lg p-6">
              <h4 className="font-semibold mb-4 text-zinc-900 dark:text-zinc-100">Quick Conversion Reference</h4>
              <div className="grid md:grid-cols-2 gap-4 text-sm">
                <div className="space-y-2">
                  <div className="flex justify-between p-2 bg-white dark:bg-zinc-700 rounded">
                    <span className="font-mono text-zinc-700 dark:text-zinc-300">1px</span>
                    <span className="text-violet-600 dark:text-violet-400">= 1 pixel</span>
                  </div>
                  <div className="flex justify-between p-2 bg-white dark:bg-zinc-700 rounded">
                    <span className="font-mono text-zinc-700 dark:text-zinc-300">1pt</span>
                    <span className="text-blue-600 dark:text-blue-400">= 1.33px</span>
                  </div>
                  <div className="flex justify-between p-2 bg-white dark:bg-zinc-700 rounded">
                    <span className="font-mono text-zinc-700 dark:text-zinc-300">1pc</span>
                    <span className="text-green-600 dark:text-green-400">= 16px</span>
                  </div>
                </div>
                <div className="space-y-2">
                  <div className="flex justify-between p-2 bg-white dark:bg-zinc-700 rounded">
                    <span className="font-mono text-zinc-700 dark:text-zinc-300">1in</span>
                    <span className="text-purple-600 dark:text-purple-400">= 96px</span>
                  </div>
                  <div className="flex justify-between p-2 bg-white dark:bg-zinc-700 rounded">
                    <span className="font-mono text-zinc-700 dark:text-zinc-300">1cm</span>
                    <span className="text-pink-600 dark:text-pink-400">= 37.8px</span>
                  </div>
                  <div className="flex justify-between p-2 bg-white dark:bg-zinc-700 rounded">
                    <span className="font-mono text-zinc-700 dark:text-zinc-300">1mm</span>
                    <span className="text-orange-600 dark:text-orange-400">= 3.78px</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </ExampleBox>
      </section>

      {/* Relative Units */}
      <section>
        <div className="flex items-center gap-3 mb-4">
          <Maximize2 className="w-6 h-6 text-blue-600 dark:text-blue-400" />
          <h2 className="text-2xl font-semibold text-zinc-900 dark:text-zinc-100">Relative Units</h2>
        </div>
        <p className="text-zinc-700 dark:text-zinc-300 mb-4">
          Relative units scale based on other values (font size, viewport, parent). Essential for responsive design.
        </p>

        <CodeBlock
          title="Relative Units - Pixel Examples"
          code={`/* ========== EM - Relative to PARENT font-size ========== */
/* If parent font-size is 16px: */

.parent {
  font-size: 16px;  /* Base size */
}

.child-1em {
  font-size: 1em;
  /* = 16px (1 × 16px) */
}

.child-1-5em {
  font-size: 1.5em;
  /* = 24px (1.5 × 16px) */
}

.child-2em {
  font-size: 2em;
  /* = 32px (2 × 16px) */
}

.padding-1em {
  padding: 1em;
  /* = 16px if font-size is 16px */
  /* = 24px if font-size is 24px */
  /* Scales with font size! */
}

/* ⚠️ EM COMPOUNDS with nesting! */
.parent {
  font-size: 16px;
}

.child {
  font-size: 1.5em;
  /* = 24px (1.5 × 16px) */
}

.grandchild {
  font-size: 1.5em;
  /* = 36px (1.5 × 24px) - COMPOUNDED! */
}

/* ========== REM - Relative to ROOT (html) font-size ========== */
/* Default browser root font-size: 16px */
/* REM does NOT compound! */

html {
  font-size: 16px;  /* Root size */
}

.text-1rem {
  font-size: 1rem;
  /* = 16px (1 × 16px root) */
}

.text-1-25rem {
  font-size: 1.25rem;
  /* = 20px (1.25 × 16px root) */
}

.text-1-5rem {
  font-size: 1.5rem;
  /* = 24px (1.5 × 16px root) */
}

.text-2rem {
  font-size: 2rem;
  /* = 32px (2 × 16px root) */
}

.padding-1rem {
  padding: 1rem;
  /* = 16px (always, regardless of element's font-size) */
}

.margin-2rem {
  margin: 2rem;
  /* = 32px (2 × 16px root) */
}

/* Common REM values (assuming 16px root): */
/* 0.5rem  = 8px   */
/* 0.75rem = 12px  */
/* 0.875rem = 14px */
/* 1rem    = 16px  */
/* 1.125rem = 18px */
/* 1.25rem = 20px  */
/* 1.5rem  = 24px  */
/* 2rem    = 32px  */
/* 3rem    = 48px  */
/* 4rem    = 64px  */

/* ========== PERCENTAGE (%) - Relative to PARENT ========== */

.parent {
  width: 400px;
  font-size: 20px;
}

.child-50-percent {
  width: 50%;
  /* = 200px (50% of 400px parent) */
}

.child-75-percent {
  width: 75%;
  /* = 300px (75% of 400px parent) */
}

.child-100-percent {
  width: 100%;
  /* = 400px (100% of 400px parent) */
}

.font-150-percent {
  font-size: 150%;
  /* = 30px (150% of 20px parent) */
}

/* ========== VW (Viewport Width) ========== */
/* Relative to viewport width */
/* If viewport is 1000px wide: */

.width-10vw {
  width: 10vw;
  /* = 100px (10% of 1000px viewport) */
}

.width-50vw {
  width: 50vw;
  /* = 500px (50% of 1000px viewport) */
}

.width-100vw {
  width: 100vw;
  /* = 1000px (100% of 1000px viewport) */
}

/* Common use: Full-width sections */
.hero {
  width: 100vw;
  /* Always full viewport width */
}

/* ========== VH (Viewport Height) ========== */
/* Relative to viewport height */
/* If viewport is 800px tall: */

.height-50vh {
  height: 50vh;
  /* = 400px (50% of 800px viewport height) */
}

.height-100vh {
  height: 100vh;
  /* = 800px (100% of 800px viewport height) */
}

/* Common use: Full-height sections */
.hero {
  height: 100vh;
  /* Always full viewport height */
}

/* ========== VMIN (Smaller of VW or VH) ========== */
/* If viewport is 1000px wide × 800px tall: */
/* vmin uses 800px (smaller dimension) */

.square-50vmin {
  width: 50vmin;
  height: 50vmin;
  /* = 400px × 400px (50% of 800px) */
  /* Always a square! */
}

/* ========== VMAX (Larger of VW or VH) ========== */
/* If viewport is 1000px wide × 800px tall: */
/* vmax uses 1000px (larger dimension) */

.size-50vmax {
  width: 50vmax;
  /* = 500px (50% of 1000px) */
}

/* ========== CH (Character Width) ========== */
/* 1ch = width of "0" character in current font */
/* Useful for limiting line length */

.readable-text {
  max-width: 60ch;
  /* Limits line to ~60 characters */
  /* If "0" is 10px wide: max-width = 600px */
}

/* ========== EX (x-height) ========== */
/* 1ex = height of lowercase "x" in current font */
/* Rarely used, font-dependent */

.small-icon {
  width: 1ex;
  height: 1ex;
  /* Scales with font's x-height */
}`}
        />

        <ExampleBox title="Relative Units Comparison - All in Pixels">
          <div className="space-y-8">
            {/* EM Examples */}
            <div>
              <h4 className="font-semibold mb-3 text-zinc-700 dark:text-zinc-300">EM - Relative to Parent Font Size</h4>
              <div className="bg-blue-50 dark:bg-blue-950/30 border border-blue-200 dark:border-blue-800 rounded-lg p-6">
                <p className="text-sm mb-4 text-zinc-600 dark:text-zinc-400">Parent font-size: 16px</p>
                <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
                  {[
                    { em: 0.5, px: 8, label: '0.5em = 8px' },
                    { em: 1, px: 16, label: '1em = 16px' },
                    { em: 1.5, px: 24, label: '1.5em = 24px' },
                    { em: 2, px: 32, label: '2em = 32px' },
                    { em: 3, px: 48, label: '3em = 48px' }
                  ].map(({ em, px, label }) => (
                    <div key={em} className="text-center">
                      <div 
                        className="bg-blue-500 mx-auto mb-2"
                        style={{ width: `${px}px`, height: `${px}px` }}
                      />
                      <p className="text-xs text-zinc-700 dark:text-zinc-300 font-mono">{label}</p>
                    </div>
                  ))}
                </div>
                <div className="mt-4 p-3 bg-yellow-50 dark:bg-yellow-950/30 border border-yellow-200 dark:border-yellow-800 rounded">
                  <p className="text-sm text-yellow-900 dark:text-yellow-300">
                    ⚠️ <strong>Warning:</strong> EM compounds with nesting! 1.5em inside 1.5em = 2.25em (36px)
                  </p>
                </div>
              </div>
            </div>

            {/* REM Examples */}
            <div>
              <h4 className="font-semibold mb-3 text-zinc-700 dark:text-zinc-300">REM - Relative to Root (HTML) Font Size</h4>
              <div className="bg-green-50 dark:bg-green-950/30 border border-green-200 dark:border-green-800 rounded-lg p-6">
                <p className="text-sm mb-4 text-zinc-600 dark:text-zinc-400">Root font-size: 16px (browser default)</p>
                <div className="grid grid-cols-2 md:grid-cols-6 gap-4">
                  {[
                    { rem: 0.5, px: 8, label: '0.5rem = 8px' },
                    { rem: 0.875, px: 14, label: '0.875rem = 14px' },
                    { rem: 1, px: 16, label: '1rem = 16px' },
                    { rem: 1.5, px: 24, label: '1.5rem = 24px' },
                    { rem: 2, px: 32, label: '2rem = 32px' },
                    { rem: 4, px: 64, label: '4rem = 64px' }
                  ].map(({ rem, px, label }) => (
                    <div key={rem} className="text-center">
                      <div 
                        className="bg-green-500 mx-auto mb-2"
                        style={{ width: `${px}px`, height: `${px}px` }}
                      />
                      <p className="text-xs text-zinc-700 dark:text-zinc-300 font-mono">{label}</p>
                    </div>
                  ))}
                </div>
                <div className="mt-4 p-3 bg-green-100 dark:bg-green-900/30 border border-green-300 dark:border-green-700 rounded">
                  <p className="text-sm text-green-900 dark:text-green-300">
                    ✓ <strong>Best Practice:</strong> REM doesn't compound! Always relative to root. Recommended for typography.
                  </p>
                </div>
              </div>
            </div>

            {/* Percentage Examples */}
            <div>
              <h4 className="font-semibold mb-3 text-zinc-700 dark:text-zinc-300">Percentage (%) - Relative to Parent</h4>
              <div className="bg-purple-50 dark:bg-purple-950/30 border border-purple-200 dark:border-purple-800 rounded-lg p-6">
                <p className="text-sm mb-4 text-zinc-600 dark:text-zinc-400">Parent width: 400px</p>
                <div className="space-y-3">
                  {[
                    { percent: 25, px: 100, label: '25% = 100px' },
                    { percent: 50, px: 200, label: '50% = 200px' },
                    { percent: 75, px: 300, label: '75% = 300px' },
                    { percent: 100, px: 400, label: '100% = 400px' }
                  ].map(({ percent, px, label }) => (
                    <div key={percent}>
                      <p className="text-sm mb-1 text-zinc-700 dark:text-zinc-300 font-mono">{label}</p>
                      <div 
                        className="bg-purple-500 h-12 flex items-center justify-center text-white font-bold"
                        style={{ width: `${percent}%`, maxWidth: '400px' }}
                      >
                        {percent}%
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Viewport Units */}
            <div>
              <h4 className="font-semibold mb-3 text-zinc-700 dark:text-zinc-300">Viewport Units - Relative to Viewport Size</h4>
              <div className="grid md:grid-cols-2 gap-4">
                <div className="bg-pink-50 dark:bg-pink-950/30 border border-pink-200 dark:border-pink-800 rounded-lg p-4">
                  <h5 className="font-semibold text-pink-900 dark:text-pink-300 mb-3">VW (Viewport Width)</h5>
                  <p className="text-sm mb-3 text-zinc-600 dark:text-zinc-400">If viewport is 1000px wide:</p>
                  <div className="space-y-2 text-sm font-mono">
                    <div className="flex justify-between p-2 bg-white dark:bg-pink-900/30 rounded">
                      <span className="text-zinc-700 dark:text-zinc-300">10vw</span>
                      <span className="text-pink-600 dark:text-pink-400">= 100px</span>
                    </div>
                    <div className="flex justify-between p-2 bg-white dark:bg-pink-900/30 rounded">
                      <span className="text-zinc-700 dark:text-zinc-300">25vw</span>
                      <span className="text-pink-600 dark:text-pink-400">= 250px</span>
                    </div>
                    <div className="flex justify-between p-2 bg-white dark:bg-pink-900/30 rounded">
                      <span className="text-zinc-700 dark:text-zinc-300">50vw</span>
                      <span className="text-pink-600 dark:text-pink-400">= 500px</span>
                    </div>
                    <div className="flex justify-between p-2 bg-white dark:bg-pink-900/30 rounded">
                      <span className="text-zinc-700 dark:text-zinc-300">100vw</span>
                      <span className="text-pink-600 dark:text-pink-400">= 1000px</span>
                    </div>
                  </div>
                </div>

                <div className="bg-cyan-50 dark:bg-cyan-950/30 border border-cyan-200 dark:border-cyan-800 rounded-lg p-4">
                  <h5 className="font-semibold text-cyan-900 dark:text-cyan-300 mb-3">VH (Viewport Height)</h5>
                  <p className="text-sm mb-3 text-zinc-600 dark:text-zinc-400">If viewport is 800px tall:</p>
                  <div className="space-y-2 text-sm font-mono">
                    <div className="flex justify-between p-2 bg-white dark:bg-cyan-900/30 rounded">
                      <span className="text-zinc-700 dark:text-zinc-300">10vh</span>
                      <span className="text-cyan-600 dark:text-cyan-400">= 80px</span>
                    </div>
                    <div className="flex justify-between p-2 bg-white dark:bg-cyan-900/30 rounded">
                      <span className="text-zinc-700 dark:text-zinc-300">25vh</span>
                      <span className="text-cyan-600 dark:text-cyan-400">= 200px</span>
                    </div>
                    <div className="flex justify-between p-2 bg-white dark:bg-cyan-900/30 rounded">
                      <span className="text-zinc-700 dark:text-zinc-300">50vh</span>
                      <span className="text-cyan-600 dark:text-cyan-400">= 400px</span>
                    </div>
                    <div className="flex justify-between p-2 bg-white dark:bg-cyan-900/30 rounded">
                      <span className="text-zinc-700 dark:text-zinc-300">100vh</span>
                      <span className="text-cyan-600 dark:text-cyan-400">= 800px</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* CH Unit */}
            <div>
              <h4 className="font-semibold mb-3 text-zinc-700 dark:text-zinc-300">CH - Character Width Unit</h4>
              <div className="bg-orange-50 dark:bg-orange-950/30 border border-orange-200 dark:border-orange-800 rounded-lg p-6">
                <p className="text-sm mb-4 text-zinc-600 dark:text-zinc-400">1ch = width of "0" character (useful for limiting line length)</p>
                <div className="space-y-4">
                  <div>
                    <p className="text-sm font-semibold mb-2 text-zinc-700 dark:text-zinc-300">40ch width (optimal for mobile):</p>
                    <div className="bg-white dark:bg-orange-900/30 p-4 rounded" style={{ maxWidth: '40ch' }}>
                      <p className="text-sm text-zinc-700 dark:text-zinc-300">This text is limited to 40 characters wide, perfect for mobile reading. Each line is comfortable to read.</p>
                    </div>
                  </div>
                  <div>
                    <p className="text-sm font-semibold mb-2 text-zinc-700 dark:text-zinc-300">65ch width (optimal for desktop):</p>
                    <div className="bg-white dark:bg-orange-900/30 p-4 rounded" style={{ maxWidth: '65ch' }}>
                      <p className="text-sm text-zinc-700 dark:text-zinc-300">This text is limited to 65 characters wide, which is considered optimal for desktop reading. Studies show 50-75 characters per line is most readable.</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Unit Comparison Table */}
            <div className="bg-zinc-100 dark:bg-zinc-800 rounded-lg p-6">
              <h4 className="font-semibold mb-4 text-zinc-900 dark:text-zinc-100">Complete Conversion Reference</h4>
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="border-b-2 border-zinc-300 dark:border-zinc-600">
                      <th className="text-left p-2 text-zinc-700 dark:text-zinc-300">Unit</th>
                      <th className="text-left p-2 text-zinc-700 dark:text-zinc-300">Relative To</th>
                      <th className="text-left p-2 text-zinc-700 dark:text-zinc-300">Example</th>
                      <th className="text-left p-2 text-zinc-700 dark:text-zinc-300">In Pixels</th>
                    </tr>
                  </thead>
                  <tbody className="text-zinc-600 dark:text-zinc-400">
                    <tr className="border-b border-zinc-200 dark:border-zinc-700">
                      <td className="p-2 font-mono font-bold">em</td>
                      <td className="p-2">Parent font-size</td>
                      <td className="p-2 font-mono">1.5em</td>
                      <td className="p-2">24px (if parent is 16px)</td>
                    </tr>
                    <tr className="border-b border-zinc-200 dark:border-zinc-700">
                      <td className="p-2 font-mono font-bold">rem</td>
                      <td className="p-2">Root font-size</td>
                      <td className="p-2 font-mono">1.5rem</td>
                      <td className="p-2">24px (if root is 16px)</td>
                    </tr>
                    <tr className="border-b border-zinc-200 dark:border-zinc-700">
                      <td className="p-2 font-mono font-bold">%</td>
                      <td className="p-2">Parent size</td>
                      <td className="p-2 font-mono">50%</td>
                      <td className="p-2">200px (if parent is 400px)</td>
                    </tr>
                    <tr className="border-b border-zinc-200 dark:border-zinc-700">
                      <td className="p-2 font-mono font-bold">vw</td>
                      <td className="p-2">Viewport width</td>
                      <td className="p-2 font-mono">10vw</td>
                      <td className="p-2">100px (if viewport is 1000px)</td>
                    </tr>
                    <tr className="border-b border-zinc-200 dark:border-zinc-700">
                      <td className="p-2 font-mono font-bold">vh</td>
                      <td className="p-2">Viewport height</td>
                      <td className="p-2 font-mono">50vh</td>
                      <td className="p-2">400px (if viewport is 800px)</td>
                    </tr>
                    <tr className="border-b border-zinc-200 dark:border-zinc-700">
                      <td className="p-2 font-mono font-bold">vmin</td>
                      <td className="p-2">Smaller viewport dimension</td>
                      <td className="p-2 font-mono">50vmin</td>
                      <td className="p-2">400px (if min is 800px)</td>
                    </tr>
                    <tr className="border-b border-zinc-200 dark:border-zinc-700">
                      <td className="p-2 font-mono font-bold">vmax</td>
                      <td className="p-2">Larger viewport dimension</td>
                      <td className="p-2 font-mono">50vmax</td>
                      <td className="p-2">500px (if max is 1000px)</td>
                    </tr>
                    <tr>
                      <td className="p-2 font-mono font-bold">ch</td>
                      <td className="p-2">Width of "0" character</td>
                      <td className="p-2 font-mono">60ch</td>
                      <td className="p-2">~600px (if "0" is 10px wide)</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </ExampleBox>
      </section>

      {/* When to Use Each Unit */}
      <section>
        <h2 className="text-2xl font-semibold text-zinc-900 dark:text-zinc-100 mb-4">When to Use Each Unit</h2>

        <div className="grid md:grid-cols-2 gap-6">
          <div className="bg-green-50 dark:bg-green-950/30 border border-green-200 dark:border-green-800 rounded-lg p-6">
            <h3 className="font-semibold text-green-900 dark:text-green-300 mb-4">✅ Best Practices</h3>
            <ul className="space-y-3 text-sm text-zinc-700 dark:text-zinc-300">
              <li className="flex gap-2">
                <span className="font-bold text-green-600 dark:text-green-400">rem:</span>
                <span>Typography (font-size, line-height, margins) - scales with user preferences</span>
              </li>
              <li className="flex gap-2">
                <span className="font-bold text-green-600 dark:text-green-400">%:</span>
                <span>Widths, flexible layouts - responsive to parent container</span>
              </li>
              <li className="flex gap-2">
                <span className="font-bold text-green-600 dark:text-green-400">vw/vh:</span>
                <span>Full-screen sections, hero images, viewport-relative sizing</span>
              </li>
              <li className="flex gap-2">
                <span className="font-bold text-green-600 dark:text-green-400">ch:</span>
                <span>Text line length limits (max-width: 65ch for readability)</span>
              </li>
              <li className="flex gap-2">
                <span className="font-bold text-green-600 dark:text-green-400">px:</span>
                <span>Borders (1px), small fixed sizes, precise control</span>
              </li>
            </ul>
          </div>

          <div className="bg-red-50 dark:bg-red-950/30 border border-red-200 dark:border-red-800 rounded-lg p-6">
            <h3 className="font-semibold text-red-900 dark:text-red-300 mb-4">❌ Avoid</h3>
            <ul className="space-y-3 text-sm text-zinc-700 dark:text-zinc-300">
              <li className="flex gap-2">
                <span className="font-bold text-red-600 dark:text-red-400">px:</span>
                <span>For font sizes - doesn't respect user zoom/accessibility</span>
              </li>
              <li className="flex gap-2">
                <span className="font-bold text-red-600 dark:text-red-400">em:</span>
                <span>For spacing - compounds with nesting, hard to predict</span>
              </li>
              <li className="flex gap-2">
                <span className="font-bold text-red-600 dark:text-red-400">pt/cm/in:</span>
                <span>For screen - designed for print media</span>
              </li>
              <li className="flex gap-2">
                <span className="font-bold text-red-600 dark:text-red-400">100vw:</span>
                <span>If scrollbar exists - causes horizontal scroll</span>
              </li>
              <li className="flex gap-2">
                <span className="font-bold text-red-600 dark:text-red-400">Fixed px:</span>
                <span>For responsive layouts - won't adapt to different screens</span>
              </li>
            </ul>
          </div>
        </div>

        <CodeBlock
          title="Modern Best Practice: REM-based Spacing System"
          code={`/* ========== Recommended Approach ========== */

/* 1. Set root font size (optional, default is 16px) */
html {
  font-size: 16px;
  /* Now 1rem = 16px */
}

/* 2. Use REM for all typography */
h1 { font-size: 2.5rem;    /* 40px */ }
h2 { font-size: 2rem;      /* 32px */ }
h3 { font-size: 1.5rem;    /* 24px */ }
p  { font-size: 1rem;      /* 16px */ }
small { font-size: 0.875rem; /* 14px */ }

/* 3. Use REM for spacing (consistent scale) */
:root {
  --space-xs: 0.25rem;   /* 4px */
  --space-sm: 0.5rem;    /* 8px */
  --space-md: 1rem;      /* 16px */
  --space-lg: 1.5rem;    /* 24px */
  --space-xl: 2rem;      /* 32px */
  --space-2xl: 3rem;     /* 48px */
  --space-3xl: 4rem;     /* 64px */
}

.component {
  padding: var(--space-md);      /* 16px */
  margin-bottom: var(--space-lg); /* 24px */
}

/* 4. Use % for widths */
.container {
  width: 100%;
  max-width: 1200px;  /* px for max-width is OK */
}

.column {
  width: 50%;  /* Half of parent */
}

/* 5. Use vw/vh for viewport-relative */
.hero {
  height: 100vh;  /* Full viewport height */
  width: 100vw;   /* Full viewport width */
}

.hero-title {
  font-size: clamp(2rem, 5vw, 4rem);
  /* Responsive: min 32px, scales with viewport, max 64px */
}

/* 6. Use ch for line length */
.article-content {
  max-width: 65ch;  /* Optimal reading width */
}

/* 7. Use px only for borders and small fixed values */
.card {
  border: 1px solid #e5e7eb;  /* px for borders */
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);  /* px for shadows */
}

/* ========== Result: Fully Responsive, Accessible ========== */
/* ✓ Typography scales with user preferences */
/* ✓ Spacing is consistent */
/* ✓ Layout adapts to viewport */
/* ✓ Text remains readable */
/* ✓ Easy to maintain */`}
        />
      </section>

      <InfoBox type="success" title="CSS Units Best Practices Summary">
        <div className="grid md:grid-cols-2 gap-6">
          <div>
            <h4 className="font-semibold mb-3 text-emerald-900 dark:text-emerald-300">Modern Recommendations</h4>
            <ul className="space-y-2 text-sm">
              <li>✓ <strong>rem</strong> for all typography and spacing</li>
              <li>✓ <strong>%</strong> for flexible widths</li>
              <li>✓ <strong>vw/vh</strong> for viewport-relative sizing</li>
              <li>✓ <strong>ch</strong> for text line length (max-width: 65ch)</li>
              <li>✓ <strong>px</strong> only for borders (1px) and tiny values</li>
              <li>✓ <strong>clamp()</strong> for responsive fluid typography</li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold mb-3 text-emerald-900 dark:text-emerald-300">Quick Conversions (16px root)</h4>
            <ul className="space-y-1 text-sm font-mono">
              <li>0.5rem = 8px</li>
              <li>0.875rem = 14px</li>
              <li>1rem = 16px</li>
              <li>1.25rem = 20px</li>
              <li>1.5rem = 24px</li>
              <li>2rem = 32px</li>
              <li>3rem = 48px</li>
              <li>4rem = 64px</li>
            </ul>
          </div>
        </div>
      </InfoBox>
    </div>
  );
}
