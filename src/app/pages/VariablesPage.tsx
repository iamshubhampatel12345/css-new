import { CodeBlock } from '../components/CodeBlock';
import { ExampleBox } from '../components/ExampleBox';
import { InfoBox } from '../components/InfoBox';

export function VariablesPage() {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-4xl font-bold text-zinc-900 dark:text-zinc-100 mb-4">CSS Variables (Custom Properties)</h1>
        <p className="text-lg text-zinc-600 dark:text-zinc-400">
          Use CSS custom properties (variables) to store and reuse values throughout your stylesheet for maintainable, themeable designs.
        </p>
      </div>

      <InfoBox type="info" title="CSS Variables Overview">
        CSS custom properties (variables) let you store values that can be reused throughout your stylesheet. Define variables with double-dash prefix (--variable-name), use with var() function. Variables cascade and inherit, enabling dynamic theming, responsive designs, and JavaScript manipulation. More powerful than preprocessor variables because they're live in the browser.
      </InfoBox>

      <div className="bg-gradient-to-r from-emerald-50 to-teal-50 dark:from-emerald-950/30 dark:to-teal-950/30 border border-emerald-200 dark:border-emerald-800 rounded-xl p-6">
        <h3 className="text-xl font-semibold text-emerald-900 dark:text-emerald-300 mb-3">Definition</h3>
        <p className="text-zinc-700 dark:text-zinc-300 leading-relaxed">
          <strong className="text-emerald-700 dark:text-emerald-400">CSS Custom Properties (Variables)</strong> are named values that can be reused throughout CSS.
          Declared with <code>--property-name: value</code> syntax and accessed with <code>var(--property-name)</code> function.
          Unlike preprocessor variables (Sass, Less), CSS variables are <strong>live</strong> - they update in real-time, cascade through the DOM,
          can be changed with JavaScript, and support inheritance. Commonly defined in <code>:root</code> for global scope.
          Perfect for theming, design systems, responsive values, and dynamic styling.
        </p>
      </div>

      <section>
        <h2 className="text-2xl font-semibold text-zinc-900 dark:text-zinc-100 mb-4">Declaring CSS Variables</h2>
        <p className="text-zinc-700 dark:text-zinc-300 mb-4">
          Variables are declared with double-dash prefix (--) and can be scoped globally or locally.
        </p>

        <CodeBlock
          title="Variable Declaration Syntax"
          code={`/* Global variables in :root (recommended) */
:root {
  --primary-color: #3b82f6;
  --secondary-color: #10b981;
  --text-color: #1f2937;
  --spacing-unit: 8px;
  --border-radius: 8px;
  --font-size-base: 16px;
}

/* Scoped to specific element */
.card {
  --card-padding: 24px;
  --card-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
}

/* Variable names are case-sensitive */
:root {
  --primary-Color: blue;  /* Different from --primary-color */
}

/* Variables can contain any CSS value */
:root {
  --color: red;
  --size: 100px;
  --gradient: linear-gradient(to right, blue, purple);
  --shadow: 0 2px 4px rgba(0,0,0,0.1);
  --animation: spin 1s linear infinite;
  --font-stack: -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
}

/* Numeric values for calculations */
:root {
  --spacing: 16;        /* Number without unit */
  --multiplier: 1.5;
}

/* Use with calc() */
.element {
  padding: calc(var(--spacing) * 1px);
  font-size: calc(var(--font-size-base) * var(--multiplier));
}`}
        />

        <ExampleBox title="Variable Declaration Examples">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-4">
              <div>
                <p className="text-sm font-semibold mb-2 text-zinc-700 dark:text-zinc-300">Global Variables (:root)</p>
                <div className="bg-zinc-100 dark:bg-zinc-800 p-4 rounded-lg">
                  <style>{`
                    :root {
                      --demo-primary: #3b82f6;
                      --demo-secondary: #10b981;
                    }
                  `}</style>
                  <div style={{ backgroundColor: 'var(--demo-primary)', color: 'white', padding: '12px', borderRadius: '8px', marginBottom: '8px' }}>
                    Primary Color
                  </div>
                  <div style={{ backgroundColor: 'var(--demo-secondary)', color: 'white', padding: '12px', borderRadius: '8px' }}>
                    Secondary Color
                  </div>
                </div>
              </div>
            </div>

            <div className="space-y-4">
              <div>
                <p className="text-sm font-semibold mb-2 text-zinc-700 dark:text-zinc-300">Local Variables (Scoped)</p>
                <div className="bg-zinc-100 dark:bg-zinc-800 p-4 rounded-lg" style={{ '--local-color': '#8b5cf6' } as React.CSSProperties}>
                  <style>{`
                    .local-demo {
                      --local-spacing: 16px;
                    }
                  `}</style>
                  <div className="local-demo" style={{ backgroundColor: 'var(--local-color)', color: 'white', padding: 'var(--local-spacing)', borderRadius: '8px' }}>
                    Scoped Variable
                  </div>
                </div>
              </div>
            </div>
          </div>
        </ExampleBox>
      </section>

      <section>
        <h2 className="text-2xl font-semibold text-zinc-900 dark:text-zinc-100 mb-4">Using Variables with var()</h2>
        <p className="text-zinc-700 dark:text-zinc-300 mb-4">
          Access variable values using the var() function. Supports fallback values for undefined variables.
        </p>

        <CodeBlock
          title="var() Function Syntax"
          code={`/* Basic usage */
.element {
  color: var(--primary-color);
  padding: var(--spacing-unit);
  border-radius: var(--border-radius);
}

/* With fallback value (if variable undefined) */
.element {
  color: var(--text-color, #333);
  /* Uses --text-color if defined, otherwise #333 */
}

/* Nested fallbacks */
.element {
  color: var(--text-color, var(--fallback-color, black));
  /* Tries --text-color, then --fallback-color, then black */
}

/* In calc() expressions */
.element {
  width: calc(var(--container-width) - 40px);
  padding: calc(var(--base-spacing) * 2);
  font-size: calc(var(--font-size-base) * 1.5);
}

/* In gradients */
.gradient {
  background: linear-gradient(
    to right,
    var(--color-start),
    var(--color-end)
  );
}

/* In shorthand properties */
.box {
  margin: var(--spacing-md) var(--spacing-lg);
  border: var(--border-width) solid var(--border-color);
}

/* Multiple variables in one declaration */
.element {
  box-shadow: 
    var(--shadow-offset-x) 
    var(--shadow-offset-y) 
    var(--shadow-blur) 
    var(--shadow-color);
}`}
        />

        <ExampleBox title="var() Function Examples">
          <div className="space-y-6">
            <style>{`
              :root {
                --theme-primary: #3b82f6;
                --theme-spacing: 16px;
                --theme-radius: 12px;
                --theme-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
              }
            `}</style>

            <div>
              <p className="text-sm font-semibold mb-3 text-zinc-700 dark:text-zinc-300">Using Variables in Styles</p>
              <div 
                style={{
                  backgroundColor: 'var(--theme-primary)',
                  color: 'white',
                  padding: 'var(--theme-spacing)',
                  borderRadius: 'var(--theme-radius)',
                  boxShadow: 'var(--theme-shadow)',
                  fontWeight: 'bold'
                }}
              >
                Styled with CSS Variables
              </div>
            </div>

            <div>
              <p className="text-sm font-semibold mb-3 text-zinc-700 dark:text-zinc-300">With Fallback Values</p>
              <div className="grid grid-cols-2 gap-4">
                <div style={{ backgroundColor: 'var(--undefined-color, #10b981)', color: 'white', padding: '12px', borderRadius: '8px', textAlign: 'center' }}>
                  Fallback Works
                </div>
                <div style={{ padding: 'var(--undefined-spacing, 12px)', backgroundColor: '#f3f4f6', borderRadius: '8px', textAlign: 'center' }}>
                  Fallback Spacing
                </div>
              </div>
            </div>
          </div>
        </ExampleBox>
      </section>

      <section>
        <h2 className="text-2xl font-semibold text-zinc-900 dark:text-zinc-100 mb-4">Variable Scope and Inheritance</h2>
        <p className="text-zinc-700 dark:text-zinc-300 mb-4">
          Variables follow CSS cascade and inheritance rules - they're inherited by child elements.
        </p>

        <CodeBlock
          title="Variable Scope Examples"
          code={`/* Global scope - available everywhere */
:root {
  --global-color: blue;
}

/* Component scope - only in .card and children */
.card {
  --card-bg: white;
  --card-padding: 20px;
  background: var(--card-bg);
  padding: var(--card-padding);
}

.card .title {
  /* Can access parent's variables */
  padding: var(--card-padding);
}

/* Overriding variables in child elements */
.card.featured {
  --card-bg: yellow;  /* Overrides parent value */
}

/* Inheritance example */
.parent {
  --text-size: 16px;
}

.child {
  font-size: var(--text-size);  /* Inherits from .parent */
}

/* Media query scoping */
:root {
  --container-width: 100%;
}

@media (min-width: 768px) {
  :root {
    --container-width: 750px;
  }
}

@media (min-width: 1024px) {
  :root {
    --container-width: 1000px;
  }
}

.container {
  width: var(--container-width);
  /* Automatically responsive! */
}`}
        />

        <ExampleBox title="Scope and Inheritance Demo">
          <div className="space-y-4">
            <div className="bg-blue-50 dark:bg-blue-950/30 p-6 rounded-lg" style={{ '--parent-color': '#3b82f6', '--parent-spacing': '12px' } as React.CSSProperties}>
              <p className="text-sm font-semibold mb-3 text-zinc-700 dark:text-zinc-300">Parent Scope</p>
              <div style={{ backgroundColor: 'var(--parent-color)', color: 'white', padding: 'var(--parent-spacing)', borderRadius: '8px', marginBottom: '8px' }}>
                Parent (defines variables)
              </div>
              <div style={{ backgroundColor: 'var(--parent-color)', color: 'white', padding: 'var(--parent-spacing)', borderRadius: '8px' }}>
                Child (inherits variables)
              </div>
            </div>

            <div className="bg-green-50 dark:bg-green-950/30 p-6 rounded-lg" style={{ '--parent-color': '#10b981' } as React.CSSProperties}>
              <p className="text-sm font-semibold mb-3 text-zinc-700 dark:text-zinc-300">Overriding Variables</p>
              <div style={{ backgroundColor: 'var(--parent-color)', color: 'white', padding: '12px', borderRadius: '8px' }}>
                Different color in this scope
              </div>
            </div>
          </div>
        </ExampleBox>
      </section>

      <section>
        <h2 className="text-2xl font-semibold text-zinc-900 dark:text-zinc-100 mb-4">Theming with Variables</h2>
        <p className="text-zinc-700 dark:text-zinc-300 mb-4">
          CSS variables are perfect for creating theme systems. Change one variable to theme entire site.
        </p>

        <CodeBlock
          title="Theme System Pattern"
          code={`/* Define light theme (default) */
:root {
  --bg-primary: #ffffff;
  --bg-secondary: #f3f4f6;
  --text-primary: #1f2937;
  --text-secondary: #6b7280;
  --border-color: #e5e7eb;
  --accent-color: #3b82f6;
}

/* Dark theme override */
[data-theme="dark"] {
  --bg-primary: #1f2937;
  --bg-secondary: #111827;
  --text-primary: #f9fafb;
  --text-secondary: #d1d5db;
  --border-color: #374151;
  --accent-color: #60a5fa;
}

/* Use variables throughout */
body {
  background-color: var(--bg-primary);
  color: var(--text-primary);
}

.card {
  background-color: var(--bg-secondary);
  border: 1px solid var(--border-color);
  color: var(--text-primary);
}

.button {
  background-color: var(--accent-color);
  color: white;
}

/* Switch theme with JavaScript */
document.documentElement.setAttribute('data-theme', 'dark');

/* Multiple themes */
[data-theme="blue"] {
  --accent-color: #3b82f6;
}

[data-theme="green"] {
  --accent-color: #10b981;
}

[data-theme="purple"] {
  --accent-color: #8b5cf6;
}`}
        />

        <ExampleBox title="Theme Switcher Demo">
          <div className="space-y-6">
            <div>
              <p className="text-sm font-semibold mb-3 text-zinc-700 dark:text-zinc-300">Multiple Color Themes</p>
              <div className="grid grid-cols-3 gap-4">
                <div style={{ '--theme-accent': '#3b82f6' } as React.CSSProperties}>
                  <div style={{ backgroundColor: 'var(--theme-accent)', color: 'white', padding: '16px', borderRadius: '8px', textAlign: 'center', fontWeight: 'bold' }}>
                    Blue Theme
                  </div>
                </div>
                <div style={{ '--theme-accent': '#10b981' } as React.CSSProperties}>
                  <div style={{ backgroundColor: 'var(--theme-accent)', color: 'white', padding: '16px', borderRadius: '8px', textAlign: 'center', fontWeight: 'bold' }}>
                    Green Theme
                  </div>
                </div>
                <div style={{ '--theme-accent': '#8b5cf6' } as React.CSSProperties}>
                  <div style={{ backgroundColor: 'var(--theme-accent)', color: 'white', padding: '16px', borderRadius: '8px', textAlign: 'center', fontWeight: 'bold' }}>
                    Purple Theme
                  </div>
                </div>
              </div>
            </div>
          </div>
        </ExampleBox>
      </section>

      <section>
        <h2 className="text-2xl font-semibold text-zinc-900 dark:text-zinc-100 mb-4">Responsive Variables</h2>
        <p className="text-zinc-700 dark:text-zinc-300 mb-4">
          Change variable values at different breakpoints for responsive designs.
        </p>

        <CodeBlock
          title="Responsive Variable Pattern"
          code={`/* Mobile-first responsive variables */
:root {
  /* Mobile values */
  --container-padding: 16px;
  --font-size-heading: 24px;
  --grid-columns: 1;
  --spacing: 12px;
}

/* Tablet */
@media (min-width: 768px) {
  :root {
    --container-padding: 32px;
    --font-size-heading: 32px;
    --grid-columns: 2;
    --spacing: 16px;
  }
}

/* Desktop */
@media (min-width: 1024px) {
  :root {
    --container-padding: 48px;
    --font-size-heading: 48px;
    --grid-columns: 3;
    --spacing: 24px;
  }
}

/* Use responsive variables */
.container {
  padding: var(--container-padding);
}

h1 {
  font-size: var(--font-size-heading);
}

.grid {
  display: grid;
  grid-template-columns: repeat(var(--grid-columns), 1fr);
  gap: var(--spacing);
}

/* Fluid typography with clamp() and variables */
:root {
  --fluid-min: 16;
  --fluid-max: 24;
  --fluid-font-size: clamp(
    calc(var(--fluid-min) * 1px),
    calc(var(--fluid-min) * 1px + (var(--fluid-max) - var(--fluid-min)) * ((100vw - 320px) / (1200 - 320))),
    calc(var(--fluid-max) * 1px)
  );
}

body {
  font-size: var(--fluid-font-size);
}`}
        />

        <div className="bg-blue-50 dark:bg-blue-950/30 border border-blue-200 dark:border-blue-800 rounded-lg p-6">
          <h4 className="font-semibold text-blue-900 dark:text-blue-300 mb-3">💡 Responsive Variables Tip</h4>
          <p className="text-sm text-zinc-700 dark:text-zinc-300 mb-3">
            Define variables at different breakpoints to create truly responsive designs. Change once in media query, affects everywhere used.
          </p>
          <p className="text-xs text-blue-700 dark:text-blue-400">
            Example: --container-width changes at breakpoints, automatically updating all containers.
          </p>
        </div>
      </section>

      <section>
        <h2 className="text-2xl font-semibold text-zinc-900 dark:text-zinc-100 mb-4">JavaScript Integration</h2>
        <p className="text-zinc-700 dark:text-zinc-300 mb-4">
          CSS variables can be read and modified with JavaScript for dynamic styling.
        </p>

        <CodeBlock
          title="JavaScript Variable Manipulation"
          code={`/* Get variable value */
const root = document.documentElement;
const primaryColor = getComputedStyle(root)
  .getPropertyValue('--primary-color');

console.log(primaryColor); // "#3b82f6"

/* Set variable value */
root.style.setProperty('--primary-color', '#10b981');

/* Remove variable */
root.style.removeProperty('--primary-color');

/* Set variable on specific element */
const card = document.querySelector('.card');
card.style.setProperty('--card-bg', 'lightblue');

/* Practical example: Dynamic theme */
function setThemeColor(color) {
  document.documentElement.style.setProperty('--accent-color', color);
}

setThemeColor('#8b5cf6'); // Change entire site accent color

/* Animation with variables */
let hue = 0;
setInterval(() => {
  hue = (hue + 1) % 360;
  document.documentElement.style.setProperty(
    '--dynamic-color',
    \`hsl(\${hue}, 70%, 50%)\`
  );
}, 50);

/* Responsive to user interaction */
document.addEventListener('mousemove', (e) => {
  const x = e.clientX / window.innerWidth;
  const y = e.clientY / window.innerHeight;
  
  document.documentElement.style.setProperty('--mouse-x', x);
  document.documentElement.style.setProperty('--mouse-y', y);
});

/* CSS can use these values */
.element {
  transform: translate(
    calc(var(--mouse-x) * 100px),
    calc(var(--mouse-y) * 100px)
  );
}`}
        />
      </section>

      <section>
        <h2 className="text-2xl font-semibold text-zinc-900 dark:text-zinc-100 mb-4">Practical Variable Patterns</h2>

        <ExampleBox title="Design System with Variables">
          <div className="space-y-6">
            <style>{`
              :root {
                --ds-color-primary: #3b82f6;
                --ds-color-success: #10b981;
                --ds-color-warning: #f59e0b;
                --ds-color-danger: #ef4444;
                --ds-spacing-xs: 4px;
                --ds-spacing-sm: 8px;
                --ds-spacing-md: 16px;
                --ds-spacing-lg: 24px;
                --ds-radius-sm: 4px;
                --ds-radius-md: 8px;
                --ds-radius-lg: 12px;
              }
            `}</style>

            <div>
              <h4 className="font-semibold mb-4 text-zinc-700 dark:text-zinc-300">Color System</h4>
              <div className="grid grid-cols-4 gap-4">
                <div style={{ backgroundColor: 'var(--ds-color-primary)', color: 'white', padding: 'var(--ds-spacing-md)', borderRadius: 'var(--ds-radius-md)', textAlign: 'center', fontSize: '14px', fontWeight: 'bold' }}>
                  Primary
                </div>
                <div style={{ backgroundColor: 'var(--ds-color-success)', color: 'white', padding: 'var(--ds-spacing-md)', borderRadius: 'var(--ds-radius-md)', textAlign: 'center', fontSize: '14px', fontWeight: 'bold' }}>
                  Success
                </div>
                <div style={{ backgroundColor: 'var(--ds-color-warning)', color: 'white', padding: 'var(--ds-spacing-md)', borderRadius: 'var(--ds-radius-md)', textAlign: 'center', fontSize: '14px', fontWeight: 'bold' }}>
                  Warning
                </div>
                <div style={{ backgroundColor: 'var(--ds-color-danger)', color: 'white', padding: 'var(--ds-spacing-md)', borderRadius: 'var(--ds-radius-md)', textAlign: 'center', fontSize: '14px', fontWeight: 'bold' }}>
                  Danger
                </div>
              </div>
            </div>

            <div>
              <h4 className="font-semibold mb-4 text-zinc-700 dark:text-zinc-300">Spacing System</h4>
              <div className="space-y-2">
                <div style={{ backgroundColor: '#3b82f6', height: 'var(--ds-spacing-xs)', borderRadius: 'var(--ds-radius-sm)' }}></div>
                <div style={{ backgroundColor: '#3b82f6', height: 'var(--ds-spacing-sm)', borderRadius: 'var(--ds-radius-sm)' }}></div>
                <div style={{ backgroundColor: '#3b82f6', height: 'var(--ds-spacing-md)', borderRadius: 'var(--ds-radius-sm)' }}></div>
                <div style={{ backgroundColor: '#3b82f6', height: 'var(--ds-spacing-lg)', borderRadius: 'var(--ds-radius-sm)' }}></div>
              </div>
            </div>
          </div>
        </ExampleBox>
      </section>

      <InfoBox type="success" title="CSS Variables Best Practices">
        <ul className="space-y-2">
          <li>✓ <strong>Use descriptive names</strong> - --primary-color not --color1</li>
          <li>✓ <strong>Prefix for organization</strong> - --theme-, --spacing-, --color-</li>
          <li>✓ <strong>Define in :root</strong> - Makes variables global and easy to find</li>
          <li>✓ <strong>Group related variables</strong> - Keep colors, spacing, etc. together</li>
          <li>✓ <strong>Provide fallback values</strong> - var(--color, blue) for safety</li>
          <li>✓ <strong>Use for theming</strong> - Perfect for light/dark mode switches</li>
          <li>✓ <strong>Combine with calc()</strong> - For computed values</li>
          <li>✓ <strong>Document your variables</strong> - Comment what each variable is for</li>
          <li>✓ <strong>Use in design systems</strong> - Maintain consistency across large projects</li>
          <li>✓ <strong>Test browser support</strong> - Supported in all modern browsers (IE not supported)</li>
        </ul>
      </InfoBox>
    </div>
  );
}
