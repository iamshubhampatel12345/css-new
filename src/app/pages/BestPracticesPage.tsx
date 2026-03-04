import { CodeBlock } from '../components/CodeBlock';
import { ExampleBox } from '../components/ExampleBox';
import { InfoBox } from '../components/InfoBox';
import { Check, X, Zap, Shield, Layout, FileCode } from 'lucide-react';

export function BestPracticesPage() {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-4xl font-bold text-zinc-900 dark:text-zinc-100 mb-4">CSS Best Practices</h1>
        <p className="text-lg text-zinc-600 dark:text-zinc-400">
          Professional guidelines for writing clean, maintainable, performant, and scalable CSS that stands the test of time.
        </p>
      </div>

      <InfoBox type="info" title="Best Practices Overview">
        Writing great CSS is about more than making things look good. Professional CSS is organized, maintainable, performant, accessible, and scalable. Follow established conventions like BEM for naming, keep specificity low, use CSS variables for theming, optimize for performance, ensure accessibility, and write mobile-first responsive designs.
      </InfoBox>

      <div className="bg-gradient-to-r from-emerald-50 to-green-50 dark:from-emerald-950/30 dark:to-green-950/30 border border-emerald-200 dark:border-emerald-800 rounded-xl p-6">
        <h3 className="text-xl font-semibold text-emerald-900 dark:text-emerald-300 mb-3">Definition</h3>
        <p className="text-zinc-700 dark:text-zinc-300 leading-relaxed">
          <strong className="text-emerald-700 dark:text-emerald-400">CSS Best Practices</strong> are established guidelines that help developers write professional, maintainable code.
          Key principles include: <strong>organize code logically</strong> (group related rules, use comments),
          <strong>follow naming conventions</strong> (BEM, semantic names), <strong>keep specificity low</strong> (avoid IDs, !important),
          <strong>use CSS variables</strong> (for theming and reusability), <strong>write mobile-first</strong> (responsive design),
          <strong>optimize performance</strong> (minimize reflows, use efficient selectors), <strong>ensure accessibility</strong> (color contrast, focus states),
          <strong>use preprocessors wisely</strong> (don't over-nest), and <strong>maintain consistency</strong> (formatting, patterns).
          These practices lead to code that's easier to read, debug, maintain, and scale.
        </p>
      </div>

      {/* Organization */}
      <section>
        <div className="flex items-center gap-3 mb-4">
          <Layout className="w-6 h-6 text-emerald-600 dark:text-emerald-400" />
          <h2 className="text-2xl font-semibold text-zinc-900 dark:text-zinc-100">1. Code Organization</h2>
        </div>
        <p className="text-zinc-700 dark:text-zinc-300 mb-4">
          Well-organized CSS is easier to maintain, debug, and scale. Use logical structure and clear comments.
        </p>

        <CodeBlock
          title="CSS Organization Structure"
          code={`/* =================================
   TABLE OF CONTENTS
   =================================
   1. CSS Reset / Normalize
   2. CSS Variables
   3. Base Styles
   4. Layout
   5. Components
   6. Utilities
   7. Media Queries
   ================================= */

/* ========== 1. CSS Reset ========== */
* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

/* ========== 2. CSS Variables ========== */
:root {
  /* Colors */
  --color-primary: #3b82f6;
  --color-secondary: #6b7280;
  
  /* Spacing */
  --spacing-xs: 4px;
  --spacing-sm: 8px;
  --spacing-md: 16px;
  --spacing-lg: 24px;
  --spacing-xl: 32px;
  
  /* Typography */
  --font-primary: -apple-system, sans-serif;
  --font-size-sm: 14px;
  --font-size-base: 16px;
  --font-size-lg: 18px;
}

/* ========== 3. Base Styles ========== */
body {
  font-family: var(--font-primary);
  font-size: var(--font-size-base);
  line-height: 1.6;
  color: #1f2937;
}

h1, h2, h3, h4, h5, h6 {
  margin-bottom: var(--spacing-md);
  font-weight: bold;
  line-height: 1.2;
}

a {
  color: var(--color-primary);
  text-decoration: none;
}

/* ========== 4. Layout ========== */
.container {
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 var(--spacing-md);
}

.grid {
  display: grid;
  gap: var(--spacing-md);
}

/* ========== 5. Components ========== */
.button {
  padding: var(--spacing-sm) var(--spacing-md);
  background: var(--color-primary);
  color: white;
  border: none;
  border-radius: 4px;
  cursor: pointer;
}

.card {
  padding: var(--spacing-lg);
  background: white;
  border-radius: 8px;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
}

/* ========== 6. Utilities ========== */
.text-center { text-align: center; }
.mt-4 { margin-top: var(--spacing-md); }
.mb-4 { margin-bottom: var(--spacing-md); }

/* ========== 7. Media Queries ========== */
@media (min-width: 768px) {
  .container {
    padding: 0 var(--spacing-lg);
  }
}`}
        />

        <div className="grid md:grid-cols-2 gap-6 mt-6">
          <div className="bg-red-50 dark:bg-red-950/30 border border-red-200 dark:border-red-800 rounded-lg p-6">
            <div className="flex items-center gap-2 mb-3">
              <X className="w-5 h-5 text-red-600 dark:text-red-400" />
              <h3 className="font-semibold text-red-700 dark:text-red-400">Bad Organization</h3>
            </div>
            <ul className="text-sm space-y-2 text-zinc-700 dark:text-zinc-300">
              <li>• No structure or grouping</li>
              <li>• Random order of rules</li>
              <li>• No comments or sections</li>
              <li>• Mixed concerns (layout with components)</li>
              <li>• Hard to find specific styles</li>
            </ul>
          </div>

          <div className="bg-green-50 dark:bg-green-950/30 border border-green-200 dark:border-green-800 rounded-lg p-6">
            <div className="flex items-center gap-2 mb-3">
              <Check className="w-5 h-5 text-green-600 dark:text-green-400" />
              <h3 className="font-semibold text-green-700 dark:text-green-400">Good Organization</h3>
            </div>
            <ul className="text-sm space-y-2 text-zinc-700 dark:text-zinc-300">
              <li>✓ Logical sections with comments</li>
              <li>✓ Variables at the top</li>
              <li>✓ Base styles before components</li>
              <li>✓ Media queries grouped</li>
              <li>✓ Easy to navigate and maintain</li>
            </ul>
          </div>
        </div>
      </section>

      {/* Naming Conventions */}
      <section>
        <div className="flex items-center gap-3 mb-4">
          <FileCode className="w-6 h-6 text-blue-600 dark:text-blue-400" />
          <h2 className="text-2xl font-semibold text-zinc-900 dark:text-zinc-100">2. Naming Conventions</h2>
        </div>
        <p className="text-zinc-700 dark:text-zinc-300 mb-4">
          Use semantic, descriptive class names. BEM (Block Element Modifier) is the most popular methodology.
        </p>

        <CodeBlock
          title="BEM Naming Convention"
          code={`/* BEM Structure: block__element--modifier */

/* ========== Block (Component) ========== */
.card {
  padding: 20px;
  background: white;
  border-radius: 8px;
}

/* ========== Elements (Parts of Block) ========== */
.card__header {
  margin-bottom: 16px;
  border-bottom: 1px solid #e5e7eb;
}

.card__title {
  font-size: 24px;
  font-weight: bold;
  color: #1f2937;
}

.card__content {
  color: #6b7280;
  line-height: 1.6;
}

.card__footer {
  margin-top: 16px;
  padding-top: 16px;
  border-top: 1px solid #e5e7eb;
}

.card__button {
  padding: 8px 16px;
  background: #3b82f6;
  color: white;
  border-radius: 4px;
}

/* ========== Modifiers (Variations) ========== */
.card--featured {
  border: 2px solid #3b82f6;
  box-shadow: 0 4px 12px rgba(59, 130, 246, 0.2);
}

.card--dark {
  background: #1f2937;
  color: white;
}

.card__button--primary {
  background: #3b82f6;
}

.card__button--secondary {
  background: #6b7280;
}

.card__button--large {
  padding: 12px 24px;
  font-size: 18px;
}

/* ========== Benefits of BEM ========== */
/* ✓ Clear component structure */
/* ✓ Avoids naming conflicts */
/* ✓ Low specificity (single class) */
/* ✓ Self-documenting */
/* ✓ Easy to understand relationships */`}
        />

        <div className="grid md:grid-cols-3 gap-4 mt-6">
          <div className="bg-blue-50 dark:bg-blue-950/30 border border-blue-200 dark:border-blue-800 rounded-lg p-4">
            <h4 className="font-semibold text-blue-900 dark:text-blue-300 mb-3">BEM</h4>
            <code className="text-sm bg-white dark:bg-blue-900 px-2 py-1 rounded block mb-1">.block__element--modifier</code>
            <p className="text-xs text-zinc-600 dark:text-zinc-400 mt-2">Most popular, clear structure</p>
          </div>

          <div className="bg-purple-50 dark:bg-purple-950/30 border border-purple-200 dark:border-purple-800 rounded-lg p-4">
            <h4 className="font-semibold text-purple-900 dark:text-purple-300 mb-3">Semantic</h4>
            <code className="text-sm bg-white dark:bg-purple-900 px-2 py-1 rounded block mb-1">.nav-primary</code>
            <p className="text-xs text-zinc-600 dark:text-zinc-400 mt-2">Describes purpose, not style</p>
          </div>

          <div className="bg-green-50 dark:bg-green-950/30 border border-green-200 dark:border-green-800 rounded-lg p-4">
            <h4 className="font-semibold text-green-900 dark:text-green-300 mb-3">Utility</h4>
            <code className="text-sm bg-white dark:bg-green-900 px-2 py-1 rounded block mb-1">.mt-4 .text-center</code>
            <p className="text-xs text-zinc-600 dark:text-zinc-400 mt-2">Single-purpose classes</p>
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-6 mt-6">
          <div className="bg-red-50 dark:bg-red-950/30 border border-red-200 dark:border-red-800 rounded-lg p-4">
            <h4 className="font-semibold text-red-900 dark:text-red-400 mb-3">❌ Bad Names</h4>
            <ul className="text-sm space-y-2 text-zinc-700 dark:text-zinc-300">
              <li><code className="bg-white dark:bg-red-900 px-2 py-1 rounded">.div1</code> - Not descriptive</li>
              <li><code className="bg-white dark:bg-red-900 px-2 py-1 rounded">.redButton</code> - Describes style</li>
              <li><code className="bg-white dark:bg-red-900 px-2 py-1 rounded">.HEADER</code> - Inconsistent case</li>
              <li><code className="bg-white dark:bg-red-900 px-2 py-1 rounded">.data</code> - Too generic</li>
              <li><code className="bg-white dark:bg-red-900 px-2 py-1 rounded">.left_side</code> - Presentation-based</li>
            </ul>
          </div>

          <div className="bg-green-50 dark:bg-green-950/30 border border-green-200 dark:border-green-800 rounded-lg p-4">
            <h4 className="font-semibold text-green-900 dark:text-green-400 mb-3">✅ Good Names</h4>
            <ul className="text-sm space-y-2 text-zinc-700 dark:text-zinc-300">
              <li><code className="bg-white dark:bg-green-900 px-2 py-1 rounded">.user-profile</code> - Semantic</li>
              <li><code className="bg-white dark:bg-green-900 px-2 py-1 rounded">.btn-primary</code> - Purpose-based</li>
              <li><code className="bg-white dark:bg-green-900 px-2 py-1 rounded">.site-header</code> - Consistent case</li>
              <li><code className="bg-white dark:bg-green-900 px-2 py-1 rounded">.article-meta</code> - Specific</li>
              <li><code className="bg-white dark:bg-green-900 px-2 py-1 rounded">.sidebar</code> - Functional</li>
            </ul>
          </div>
        </div>
      </section>

      {/* Specificity */}
      <section>
        <div className="flex items-center gap-3 mb-4">
          <Shield className="w-6 h-6 text-purple-600 dark:text-purple-400" />
          <h2 className="text-2xl font-semibold text-zinc-900 dark:text-zinc-100">3. Keep Specificity Low</h2>
        </div>
        <p className="text-zinc-700 dark:text-zinc-300 mb-4">
          Low specificity makes CSS easier to maintain and override. Avoid IDs and !important.
        </p>

        <CodeBlock
          title="Specificity Best Practices"
          code={`/* ❌ BAD: High specificity */
#header .navigation ul li a {
  /* Specificity: 0,1,0,4 - Very specific! */
  color: blue;
}

body#home div.content div.sidebar ul#menu li a.active {
  /* Specificity: 0,2,0,6 - Extremely specific! */
  color: red !important;  /* Even worse! */
}

/* ✅ GOOD: Low specificity */
.nav-link {
  /* Specificity: 0,0,1,0 - Easy to override */
  color: blue;
}

.nav-link--active {
  /* Specificity: 0,0,1,0 - Same level */
  color: red;
}

/* ========== Specificity Rules ========== */

/* 1. Avoid IDs for styling */
/* ❌ Bad */
#header { color: blue; }

/* ✅ Good */
.header { color: blue; }

/* 2. Avoid !important */
/* ❌ Bad */
.button { color: red !important; }

/* ✅ Good */
.button { color: red; }
.button--primary { color: blue; }  /* Overrides naturally */

/* 3. Keep nesting shallow */
/* ❌ Bad */
.header .nav .menu .item .link { }

/* ✅ Good */
.nav-link { }

/* 4. Use single classes when possible */
/* ❌ Bad */
div.container.main { }

/* ✅ Good */
.main-container { }

/* 5. Avoid tag + class */
/* ❌ Bad */
div.card { }
a.button { }

/* ✅ Good */
.card { }
.button { }

/* ========== Benefits of Low Specificity ========== */
/* ✓ Easier to override */
/* ✓ More maintainable */
/* ✓ Less debugging */
/* ✓ Better for theming */
/* ✓ Follows CSS cascade naturally */`}
        />

        <div className="bg-yellow-50 dark:bg-yellow-950/30 border border-yellow-200 dark:border-yellow-800 rounded-lg p-6 mt-6">
          <h4 className="font-semibold text-yellow-900 dark:text-yellow-300 mb-3">⚠️ Specificity Hierarchy</h4>
          <div className="space-y-2 text-sm">
            <div className="flex items-center gap-3">
              <span className="bg-red-600 text-white px-3 py-1 rounded font-mono font-bold">!important</span>
              <span className="text-zinc-700 dark:text-zinc-300">Nuclear option - avoid!</span>
            </div>
            <div className="flex items-center gap-3">
              <span className="bg-orange-600 text-white px-3 py-1 rounded font-mono font-bold">Inline styles</span>
              <span className="text-zinc-700 dark:text-zinc-300">1000 - avoid in CSS</span>
            </div>
            <div className="flex items-center gap-3">
              <span className="bg-yellow-600 text-white px-3 py-1 rounded font-mono font-bold">IDs</span>
              <span className="text-zinc-700 dark:text-zinc-300">100 - use for JS only</span>
            </div>
            <div className="flex items-center gap-3">
              <span className="bg-green-600 text-white px-3 py-1 rounded font-mono font-bold">Classes</span>
              <span className="text-zinc-700 dark:text-zinc-300">10 - perfect for styling ✓</span>
            </div>
            <div className="flex items-center gap-3">
              <span className="bg-blue-600 text-white px-3 py-1 rounded font-mono font-bold">Elements</span>
              <span className="text-zinc-700 dark:text-zinc-300">1 - use for base styles</span>
            </div>
          </div>
        </div>
      </section>

      {/* CSS Variables */}
      <section>
        <h2 className="text-2xl font-semibold text-zinc-900 dark:text-zinc-100 mb-4">4. Use CSS Variables</h2>
        <p className="text-zinc-700 dark:text-zinc-300 mb-4">
          CSS custom properties (variables) make theming, maintenance, and consistency easy.
        </p>

        <CodeBlock
          title="CSS Variables Best Practices"
          code={`/* ========== Define Variables at :root ========== */
:root {
  /* Color System */
  --color-primary: #3b82f6;
  --color-primary-dark: #2563eb;
  --color-primary-light: #60a5fa;
  
  --color-secondary: #6b7280;
  --color-success: #10b981;
  --color-warning: #f59e0b;
  --color-danger: #ef4444;
  
  /* Neutral Colors */
  --color-text: #1f2937;
  --color-text-muted: #6b7280;
  --color-background: #ffffff;
  --color-border: #e5e7eb;
  
  /* Spacing Scale */
  --space-xs: 4px;
  --space-sm: 8px;
  --space-md: 16px;
  --space-lg: 24px;
  --space-xl: 32px;
  --space-2xl: 48px;
  --space-3xl: 64px;
  
  /* Typography */
  --font-sans: -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
  --font-serif: 'Georgia', serif;
  --font-mono: 'Monaco', 'Courier New', monospace;
  
  --font-size-xs: 12px;
  --font-size-sm: 14px;
  --font-size-base: 16px;
  --font-size-lg: 18px;
  --font-size-xl: 20px;
  --font-size-2xl: 24px;
  --font-size-3xl: 32px;
  
  /* Sizing */
  --container-sm: 640px;
  --container-md: 768px;
  --container-lg: 1024px;
  --container-xl: 1280px;
  
  /* Borders */
  --border-width: 1px;
  --border-radius-sm: 4px;
  --border-radius-md: 8px;
  --border-radius-lg: 12px;
  --border-radius-full: 9999px;
  
  /* Shadows */
  --shadow-sm: 0 1px 2px rgba(0, 0, 0, 0.05);
  --shadow-md: 0 4px 6px rgba(0, 0, 0, 0.1);
  --shadow-lg: 0 10px 25px rgba(0, 0, 0, 0.15);
  
  /* Transitions */
  --transition-fast: 150ms;
  --transition-base: 300ms;
  --transition-slow: 500ms;
}

/* ========== Dark Mode Theme ========== */
[data-theme="dark"] {
  --color-text: #f9fafb;
  --color-text-muted: #d1d5db;
  --color-background: #1f2937;
  --color-border: #374151;
}

/* ========== Use Variables ========== */
.button {
  padding: var(--space-sm) var(--space-md);
  font-size: var(--font-size-base);
  color: white;
  background: var(--color-primary);
  border-radius: var(--border-radius-md);
  transition: background var(--transition-base);
}

.button:hover {
  background: var(--color-primary-dark);
}

.card {
  padding: var(--space-lg);
  background: var(--color-background);
  border: var(--border-width) solid var(--color-border);
  border-radius: var(--border-radius-lg);
  box-shadow: var(--shadow-md);
}

/* ========== Benefits ========== */
/* ✓ Easy theming (light/dark mode) */
/* ✓ Consistent values across codebase */
/* ✓ Change once, update everywhere */
/* ✓ Better than preprocessor variables (runtime!) */
/* ✓ Can be changed with JavaScript */`}
        />
      </section>

      {/* Performance */}
      <section>
        <div className="flex items-center gap-3 mb-4">
          <Zap className="w-6 h-6 text-yellow-600 dark:text-yellow-400" />
          <h2 className="text-2xl font-semibold text-zinc-900 dark:text-zinc-100">5. Performance Optimization</h2>
        </div>
        <p className="text-zinc-700 dark:text-zinc-300 mb-4">
          Write performant CSS that renders quickly and doesn't cause layout thrashing.
        </p>

        <CodeBlock
          title="Performance Best Practices"
          code={`/* ========== 1. Efficient Selectors ========== */

/* ❌ BAD: Slow universal selector */
* {
  box-sizing: border-box;  /* Affects every element! */
}

/* ✅ GOOD: Target specific elements */
html {
  box-sizing: border-box;
}

*,
*::before,
*::after {
  box-sizing: inherit;
}

/* ❌ BAD: Expensive descendant selectors */
div div div p {
  /* Browser searches deeply */
}

/* ✅ GOOD: Use classes */
.article-text {
  /* Direct match */
}

/* ========== 2. Avoid Layout Thrashing ========== */

/* ❌ BAD: Properties that trigger reflow */
.slow {
  width: calc(100% - 20px);  /* Recalculates on every resize */
  margin-top: 10px;
  margin-bottom: 10px;
  margin-left: 5px;
}

/* ✅ GOOD: Use transform and opacity */
.fast {
  transform: translateX(10px);  /* GPU-accelerated */
  opacity: 0.8;                 /* GPU-accelerated */
}

/* ========== 3. Use will-change Sparingly ========== */

/* ❌ BAD: Overusing will-change */
.every-element {
  will-change: transform, opacity, width, height;
  /* Too many properties, wastes memory */
}

/* ✅ GOOD: Only when needed */
.animated-element:hover {
  will-change: transform;
}

.animated-element {
  transition: transform 0.3s;
}

/* Remove when done */
.animated-element:not(:hover) {
  will-change: auto;
}

/* ========== 4. Minimize Repaints/Reflows ========== */

/* Properties that trigger REFLOW (expensive): */
/* width, height, margin, padding, border, position, */
/* top, left, right, bottom, display, float */

/* Properties that trigger REPAINT only (better): */
/* color, background-color, visibility, box-shadow */

/* Properties that trigger COMPOSITE only (fastest): */
/* transform, opacity */

/* ✅ GOOD: Animate with transform */
.slide-in {
  transform: translateX(0);
  transition: transform 0.3s;
}

.slide-in.hidden {
  transform: translateX(-100%);
}

/* ❌ BAD: Animate with left */
.slide-slow {
  left: 0;
  transition: left 0.3s;  /* Triggers reflow! */
}

/* ========== 5. Optimize Animations ========== */

/* ✅ GOOD: Use transform and opacity */
@keyframes fadeIn {
  from {
    opacity: 0;
    transform: translateY(20px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

/* ❌ BAD: Animate width/height */
@keyframes expand {
  from { width: 100px; }  /* Triggers reflow! */
  to { width: 200px; }
}

/* ========== 6. Reduce CSS File Size ========== */

/* ✓ Remove unused CSS */
/* ✓ Minify CSS in production */
/* ✓ Use shorthand properties */
/* ✓ Combine similar rules */

/* ❌ BAD: Verbose */
.button {
  margin-top: 10px;
  margin-right: 10px;
  margin-bottom: 10px;
  margin-left: 10px;
  padding-top: 5px;
  padding-right: 15px;
  padding-bottom: 5px;
  padding-left: 15px;
}

/* ✅ GOOD: Shorthand */
.button {
  margin: 10px;
  padding: 5px 15px;
}`}
        />

        <div className="grid md:grid-cols-3 gap-4 mt-6">
          <div className="bg-green-50 dark:bg-green-950/30 border border-green-200 dark:border-green-800 rounded-lg p-4">
            <h4 className="font-semibold text-green-900 dark:text-green-300 mb-3">✅ Fast (Composite)</h4>
            <ul className="text-sm space-y-1 text-zinc-700 dark:text-zinc-300">
              <li>• <code className="bg-white dark:bg-green-900 px-2 py-1 rounded">transform</code></li>
              <li>• <code className="bg-white dark:bg-green-900 px-2 py-1 rounded">opacity</code></li>
              <li>• GPU accelerated</li>
              <li>• Use for animations</li>
            </ul>
          </div>

          <div className="bg-yellow-50 dark:bg-yellow-950/30 border border-yellow-200 dark:border-yellow-800 rounded-lg p-4">
            <h4 className="font-semibold text-yellow-900 dark:text-yellow-300 mb-3">⚠️ Slow (Repaint)</h4>
            <ul className="text-sm space-y-1 text-zinc-700 dark:text-zinc-300">
              <li>• <code className="bg-white dark:bg-yellow-900 px-2 py-1 rounded">color</code></li>
              <li>• <code className="bg-white dark:bg-yellow-900 px-2 py-1 rounded">background</code></li>
              <li>• <code className="bg-white dark:bg-yellow-900 px-2 py-1 rounded">box-shadow</code></li>
              <li>• Repaints pixels</li>
            </ul>
          </div>

          <div className="bg-red-50 dark:bg-red-950/30 border border-red-200 dark:border-red-800 rounded-lg p-4">
            <h4 className="font-semibold text-red-900 dark:text-red-300 mb-3">❌ Slowest (Reflow)</h4>
            <ul className="text-sm space-y-1 text-zinc-700 dark:text-zinc-300">
              <li>• <code className="bg-white dark:bg-red-900 px-2 py-1 rounded">width</code> / <code className="bg-white dark:bg-red-900 px-2 py-1 rounded">height</code></li>
              <li>• <code className="bg-white dark:bg-red-900 px-2 py-1 rounded">margin</code> / <code className="bg-white dark:bg-red-900 px-2 py-1 rounded">padding</code></li>
              <li>• <code className="bg-white dark:bg-red-900 px-2 py-1 rounded">top</code> / <code className="bg-white dark:bg-red-900 px-2 py-1 rounded">left</code></li>
              <li>• Recalculates layout</li>
            </ul>
          </div>
        </div>
      </section>

      {/* Responsive Design */}
      <section>
        <h2 className="text-2xl font-semibold text-zinc-900 dark:text-zinc-100 mb-4">6. Mobile-First Responsive Design</h2>
        <p className="text-zinc-700 dark:text-zinc-300 mb-4">
          Start with mobile styles, then add complexity for larger screens with min-width media queries.
        </p>

        <CodeBlock
          title="Mobile-First Approach"
          code={`/* ========== Mobile-First (Recommended) ========== */

/* ✅ GOOD: Start with mobile (base styles) */
.container {
  /* Mobile styles (default) */
  padding: 16px;
  width: 100%;
}

.grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: 16px;
}

.card {
  padding: 16px;
}

/* Tablet (min-width 768px) */
@media (min-width: 768px) {
  .container {
    padding: 24px;
  }
  
  .grid {
    grid-template-columns: repeat(2, 1fr);
    gap: 24px;
  }
  
  .card {
    padding: 24px;
  }
}

/* Desktop (min-width 1024px) */
@media (min-width: 1024px) {
  .container {
    max-width: 1200px;
    margin: 0 auto;
    padding: 32px;
  }
  
  .grid {
    grid-template-columns: repeat(3, 1fr);
    gap: 32px;
  }
  
  .card {
    padding: 32px;
  }
}

/* Large Desktop (min-width 1280px) */
@media (min-width: 1280px) {
  .grid {
    grid-template-columns: repeat(4, 1fr);
  }
}

/* ========== Desktop-First (Not Recommended) ========== */

/* ❌ BAD: Start with desktop, work down */
.container {
  /* Desktop styles (default) */
  max-width: 1200px;
  padding: 32px;
}

/* Then override for smaller screens */
@media (max-width: 1024px) {
  .container {
    padding: 24px;
  }
}

@media (max-width: 768px) {
  .container {
    padding: 16px;
  }
}

/* ========== Common Breakpoints ========== */
/* Mobile: 0px - 767px (base styles) */
/* Tablet: 768px - 1023px */
/* Desktop: 1024px - 1279px */
/* Large Desktop: 1280px+ */

/* ========== Responsive Typography ========== */
:root {
  /* Mobile sizes (default) */
  --font-size-base: 16px;
  --font-size-lg: 18px;
  --font-size-xl: 24px;
}

@media (min-width: 768px) {
  :root {
    --font-size-base: 18px;
    --font-size-lg: 20px;
    --font-size-xl: 28px;
  }
}

@media (min-width: 1024px) {
  :root {
    --font-size-base: 18px;
    --font-size-lg: 24px;
    --font-size-xl: 32px;
  }
}

/* ========== Benefits of Mobile-First ========== */
/* ✓ Progressive enhancement */
/* ✓ Better performance on mobile */
/* ✓ Simpler media queries */
/* ✓ Easier to maintain */
/* ✓ Mobile-first mindset */`}
        />
      </section>

      {/* Accessibility */}
      <section>
        <h2 className="text-2xl font-semibold text-zinc-900 dark:text-zinc-100 mb-4">7. Accessibility (a11y)</h2>
        <p className="text-zinc-700 dark:text-zinc-300 mb-4">
          Ensure your CSS is accessible to all users, including those with disabilities.
        </p>

        <CodeBlock
          title="Accessibility Best Practices"
          code={`/* ========== 1. Color Contrast ========== */

/* ❌ BAD: Low contrast (fails WCAG) */
.text-low-contrast {
  color: #999999;
  background: #ffffff;
  /* Contrast ratio: 2.8:1 - Too low! */
}

/* ✅ GOOD: High contrast (WCAG AAA) */
.text-high-contrast {
  color: #1f2937;
  background: #ffffff;
  /* Contrast ratio: 16.1:1 - Excellent! */
}

/* Minimum WCAG AA: 4.5:1 for normal text */
/* Minimum WCAG AAA: 7:1 for normal text */

/* ========== 2. Focus Styles ========== */

/* ❌ BAD: Removing focus outline */
button:focus {
  outline: none;  /* Never do this without replacement! */
}

/* ✅ GOOD: Clear focus indicator */
button:focus {
  outline: 2px solid #3b82f6;
  outline-offset: 2px;
}

/* Even better: Use :focus-visible */
button:focus-visible {
  outline: 2px solid #3b82f6;
  outline-offset: 2px;
}

button:focus:not(:focus-visible) {
  outline: none;
  /* Remove outline for mouse users */
}

/* ========== 3. Don't Rely on Color Alone ========== */

/* ❌ BAD: Color only */
.error {
  color: red;
  /* Screen reader users can't see color */
}

/* ✅ GOOD: Color + icon/text */
.error {
  color: #ef4444;
}

.error::before {
  content: "⚠ ";
  /* Visual indicator beyond color */
}

/* ========== 4. Text Sizing ========== */

/* ❌ BAD: Fixed pixel sizes */
.text {
  font-size: 14px;
  /* Can't be scaled by user */
}

/* ✅ GOOD: Relative units */
.text {
  font-size: 1rem;  /* or 0.875rem for 14px equivalent */
  /* Respects user font size preferences */
}

/* ========== 5. Hidden Content ========== */

/* ❌ BAD: display: none removes from screen readers */
.hidden-bad {
  display: none;
  /* Not announced to screen readers */
}

/* ✅ GOOD: Visually hidden but accessible */
.sr-only {
  position: absolute;
  width: 1px;
  height: 1px;
  padding: 0;
  margin: -1px;
  overflow: hidden;
  clip: rect(0, 0, 0, 0);
  white-space: nowrap;
  border: 0;
  /* Hidden visually, but read by screen readers */
}

/* ========== 6. Skip Links ========== */
.skip-link {
  position: absolute;
  top: -40px;
  left: 0;
  background: #3b82f6;
  color: white;
  padding: 8px 16px;
  text-decoration: none;
  z-index: 100;
}

.skip-link:focus {
  top: 0;
  /* Appears when focused */
}

/* ========== 7. Reduced Motion ========== */

/* Respect user's motion preferences */
@media (prefers-reduced-motion: reduce) {
  * {
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.01ms !important;
  }
}

/* ========== 8. Touch Targets ========== */

/* ❌ BAD: Too small */
.button-small {
  padding: 4px 8px;
  /* Touch target too small! */
}

/* ✅ GOOD: Minimum 44x44px (WCAG) */
.button-accessible {
  min-width: 44px;
  min-height: 44px;
  padding: 12px 16px;
  /* Easy to tap on mobile */
}

/* ========== 9. Readable Line Length ========== */

/* ❌ BAD: Lines too long */
.content-wide {
  max-width: 100%;
  /* Hard to read! */
}

/* ✅ GOOD: Optimal 50-75 characters */
.content-readable {
  max-width: 65ch;
  /* "ch" unit = width of "0" character */
}

/* ========== 10. Dark Mode Support ========== */

/* Support system dark mode preference */
@media (prefers-color-scheme: dark) {
  :root {
    --color-text: #f9fafb;
    --color-background: #1f2937;
  }
}

body {
  color: var(--color-text);
  background: var(--color-background);
}`}
        />

        <InfoBox type="warning" title="Accessibility Checklist">
          <ul className="space-y-2">
            <li>✓ <strong>Color contrast:</strong> Minimum 4.5:1 for text (WCAG AA)</li>
            <li>✓ <strong>Focus indicators:</strong> Always visible for keyboard users</li>
            <li>✓ <strong>Don't rely on color:</strong> Use icons/text for status</li>
            <li>✓ <strong>Relative font sizes:</strong> Use rem/em, not px</li>
            <li>✓ <strong>Touch targets:</strong> Minimum 44x44px</li>
            <li>✓ <strong>Reduced motion:</strong> Respect prefers-reduced-motion</li>
            <li>✓ <strong>Skip links:</strong> Provide keyboard navigation shortcuts</li>
            <li>✓ <strong>Readable line length:</strong> Max 65-75 characters</li>
          </ul>
        </InfoBox>
      </section>

      {/* Maintainability */}
      <section>
        <h2 className="text-2xl font-semibold text-zinc-900 dark:text-zinc-100 mb-4">8. Write Maintainable CSS</h2>
        <p className="text-zinc-700 dark:text-zinc-300 mb-4">
          Code that's easy to understand, modify, and extend by you and your team.
        </p>

        <CodeBlock
          title="Maintainability Best Practices"
          code={`/* ========== 1. Use Comments ========== */

/* ✅ GOOD: Clear section comments */
/* =================================
   BUTTON COMPONENTS
   ================================= */

/**
 * Primary button component
 * Used for main CTAs throughout the site
 * @see design-system.md for variants
 */
.btn-primary {
  padding: 12px 24px;
  background: var(--color-primary);
  color: white;
}

/* ========== 2. Group Related Styles ========== */

/* ✅ GOOD: Logical grouping */
/* Layout */
.container { }
.row { }
.col { }

/* Typography */
.heading { }
.text { }
.caption { }

/* Components */
.button { }
.card { }
.modal { }

/* ========== 3. DRY (Don't Repeat Yourself) ========== */

/* ❌ BAD: Repetition */
.button-primary {
  padding: 12px 24px;
  border-radius: 4px;
  font-weight: 600;
}

.button-secondary {
  padding: 12px 24px;
  border-radius: 4px;
  font-weight: 600;
}

/* ✅ GOOD: Shared base styles */
.button {
  padding: 12px 24px;
  border-radius: 4px;
  font-weight: 600;
}

.button--primary {
  background: var(--color-primary);
}

.button--secondary {
  background: var(--color-secondary);
}

/* ========== 4. Avoid Magic Numbers ========== */

/* ❌ BAD: Unexplained values */
.header {
  padding-top: 23px;
  margin-left: 17px;
  /* Why these specific numbers? */
}

/* ✅ GOOD: Use variables with meaning */
:root {
  --header-padding: 24px;  /* Based on 8px grid */
  --content-offset: 16px;  /* Standard spacing */
}

.header {
  padding-top: var(--header-padding);
  margin-left: var(--content-offset);
}

/* ========== 5. Consistent Formatting ========== */

/* ✅ GOOD: Consistent style */
.selector {
  property: value;
  another-property: value;
}

.another-selector,
.grouped-selector {
  property: value;
}

/* ========== 6. Order Properties Logically ========== */

/* ✅ GOOD: Grouped by type */
.element {
  /* Positioning */
  position: relative;
  top: 0;
  left: 0;
  z-index: 10;
  
  /* Display & Box Model */
  display: flex;
  width: 100%;
  height: auto;
  margin: 0;
  padding: 16px;
  
  /* Typography */
  font-family: sans-serif;
  font-size: 16px;
  line-height: 1.5;
  color: #333;
  
  /* Visual */
  background: white;
  border: 1px solid #ddd;
  border-radius: 4px;
  box-shadow: 0 2px 4px rgba(0,0,0,0.1);
  
  /* Animation */
  transition: all 0.3s ease;
}

/* ========== 7. Avoid Over-Nesting (SCSS/SASS) ========== */

/* ❌ BAD: Too much nesting */
.header {
  .nav {
    .menu {
      .item {
        .link {
          /* 5 levels deep! */
        }
      }
    }
  }
}

/* ✅ GOOD: Flat structure */
.header { }
.header-nav { }
.header-menu { }
.header-menu-item { }
.header-menu-link { }

/* ========== 8. Separate Concerns ========== */

/* ✅ GOOD: Separate structure, layout, and skin */
/* Structure */
.media {
  display: flex;
}

.media__image {
  flex-shrink: 0;
  margin-right: 16px;
}

.media__content {
  flex: 1;
}

/* Skin/Theme */
.media--card {
  padding: 20px;
  background: white;
  border-radius: 8px;
}`}
        />
      </section>

      {/* Summary */}
      <section>
        <h2 className="text-2xl font-semibold text-zinc-900 dark:text-zinc-100 mb-4">Summary: Golden Rules</h2>
        
        <div className="grid md:grid-cols-2 gap-6">
          <div className="bg-gradient-to-br from-green-50 to-emerald-50 dark:from-green-950/30 dark:to-emerald-950/30 border border-green-200 dark:border-green-800 rounded-lg p-6">
            <h3 className="font-semibold text-green-900 dark:text-green-300 mb-4 text-lg">✅ DO</h3>
            <ul className="space-y-2 text-sm text-zinc-700 dark:text-zinc-300">
              <li>✓ Organize code into logical sections</li>
              <li>✓ Use semantic, descriptive class names (BEM)</li>
              <li>✓ Keep specificity low (classes &gt; IDs)</li>
              <li>✓ Use CSS variables for theming</li>
              <li>✓ Write mobile-first responsive CSS</li>
              <li>✓ Optimize for performance (transform, opacity)</li>
              <li>✓ Ensure accessibility (contrast, focus, a11y)</li>
              <li>✓ Comment complex code</li>
              <li>✓ Follow DRY principle</li>
              <li>✓ Use consistent formatting</li>
              <li>✓ Test on multiple devices</li>
              <li>✓ Validate your CSS</li>
            </ul>
          </div>

          <div className="bg-gradient-to-br from-red-50 to-orange-50 dark:from-red-950/30 dark:to-orange-950/30 border border-red-200 dark:border-red-800 rounded-lg p-6">
            <h3 className="font-semibold text-red-900 dark:text-red-300 mb-4 text-lg">❌ DON'T</h3>
            <ul className="space-y-2 text-sm text-zinc-700 dark:text-zinc-300">
              <li>✗ Use IDs for styling</li>
              <li>✗ Use !important (except rare cases)</li>
              <li>✗ Write inline styles</li>
              <li>✗ Use overly specific selectors</li>
              <li>✗ Rely on color alone for meaning</li>
              <li>✗ Remove focus outlines without replacement</li>
              <li>✗ Use fixed pixel font sizes</li>
              <li>✗ Animate width/height (use transform)</li>
              <li>✗ Write desktop-first CSS</li>
              <li>✗ Over-nest selectors (especially in SCSS)</li>
              <li>✗ Use magic numbers without explanation</li>
              <li>✗ Forget to test accessibility</li>
            </ul>
          </div>
        </div>
      </section>

      <InfoBox type="success" title="CSS Best Practices Checklist">
        <div className="grid md:grid-cols-2 gap-6">
          <div>
            <h4 className="font-semibold mb-3 text-emerald-900 dark:text-emerald-300">Code Quality</h4>
            <ul className="space-y-2 text-sm">
              <li>☐ Organized with clear sections</li>
              <li>☐ Semantic BEM naming</li>
              <li>☐ Low specificity (avoid IDs)</li>
              <li>☐ CSS variables for theming</li>
              <li>☐ Consistent formatting</li>
              <li>☐ Well-commented</li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold mb-3 text-emerald-900 dark:text-emerald-300">Performance & UX</h4>
            <ul className="space-y-2 text-sm">
              <li>☐ Mobile-first responsive</li>
              <li>☐ Optimized animations (transform/opacity)</li>
              <li>☐ Accessible (WCAG AA)</li>
              <li>☐ Good color contrast</li>
              <li>☐ Clear focus indicators</li>
              <li>☐ Supports reduced motion</li>
            </ul>
          </div>
        </div>
      </InfoBox>
    </div>
  );
}
