import { CodeBlock } from '../components/CodeBlock';
import { ExampleBox } from '../components/ExampleBox';
import { InfoBox } from '../components/InfoBox';

export function FunctionsPage() {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-4xl font-bold text-zinc-900 dark:text-zinc-100 mb-4">CSS Functions</h1>
        <p className="text-lg text-zinc-600 dark:text-zinc-400">
          Use built-in CSS functions to perform calculations, manipulate values, and create dynamic, responsive designs.
        </p>
      </div>

      <InfoBox type="info" title="CSS Functions Overview">
        CSS functions are built-in utilities that process values and return results. Popular functions include calc() for calculations, min/max/clamp() for responsive sizing, var() for variables, and color functions like rgb() and hsl(). Functions make CSS more powerful and maintainable by enabling dynamic values.
      </InfoBox>

      <div className="bg-gradient-to-r from-orange-50 to-red-50 dark:from-orange-950/30 dark:to-red-950/30 border border-orange-200 dark:border-orange-800 rounded-xl p-6">
        <h3 className="text-xl font-semibold text-orange-900 dark:text-orange-300 mb-3">Definition</h3>
        <p className="text-zinc-700 dark:text-zinc-300 leading-relaxed">
          <strong className="text-orange-700 dark:text-orange-400">CSS Functions</strong> are built-in utilities that process input values and return computed results.
          Key math functions include: <strong>calc()</strong> (perform calculations mixing units),
          <strong>min()</strong> (return smallest value), <strong>max()</strong> (return largest value),
          and <strong>clamp()</strong> (constrain between min/max). Other categories include color functions (rgb, hsl),
          transform functions (rotate, scale), filter functions (blur, brightness), and value functions (var, attr).
          Functions enable responsive designs, dynamic calculations, and maintainable CSS.
        </p>
      </div>

      <section>
        <h2 className="text-2xl font-semibold text-zinc-900 dark:text-zinc-100 mb-4">calc() Function</h2>
        <p className="text-zinc-700 dark:text-zinc-300 mb-4">
          Perform mathematical calculations with mixed units. Perfect for responsive layouts and dynamic sizing.
        </p>

        <CodeBlock
          title="calc() Syntax and Examples"
          code={`/* Basic arithmetic operations */
.element {
  width: calc(100% - 80px);        /* Subtraction */
  height: calc(100vh - 60px);      /* Viewport units */
  padding: calc(1rem + 10px);      /* Addition */
  margin: calc(20px * 2);          /* Multiplication */
  font-size: calc(16px / 2);       /* Division */
}

/* Mixing different units */
.container {
  width: calc(100vw - 2rem - 40px);
  padding: calc(2em + 20px);
  height: calc(100% - 5rem);
}

/* With CSS variables */
.box {
  --base-size: 100px;
  --multiplier: 1.5;
  width: calc(var(--base-size) * var(--multiplier));
}

/* Common patterns */

/* Full width minus fixed sidebars */
.main-content {
  width: calc(100% - 300px);  /* Sidebar width */
}

/* Equal columns with gaps */
.column {
  width: calc(33.333% - 20px);  /* 3 columns with gap */
}

/* Responsive with variable spacing */
.responsive {
  width: calc(100% - var(--spacing) * 2);
  padding: calc(var(--base-padding) + 1rem);
}

/* Negative values */
.negative {
  margin-left: calc(-100px);
  transform: translateX(calc(-50% - 20px));
}

/* Nested calc() */
.nested {
  width: calc(100% - calc(2rem + 40px));
}

/* Operator spacing (required!) */
/* ✅ Correct */ calc(100% - 20px)
/* ❌ Wrong   */ calc(100%-20px)
/* Spaces required around + and - */`}
        />

        <ExampleBox title="calc() Demonstrations">
          <div className="space-y-6">
            <div>
              <p className="text-sm font-semibold mb-3 text-zinc-700 dark:text-zinc-300">100% minus fixed pixels</p>
              <div className="bg-blue-500 text-white p-4 rounded-lg text-center font-bold" style={{ width: 'calc(100% - 100px)' }}>
                width: calc(100% - 100px)
              </div>
            </div>

            <div>
              <p className="text-sm font-semibold mb-3 text-zinc-700 dark:text-zinc-300">Equal columns with gaps</p>
              <div className="flex gap-4">
                <div className="bg-green-500 text-white p-4 rounded-lg text-center font-bold" style={{ width: 'calc(50% - 8px)' }}>
                  50% - 8px
                </div>
                <div className="bg-purple-500 text-white p-4 rounded-lg text-center font-bold" style={{ width: 'calc(50% - 8px)' }}>
                  50% - 8px
                </div>
              </div>
            </div>

            <div>
              <p className="text-sm font-semibold mb-3 text-zinc-700 dark:text-zinc-300">Three columns</p>
              <div className="flex gap-4">
                {[1, 2, 3].map(n => (
                  <div key={n} className="bg-orange-500 text-white p-4 rounded-lg text-center font-bold" style={{ width: 'calc(33.333% - 11px)' }}>
                    33.3%
                  </div>
                ))}
              </div>
            </div>

            <div>
              <p className="text-sm font-semibold mb-3 text-zinc-700 dark:text-zinc-300">With CSS variables</p>
              <div style={{ '--box-size': '150px' } as React.CSSProperties}>
                <div className="bg-pink-500 text-white p-4 rounded-lg text-center font-bold inline-block" style={{ width: 'calc(var(--box-size) + 50px)', height: 'calc(var(--box-size) / 2)' }}>
                  calc(var(--box-size) + 50px)
                </div>
              </div>
            </div>
          </div>
        </ExampleBox>
      </section>

      <section>
        <h2 className="text-2xl font-semibold text-zinc-900 dark:text-zinc-100 mb-4">min() Function</h2>
        <p className="text-zinc-700 dark:text-zinc-300 mb-4">
          Returns the smallest value from a list of comma-separated values. Perfect for setting maximum sizes.
        </p>

        <CodeBlock
          title="min() Syntax and Usage"
          code={`/* Basic syntax */
.element {
  width: min(500px, 100%);
  /* Uses 500px OR 100%, whichever is smaller */
}

/* Responsive container without media queries */
.container {
  width: min(1200px, 100%);
  /* Max width 1200px, but shrinks to 100% on smaller screens */
  padding: min(5%, 40px);
  /* Max 40px padding, but scales down with viewport */
}

/* Multiple values */
.box {
  width: min(300px, 50%, 90vw);
  /* Picks the smallest of the three */
}

/* With calc() */
.responsive {
  width: min(800px, calc(100% - 40px));
  font-size: min(5vw, 32px);
}

/* Practical examples */

/* Responsive max width */
.content {
  max-width: min(65ch, 90%);
  /* Readable line length, max 65 characters or 90% */
}

/* Responsive padding */
.section {
  padding: min(10vw, 80px);
  /* Scales with viewport but never exceeds 80px */
}

/* Image sizing */
img {
  width: min(600px, 100%);
  /* Never larger than 600px, responsive below that */
}

/* Font sizing */
h1 {
  font-size: min(10vw, 72px);
  /* Fluid but capped at 72px */
}`}
        />

        <ExampleBox title="min() Examples">
          <div className="space-y-6">
            <div>
              <p className="text-sm font-semibold mb-3 text-zinc-700 dark:text-zinc-300">min(500px, 100%) - Responsive max width</p>
              <div className="bg-blue-500 text-white p-6 rounded-lg text-center font-bold" style={{ width: 'min(500px, 100%)' }}>
                Never wider than 500px
              </div>
              <p className="text-xs text-zinc-600 dark:text-zinc-400 mt-2">
                Resize window: stays at 100% until it would exceed 500px
              </p>
            </div>

            <div>
              <p className="text-sm font-semibold mb-3 text-zinc-700 dark:text-zinc-300">min(5vw, 32px) - Fluid font with max size</p>
              <div className="bg-green-500 text-white p-6 rounded-lg text-center font-bold" style={{ fontSize: 'min(5vw, 32px)' }}>
                Responsive Text Size
              </div>
              <p className="text-xs text-zinc-600 dark:text-zinc-400 mt-2">
                Font scales with viewport but never exceeds 32px
              </p>
            </div>
          </div>
        </ExampleBox>
      </section>

      <section>
        <h2 className="text-2xl font-semibold text-zinc-900 dark:text-zinc-100 mb-4">max() Function</h2>
        <p className="text-zinc-700 dark:text-zinc-300 mb-4">
          Returns the largest value from a list of comma-separated values. Perfect for setting minimum sizes.
        </p>

        <CodeBlock
          title="max() Syntax and Usage"
          code={`/* Basic syntax */
.element {
  width: max(300px, 50%);
  /* Uses 300px OR 50%, whichever is larger */
}

/* Responsive minimum sizes */
.button {
  min-width: max(120px, 20%);
  /* At least 120px, but can grow with viewport */
  padding: max(12px, 1vw);
  /* Padding scales but never below 12px */
}

/* Multiple values */
.box {
  height: max(200px, 30vh, 50%);
  /* Picks the largest of the three */
}

/* With calc() */
.container {
  width: max(400px, calc(50% - 40px));
  font-size: max(14px, 1.5vw);
}

/* Practical examples */

/* Minimum touch target size (accessibility) */
.touch-target {
  min-width: max(44px, 3rem);
  min-height: max(44px, 3rem);
  /* Ensures minimum 44px for touch */
}

/* Readable text */
.text {
  font-size: max(16px, 1rem);
  /* Never smaller than 16px (accessibility) */
}

/* Responsive columns */
.grid {
  grid-template-columns: repeat(auto-fit, minmax(max(200px, 20%), 1fr));
  /* Columns at least 200px or 20% of container */
}

/* Spacing */
.section {
  padding: max(20px, 5vw);
  /* Scales up but never below 20px */
}`}
        />

        <ExampleBox title="max() Examples">
          <div className="space-y-6">
            <div>
              <p className="text-sm font-semibold mb-3 text-zinc-700 dark:text-zinc-300">max(300px, 50%) - Responsive min width</p>
              <div className="bg-purple-500 text-white p-6 rounded-lg text-center font-bold" style={{ width: 'max(300px, 50%)' }}>
                Never narrower than 300px
              </div>
              <p className="text-xs text-zinc-600 dark:text-zinc-400 mt-2">
                Resize window: stays at 50% but never goes below 300px
              </p>
            </div>

            <div>
              <p className="text-sm font-semibold mb-3 text-zinc-700 dark:text-zinc-300">max(16px, 1vw) - Minimum font size</p>
              <div className="bg-orange-500 text-white p-6 rounded-lg text-center font-bold" style={{ fontSize: 'max(16px, 1vw)' }}>
                Always Readable (min 16px)
              </div>
              <p className="text-xs text-zinc-600 dark:text-zinc-400 mt-2">
                Font scales with viewport but never below 16px
              </p>
            </div>
          </div>
        </ExampleBox>
      </section>

      <section>
        <h2 className="text-2xl font-semibold text-zinc-900 dark:text-zinc-100 mb-4">clamp() Function</h2>
        <p className="text-zinc-700 dark:text-zinc-300 mb-4">
          Constrains a value between a minimum and maximum. The most powerful responsive sizing function.
        </p>

        <CodeBlock
          title="clamp() Syntax and Usage"
          code={`/* Syntax: clamp(MIN, PREFERRED, MAX) */
.element {
  font-size: clamp(16px, 5vw, 32px);
  /* Min: 16px, Preferred: 5vw, Max: 32px */
}

/* How it works */
.explanation {
  width: clamp(300px, 50%, 800px);
  /* 
    If 50% < 300px: use 300px (minimum)
    If 300px < 50% < 800px: use 50% (preferred, fluid)
    If 50% > 800px: use 800px (maximum)
  */
}

/* Fluid typography (most common use) */
h1 {
  font-size: clamp(24px, 5vw, 72px);
  /* Scales from 24px to 72px based on viewport */
}

body {
  font-size: clamp(16px, 1vw + 0.5rem, 20px);
  /* Fluid body text that stays readable */
}

/* Responsive spacing */
.section {
  padding: clamp(20px, 5vw, 80px);
  margin-bottom: clamp(40px, 8vh, 120px);
}

/* Container widths */
.container {
  width: clamp(320px, 90%, 1200px);
  /* Responsive container with min/max */
}

/* With calc() */
.advanced {
  font-size: clamp(
    1rem,
    calc(1rem + 2vw),
    3rem
  );
}

/* Perfect line-height scaling */
p {
  font-size: clamp(16px, 1.125vw, 20px);
  line-height: clamp(1.5, 1.4 + 0.3vw, 1.8);
}

/* Practical formula for fluid typography */
/* clamp(MIN, MIN + (MAX - MIN) * viewport-factor, MAX) */
.fluid-heading {
  font-size: clamp(
    2rem,                          /* 32px minimum */
    2rem + 2 * ((100vw - 20rem) / 60),  /* Fluid middle */
    4rem                           /* 64px maximum */
  );
}`}
        />

        <ExampleBox title="clamp() Demonstrations">
          <div className="space-y-8">
            <div>
              <p className="text-sm font-semibold mb-3 text-zinc-700 dark:text-zinc-300">clamp(24px, 5vw, 72px) - Fluid heading</p>
              <div className="bg-gradient-to-r from-blue-500 to-purple-500 text-white p-8 rounded-lg text-center font-bold" style={{ fontSize: 'clamp(24px, 5vw, 72px)' }}>
                Fluid Typography
              </div>
              <p className="text-xs text-zinc-600 dark:text-zinc-400 mt-2">
                Resize window: text scales smoothly between 24px and 72px
              </p>
            </div>

            <div>
              <p className="text-sm font-semibold mb-3 text-zinc-700 dark:text-zinc-300">clamp(16px, 2vw, 24px) - Body text</p>
              <div className="bg-green-500 text-white p-6 rounded-lg" style={{ fontSize: 'clamp(16px, 2vw, 24px)' }}>
                This body text stays readable at all viewport sizes. It scales smoothly from 16px minimum to 24px maximum 
                based on viewport width, providing optimal reading experience across devices.
              </div>
            </div>

            <div>
              <p className="text-sm font-semibold mb-3 text-zinc-700 dark:text-zinc-300">clamp(20px, 5vw, 80px) - Padding</p>
              <div className="bg-orange-500 text-white rounded-lg" style={{ padding: 'clamp(20px, 5vw, 80px)' }}>
                <div className="bg-orange-600 p-4 rounded-lg text-center font-bold">
                  Responsive Padding
                </div>
              </div>
              <p className="text-xs text-zinc-600 dark:text-zinc-400 mt-2">
                Padding scales from 20px to 80px based on viewport
              </p>
            </div>

            <div>
              <p className="text-sm font-semibold mb-3 text-zinc-700 dark:text-zinc-300">clamp(300px, 50%, 800px) - Width</p>
              <div className="bg-pink-500 text-white p-6 rounded-lg text-center font-bold mx-auto" style={{ width: 'clamp(300px, 50%, 800px)' }}>
                Fluid Container Width
              </div>
              <p className="text-xs text-zinc-600 dark:text-zinc-400 mt-2">
                Container is 50% width but constrained between 300px-800px
              </p>
            </div>
          </div>
        </ExampleBox>
      </section>

      <section>
        <h2 className="text-2xl font-semibold text-zinc-900 dark:text-zinc-100 mb-4">Comparing min, max, and clamp</h2>

        <div className="grid md:grid-cols-3 gap-6">
          <div className="bg-blue-50 dark:bg-blue-950/30 border border-blue-200 dark:border-blue-800 rounded-lg p-6">
            <h4 className="font-semibold text-blue-900 dark:text-blue-300 mb-3">min()</h4>
            <p className="text-sm text-zinc-700 dark:text-zinc-300 mb-3">
              Sets <strong>maximum</strong> size
            </p>
            <code className="text-xs bg-blue-100 dark:bg-blue-900 px-2 py-1 rounded block mb-2">
              width: min(500px, 100%)
            </code>
            <p className="text-xs text-zinc-600 dark:text-zinc-400">
              "Never wider than 500px"
            </p>
          </div>

          <div className="bg-green-50 dark:bg-green-950/30 border border-green-200 dark:border-green-800 rounded-lg p-6">
            <h4 className="font-semibold text-green-900 dark:text-green-300 mb-3">max()</h4>
            <p className="text-sm text-zinc-700 dark:text-zinc-300 mb-3">
              Sets <strong>minimum</strong> size
            </p>
            <code className="text-xs bg-green-100 dark:bg-green-900 px-2 py-1 rounded block mb-2">
              width: max(300px, 50%)
            </code>
            <p className="text-xs text-zinc-600 dark:text-zinc-400">
              "Never narrower than 300px"
            </p>
          </div>

          <div className="bg-purple-50 dark:bg-purple-950/30 border border-purple-200 dark:border-purple-800 rounded-lg p-6">
            <h4 className="font-semibold text-purple-900 dark:text-purple-300 mb-3">clamp()</h4>
            <p className="text-sm text-zinc-700 dark:text-zinc-300 mb-3">
              Sets <strong>min & max</strong>
            </p>
            <code className="text-xs bg-purple-100 dark:bg-purple-900 px-2 py-1 rounded block mb-2">
              width: clamp(300px, 50%, 800px)
            </code>
            <p className="text-xs text-zinc-600 dark:text-zinc-400">
              "Between 300px-800px"
            </p>
          </div>
        </div>

        <div className="mt-6 bg-zinc-100 dark:bg-zinc-800 p-6 rounded-lg">
          <h4 className="font-semibold mb-3 text-zinc-700 dark:text-zinc-300">When to Use Each:</h4>
          <ul className="space-y-2 text-sm text-zinc-700 dark:text-zinc-300">
            <li>• <strong>min()</strong> - When you want a maximum size (responsive max-width)</li>
            <li>• <strong>max()</strong> - When you want a minimum size (accessible font sizes)</li>
            <li>• <strong>clamp()</strong> - When you want both min and max (fluid typography, spacing)</li>
          </ul>
        </div>
      </section>

      <section>
        <h2 className="text-2xl font-semibold text-zinc-900 dark:text-zinc-100 mb-4">Other Useful Functions</h2>

        <CodeBlock
          title="Additional CSS Functions"
          code={`/* var() - CSS Variables */
.element {
  color: var(--primary-color, blue);
  /* Use variable, fallback to blue */
}

/* attr() - Use HTML attribute values */
.tooltip::after {
  content: attr(data-tooltip);
  /* Use data-tooltip attribute value */
}

/* url() - Link to resources */
.background {
  background-image: url('image.jpg');
}

/* rgb() / rgba() - Colors */
.color {
  color: rgb(59, 130, 246);
  background: rgba(59, 130, 246, 0.5);
}

/* hsl() / hsla() - Colors (Hue, Saturation, Lightness) */
.hsl-color {
  color: hsl(217, 91%, 60%);
  background: hsla(217, 91%, 60%, 0.5);
}

/* Color functions (modern) */
.modern-color {
  color: color-mix(in srgb, blue 50%, red);
  /* Mix two colors */
}

/* abs() - Absolute value */
.absolute {
  width: abs(-100px);  /* 100px */
}

/* round() - Rounding */
.rounded {
  width: round(100.7px);  /* 101px */
}

/* sin/cos/tan - Trigonometry */
.trig {
  transform: rotate(calc(sin(45) * 1deg));
}

/* Transform functions */
.transform {
  transform: 
    translateX(50px)
    rotate(45deg)
    scale(1.5)
    skew(10deg);
}

/* Filter functions */
.filtered {
  filter: 
    blur(5px)
    brightness(1.2)
    contrast(1.5)
    grayscale(50%);
}`}
        />
      </section>

      <section>
        <h2 className="text-2xl font-semibold text-zinc-900 dark:text-zinc-100 mb-4">Practical Function Combinations</h2>

        <ExampleBox title="Real-World Function Usage">
          <div className="space-y-8">
            {/* Fluid Container */}
            <div>
              <h4 className="font-semibold mb-4 text-zinc-700 dark:text-zinc-300">Fluid Container System</h4>
              <div 
                className="bg-gradient-to-r from-blue-500 to-purple-500 text-white p-6 rounded-lg mx-auto"
                style={{ 
                  width: 'clamp(320px, 90%, 1200px)',
                  padding: 'clamp(20px, 5vw, 60px)'
                }}
              >
                <div className="text-center font-bold" style={{ fontSize: 'clamp(20px, 3vw, 36px)' }}>
                  Fully Responsive Container
                </div>
                <p className="mt-2 text-center opacity-90" style={{ fontSize: 'clamp(14px, 1.5vw, 18px)' }}>
                  Width, padding, and text all scale smoothly
                </p>
              </div>
            </div>

            {/* Responsive Grid */}
            <div>
              <h4 className="font-semibold mb-4 text-zinc-700 dark:text-zinc-300">Responsive Card Grid</h4>
              <div className="grid gap-4" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(min(250px, 100%), 1fr))' }}>
                {[1, 2, 3].map(n => (
                  <div 
                    key={n}
                    className="bg-white dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 rounded-lg overflow-hidden"
                  >
                    <div className="h-32 bg-gradient-to-br from-green-400 to-blue-500"></div>
                    <div style={{ padding: 'clamp(12px, 3vw, 24px)' }}>
                      <h5 className="font-bold mb-2 dark:text-zinc-100" style={{ fontSize: 'clamp(16px, 2vw, 20px)' }}>
                        Card {n}
                      </h5>
                      <p className="text-zinc-600 dark:text-zinc-400" style={{ fontSize: 'clamp(14px, 1.5vw, 16px)' }}>
                        Fully fluid card design
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </ExampleBox>
      </section>

      <InfoBox type="success" title="CSS Functions Best Practices">
        <ul className="space-y-2">
          <li>✓ <strong>Use clamp() for fluid typography</strong> - Best for responsive text sizing</li>
          <li>✓ <strong>Use calc() with variables</strong> - Dynamic calculations with maintainable values</li>
          <li>✓ <strong>Add spaces around + and -</strong> - Required in calc() for proper parsing</li>
          <li>✓ <strong>Use min() for max-width</strong> - Replaces max-width in many cases</li>
          <li>✓ <strong>Use max() for min-width</strong> - Ensures minimum sizes (accessibility)</li>
          <li>✓ <strong>Combine functions</strong> - clamp(min(), calc(), max()) for complex logic</li>
          <li>✓ <strong>Test in real browsers</strong> - Some functions have different support levels</li>
          <li>✓ <strong>Provide fallbacks</strong> - For older browsers that don't support functions</li>
          <li>✓ <strong>Use functions for maintainability</strong> - Easier to update than magic numbers</li>
          <li>✓ <strong>Document complex calculations</strong> - Add comments explaining the math</li>
        </ul>
      </InfoBox>
    </div>
  );
}
