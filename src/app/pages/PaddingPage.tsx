import { CodeBlock } from '../components/CodeBlock';
import { ExampleBox } from '../components/ExampleBox';
import { InfoBox } from '../components/InfoBox';

export function PaddingPage() {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-4xl font-bold text-zinc-900 dark:text-zinc-100 mb-4">CSS Padding</h1>
        <p className="text-lg text-zinc-600 dark:text-zinc-400">
          Create space inside elements, between content and border. Master padding for perfect internal spacing and clickable areas.
        </p>
      </div>

      <InfoBox type="info" title="Understanding Padding">
        Padding is the transparent space between an element's content and its border. Unlike margin, padding is inside the element's border and inherits the element's background color. Padding increases the element's total size (unless using box-sizing: border-box) and expands the clickable/interactive area.
      </InfoBox>

      <div className="bg-gradient-to-r from-green-50 to-emerald-50 dark:from-green-950/30 dark:to-emerald-950/30 border border-green-200 dark:border-green-800 rounded-xl p-6">
        <h3 className="text-xl font-semibold text-green-900 dark:text-green-300 mb-3">Definition</h3>
        <p className="text-zinc-700 dark:text-zinc-300 leading-relaxed">
          <strong className="text-green-700 dark:text-green-400">CSS Padding</strong> is the space between an element's content and its border, sitting inside the element's boundary. 
          Padding <strong>inherits the background color</strong> of the element and <strong>increases the element's size</strong> (unless using box-sizing: border-box). 
          It's perfect for creating breathing room around content, making buttons larger and more clickable, and controlling text spacing within containers. 
          Unlike margins, padding values <strong>cannot be negative</strong> and never collapse.
        </p>
      </div>

      {/* Padding Syntax */}
      <section>
        <h2 className="text-2xl font-semibold text-zinc-900 dark:text-zinc-100 mb-4">Padding Syntax & Values</h2>
        <p className="text-zinc-700 dark:text-zinc-300 mb-4">
          Padding can be set using individual properties for each side or using the shorthand <code className="bg-zinc-200 dark:bg-zinc-700 px-2 py-1 rounded">padding</code> property. 
          Values can be in pixels, percentages, em, rem, but <strong>not auto</strong> or negative numbers.
        </p>

        <CodeBlock
          title="Padding Syntax Options"
          code={`/* Individual sides */
.element {
  padding-top: 20px;
  padding-right: 15px;
  padding-bottom: 20px;
  padding-left: 15px;
}

/* Shorthand - 1 value (all sides) */
.all-sides {
  padding: 20px;  /* top, right, bottom, left */
}

/* Shorthand - 2 values (vertical, horizontal) */
.vertical-horizontal {
  padding: 20px 40px;  /* top/bottom, left/right */
}

/* Shorthand - 3 values */
.three-values {
  padding: 10px 20px 30px;  /* top, left/right, bottom */
}

/* Shorthand - 4 values (clockwise from top) */
.four-values {
  padding: 10px 20px 30px 40px;  /* top, right, bottom, left */
}

/* Different units */
.units {
  padding: 1rem;          /* Relative to root font size */
  padding: 2em;           /* Relative to element's font size */
  padding: 5%;            /* Percentage of parent's WIDTH */
  padding: 0;             /* No padding */
}

/* Common button padding */
.button {
  padding: 12px 24px;     /* Vertical, Horizontal */
}

/* Card padding */
.card {
  padding: 24px;          /* Equal on all sides */
}

/* ⚠️ These DON'T work with padding */
/* padding: auto;        ❌ Invalid */
/* padding: -10px;       ❌ Negative values not allowed */`}
        />

        <ExampleBox title="Padding Value Demonstrations">
          <div className="space-y-6">
            <div>
              <p className="text-sm font-semibold mb-3 text-zinc-700 dark:text-zinc-300">padding: 20px (all sides)</p>
              <div className="bg-blue-500 text-white inline-block rounded shadow-md" style={{ padding: '20px' }}>
                Equal padding on all sides
              </div>
            </div>
            
            <div>
              <p className="text-sm font-semibold mb-3 text-zinc-700 dark:text-zinc-300">padding: 30px 60px (vertical | horizontal)</p>
              <div className="bg-green-500 text-white inline-block rounded shadow-md" style={{ padding: '30px 60px' }}>
                30px top/bottom, 60px left/right
              </div>
            </div>
            
            <div>
              <p className="text-sm font-semibold mb-3 text-zinc-700 dark:text-zinc-300">padding: 10px 20px 30px 40px (top | right | bottom | left)</p>
              <div className="bg-purple-500 text-white inline-block rounded shadow-md" style={{ padding: '10px 20px 30px 40px' }}>
                Different padding on each side
              </div>
            </div>

            <div>
              <p className="text-sm font-semibold mb-3 text-zinc-700 dark:text-zinc-300">Individual side padding</p>
              <div className="bg-orange-500 text-white inline-block rounded shadow-md" style={{ paddingTop: '40px', paddingBottom: '10px', paddingLeft: '30px', paddingRight: '30px' }}>
                padding-top: 40px, padding-bottom: 10px, horizontal: 30px
              </div>
            </div>

            <div>
              <p className="text-sm font-semibold mb-3 text-zinc-700 dark:text-zinc-300">Background color fills padding area</p>
              <div className="border-4 border-pink-500 bg-pink-200 dark:bg-pink-900/30 inline-block rounded shadow-md" style={{ padding: '30px' }}>
                <div className="bg-white dark:bg-zinc-800 p-4 rounded dark:text-zinc-100">
                  Pink area is the padding
                </div>
              </div>
            </div>
          </div>
        </ExampleBox>
      </section>

      {/* Padding vs Margin */}
      <section>
        <h2 className="text-2xl font-semibold text-zinc-900 dark:text-zinc-100 mb-4">Padding vs Margin - Key Differences</h2>
        <p className="text-zinc-700 dark:text-zinc-300 mb-4">
          Understanding the difference between padding and margin is crucial for effective layout control. 
          They look similar but behave very differently!
        </p>

        <div className="grid md:grid-cols-2 gap-6 mb-6">
          <div className="bg-blue-50 dark:bg-blue-950/30 border border-blue-200 dark:border-blue-800 rounded-lg p-6">
            <h3 className="font-semibold text-lg mb-3 text-blue-900 dark:text-blue-300">Padding (Inside)</h3>
            <ul className="space-y-2 text-sm text-zinc-700 dark:text-zinc-300">
              <li>✓ Space <strong>inside</strong> the border</li>
              <li>✓ Inherits background color</li>
              <li>✓ Increases element size</li>
              <li>✓ Part of clickable area</li>
              <li>✓ No negative values allowed</li>
              <li>✓ Never collapses</li>
              <li>✓ Percentage based on parent WIDTH</li>
            </ul>
          </div>

          <div className="bg-orange-50 dark:bg-orange-950/30 border border-orange-200 dark:border-orange-800 rounded-lg p-6">
            <h3 className="font-semibold text-lg mb-3 text-orange-900 dark:text-orange-300">Margin (Outside)</h3>
            <ul className="space-y-2 text-sm text-zinc-700 dark:text-zinc-300">
              <li>✓ Space <strong>outside</strong> the border</li>
              <li>✓ Always transparent</li>
              <li>✓ Doesn't affect element size</li>
              <li>✓ Not part of clickable area</li>
              <li>✓ Can be negative</li>
              <li>✓ Vertical margins collapse</li>
              <li>✓ Can be set to 'auto'</li>
            </ul>
          </div>
        </div>

        <ExampleBox title="Visual Comparison">
          <div className="grid md:grid-cols-2 gap-8">
            <div>
              <h4 className="font-semibold mb-4 text-zinc-700 dark:text-zinc-300">With Padding (Inside Border)</h4>
              <div className="bg-zinc-100 dark:bg-zinc-800 p-4 rounded">
                <div className="border-4 border-blue-500 bg-blue-100 dark:bg-blue-900/30 inline-block rounded" style={{ padding: '30px' }}>
                  <div className="bg-white dark:bg-zinc-900 p-4 rounded dark:text-zinc-100 font-semibold">Content</div>
                </div>
                <p className="text-xs text-zinc-600 dark:text-zinc-400 mt-2">Blue area = padding (inside border)</p>
              </div>
            </div>
            
            <div>
              <h4 className="font-semibold mb-4 text-zinc-700 dark:text-zinc-300">With Margin (Outside Border)</h4>
              <div className="bg-orange-100 dark:bg-orange-900/30 p-8 rounded inline-block">
                <div className="border-4 border-green-500 bg-green-100 dark:bg-green-900/30 inline-block rounded" style={{ margin: '30px' }}>
                  <div className="bg-white dark:bg-zinc-900 p-4 rounded dark:text-zinc-100 font-semibold">Content</div>
                </div>
              </div>
              <p className="text-xs text-zinc-600 dark:text-zinc-400 mt-2">Orange area = margin (outside border)</p>
            </div>
          </div>
        </ExampleBox>

        <InfoBox type="tip" title="When to Use Padding vs Margin">
          <ul className="space-y-1">
            <li>• Use <strong>padding</strong> to create space inside an element (text from edges, button size)</li>
            <li>• Use <strong>margin</strong> to create space between elements</li>
            <li>• Use <strong>padding</strong> when you want the background color to extend</li>
            <li>• Use <strong>margin</strong> to center elements horizontally (margin: 0 auto)</li>
            <li>• Use <strong>padding</strong> to make clickable areas larger</li>
            <li>• Use <strong>margin</strong> when you need negative values or auto centering</li>
          </ul>
        </InfoBox>
      </section>

      {/* Padding and Box Sizing */}
      <section>
        <h2 className="text-2xl font-semibold text-zinc-900 dark:text-zinc-100 mb-4">Padding & Box-Sizing</h2>
        <p className="text-zinc-700 dark:text-zinc-300 mb-4">
          By default, padding <strong>adds to the element's width and height</strong>. The <code className="bg-zinc-200 dark:bg-zinc-700 px-2 py-1 rounded">box-sizing</code> property changes this behavior, 
          making width/height calculations more intuitive.
        </p>

        <CodeBlock
          title="Box-Sizing Impact on Padding"
          code={`/* Default: content-box */
.content-box {
  box-sizing: content-box;  /* Default */
  width: 200px;
  padding: 20px;
  border: 5px solid black;
  /* Total width = 200 + 20 + 20 + 5 + 5 = 250px */
}

/* Recommended: border-box */
.border-box {
  box-sizing: border-box;  /* Recommended */
  width: 200px;
  padding: 20px;
  border: 5px solid black;
  /* Total width = 200px (padding and border included!) */
}

/* Best practice: Apply to all elements */
*,
*::before,
*::after {
  box-sizing: border-box;
}`}
        />

        <ExampleBox title="Box-Sizing Comparison">
          <div className="space-y-8">
            <div>
              <h4 className="font-semibold mb-3 text-zinc-700 dark:text-zinc-300">box-sizing: content-box (Default - Not Recommended)</h4>
              <div className="bg-zinc-100 dark:bg-zinc-800 p-4 rounded">
                <div className="bg-blue-500 text-white p-5 border-4 border-blue-700 inline-block rounded" style={{ width: '200px', boxSizing: 'content-box' }}>
                  <div className="text-sm">
                    <div className="font-semibold">width: 200px</div>
                    <div className="text-xs opacity-90">+ padding: 20px (both sides)</div>
                    <div className="text-xs opacity-90">+ border: 4px (both sides)</div>
                    <div className="text-yellow-300 font-semibold mt-2">= 248px actual width</div>
                  </div>
                </div>
                <p className="text-xs text-zinc-600 dark:text-zinc-400 mt-2">⚠️ Element is wider than specified!</p>
              </div>
            </div>

            <div>
              <h4 className="font-semibold mb-3 text-zinc-700 dark:text-zinc-300">box-sizing: border-box (Recommended)</h4>
              <div className="bg-zinc-100 dark:bg-zinc-800 p-4 rounded">
                <div className="bg-green-500 text-white p-5 border-4 border-green-700 inline-block rounded" style={{ width: '200px', boxSizing: 'border-box' }}>
                  <div className="text-sm">
                    <div className="font-semibold">width: 200px</div>
                    <div className="text-xs opacity-90">(includes padding & border)</div>
                    <div className="text-green-200 font-semibold mt-2">= 200px actual width ✓</div>
                  </div>
                </div>
                <p className="text-xs text-zinc-600 dark:text-zinc-400 mt-2">✓ Element is exactly the width you specified!</p>
              </div>
            </div>
          </div>
        </ExampleBox>
      </section>

      {/* Percentage Padding */}
      <section>
        <h2 className="text-2xl font-semibold text-zinc-900 dark:text-zinc-100 mb-4">Percentage Padding</h2>
        <p className="text-zinc-700 dark:text-zinc-300 mb-4">
          Like margins, percentage padding is calculated based on the <strong>parent's width</strong> - even for top and bottom padding! 
          This behavior is useful for creating responsive aspect ratios.
        </p>

        <CodeBlock
          title="Percentage Padding Examples"
          code={`/* All percentage padding based on parent's WIDTH */
.responsive-padding {
  padding: 5%;  /* 5% of parent's width on all sides */
}

/* Aspect ratio box technique */
.aspect-ratio-16-9 {
  width: 100%;
  padding-top: 56.25%;  /* 16:9 ratio (9/16 * 100) */
  position: relative;
  background: #3498db;
}

.aspect-ratio-content {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
}

/* Note: vertical padding also uses parent WIDTH */
.vertical-percentage {
  padding-top: 10%;     /* 10% of parent's WIDTH, not height! */
  padding-bottom: 10%;  /* 10% of parent's WIDTH, not height! */
}

/* Responsive button */
.responsive-button {
  padding: 2% 5%;  /* Scales with container */
}`}
        />

        <ExampleBox title="Percentage Padding Demonstrations">
          <div className="space-y-6">
            <div>
              <p className="text-sm font-semibold mb-3 text-zinc-700 dark:text-zinc-300">padding: 5% (all sides)</p>
              <div className="bg-zinc-100 dark:bg-zinc-800 p-2 rounded">
                <div className="bg-blue-500 text-white text-center rounded" style={{ padding: '5%' }}>
                  5% padding on all sides (based on parent width)
                </div>
              </div>
            </div>

            <div>
              <p className="text-sm font-semibold mb-3 text-zinc-700 dark:text-zinc-300">Aspect Ratio Box (16:9 using padding-top: 56.25%)</p>
              <div className="bg-gradient-to-br from-purple-500 to-pink-500 text-white rounded overflow-hidden shadow-lg" style={{ width: '100%', paddingTop: '56.25%', position: 'relative' }}>
                <div className="absolute top-0 left-0 w-full h-full flex items-center justify-center p-6">
                  <div className="text-center">
                    <div className="font-semibold text-lg mb-2">16:9 Aspect Ratio</div>
                    <div className="text-sm opacity-90">Created with padding-top: 56.25%</div>
                    <div className="text-xs opacity-75 mt-1">Resizes proportionally!</div>
                  </div>
                </div>
              </div>
            </div>

            <div>
              <p className="text-sm font-semibold mb-3 text-zinc-700 dark:text-zinc-300">Square Box (1:1 using padding-top: 100%)</p>
              <div className="w-1/2">
                <div className="bg-gradient-to-br from-green-500 to-emerald-500 text-white rounded shadow-lg" style={{ width: '100%', paddingTop: '100%', position: 'relative' }}>
                  <div className="absolute top-0 left-0 w-full h-full flex items-center justify-center">
                    <div className="text-center">
                      <div className="font-semibold">Perfect Square</div>
                      <div className="text-xs opacity-75">padding-top: 100%</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </ExampleBox>
      </section>

      {/* Practical Examples */}
      <section>
        <h2 className="text-2xl font-semibold text-zinc-900 dark:text-zinc-100 mb-4">Practical Padding Examples</h2>

        <CodeBlock
          title="Real-World Padding Use Cases"
          code={`/* Button padding */
.button {
  padding: 12px 24px;  /* Comfortable click area */
  border-radius: 6px;
}

.button-small {
  padding: 8px 16px;
}

.button-large {
  padding: 16px 32px;
}

/* Card padding */
.card {
  padding: 24px;
  border-radius: 12px;
  background: white;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
}

/* Input padding */
.input {
  padding: 12px 16px;
  border: 1px solid #ccc;
  border-radius: 4px;
}

/* Container padding */
.container {
  padding: 0 20px;  /* Horizontal padding only */
  max-width: 1200px;
  margin: 0 auto;
}

/* Section padding */
.section {
  padding: 60px 0;  /* Vertical padding only */
}

/* Alert box */
.alert {
  padding: 16px 20px;
  border-left: 4px solid #3498db;
  background: #ebf5fb;
}

/* Navigation item */
.nav-item {
  padding: 8px 16px;
  transition: background 0.3s;
}

.nav-item:hover {
  background: rgba(0, 0, 0, 0.05);
}

/* Responsive padding */
@media (max-width: 768px) {
  .container {
    padding: 0 16px;  /* Less padding on mobile */
  }
  
  .section {
    padding: 40px 0;  /* Tighter sections */
  }
}`}
        />

        <ExampleBox title="Common Padding Patterns">
          <div className="space-y-8">
            {/* Buttons */}
            <div>
              <h4 className="font-semibold mb-4 text-zinc-700 dark:text-zinc-300">Button Sizes</h4>
              <div className="flex flex-wrap gap-4 items-center">
                <button className="bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors text-sm" style={{ padding: '6px 12px' }}>
                  Small (6px 12px)
                </button>
                <button className="bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors" style={{ padding: '12px 24px' }}>
                  Medium (12px 24px)
                </button>
                <button className="bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors text-lg" style={{ padding: '16px 32px' }}>
                  Large (16px 32px)
                </button>
              </div>
            </div>

            {/* Cards */}
            <div>
              <h4 className="font-semibold mb-4 text-zinc-700 dark:text-zinc-300">Card Padding</h4>
              <div className="grid md:grid-cols-2 gap-4">
                <div className="bg-white dark:bg-zinc-800 rounded-xl shadow-md" style={{ padding: '16px' }}>
                  <h3 className="font-semibold mb-2 dark:text-zinc-100">Compact Card</h3>
                  <p className="text-sm text-zinc-600 dark:text-zinc-400">padding: 16px</p>
                </div>
                <div className="bg-white dark:bg-zinc-800 rounded-xl shadow-md" style={{ padding: '32px' }}>
                  <h3 className="font-semibold mb-2 dark:text-zinc-100">Spacious Card</h3>
                  <p className="text-sm text-zinc-600 dark:text-zinc-400">padding: 32px</p>
                </div>
              </div>
            </div>

            {/* Inputs */}
            <div>
              <h4 className="font-semibold mb-4 text-zinc-700 dark:text-zinc-300">Form Inputs</h4>
              <div className="space-y-3">
                <input 
                  type="text" 
                  placeholder="Small input (padding: 8px 12px)"
                  className="w-full border border-zinc-300 dark:border-zinc-600 rounded bg-white dark:bg-zinc-800 dark:text-zinc-100"
                  style={{ padding: '8px 12px' }}
                />
                <input 
                  type="text" 
                  placeholder="Medium input (padding: 12px 16px)"
                  className="w-full border border-zinc-300 dark:border-zinc-600 rounded bg-white dark:bg-zinc-800 dark:text-zinc-100"
                  style={{ padding: '12px 16px' }}
                />
                <input 
                  type="text" 
                  placeholder="Large input (padding: 16px 20px)"
                  className="w-full border border-zinc-300 dark:border-zinc-600 rounded text-lg bg-white dark:bg-zinc-800 dark:text-zinc-100"
                  style={{ padding: '16px 20px' }}
                />
              </div>
            </div>

            {/* Alerts */}
            <div>
              <h4 className="font-semibold mb-4 text-zinc-700 dark:text-zinc-300">Alert Boxes</h4>
              <div className="space-y-3">
                <div className="bg-blue-50 dark:bg-blue-950/30 border-l-4 border-blue-500 rounded-r" style={{ padding: '16px 20px' }}>
                  <div className="font-semibold text-blue-700 dark:text-blue-400 mb-1">Information</div>
                  <div className="text-sm text-blue-600 dark:text-blue-300">This alert uses padding: 16px 20px for comfortable spacing</div>
                </div>
                <div className="bg-green-50 dark:bg-green-950/30 border-l-4 border-green-500 rounded-r" style={{ padding: '16px 20px' }}>
                  <div className="font-semibold text-green-700 dark:text-green-400 mb-1">Success</div>
                  <div className="text-sm text-green-600 dark:text-green-300">Consistent padding creates visual harmony</div>
                </div>
              </div>
            </div>

            {/* Navigation */}
            <div>
              <h4 className="font-semibold mb-4 text-zinc-700 dark:text-zinc-300">Navigation Items</h4>
              <div className="bg-white dark:bg-zinc-800 rounded-lg shadow-md overflow-hidden">
                <div className="hover:bg-zinc-100 dark:hover:bg-zinc-700 transition-colors cursor-pointer border-b border-zinc-200 dark:border-zinc-700" style={{ padding: '12px 20px' }}>
                  <div className="font-medium dark:text-zinc-100">Home</div>
                </div>
                <div className="hover:bg-zinc-100 dark:hover:bg-zinc-700 transition-colors cursor-pointer border-b border-zinc-200 dark:border-zinc-700" style={{ padding: '12px 20px' }}>
                  <div className="font-medium dark:text-zinc-100">About</div>
                </div>
                <div className="hover:bg-zinc-100 dark:hover:bg-zinc-700 transition-colors cursor-pointer" style={{ padding: '12px 20px' }}>
                  <div className="font-medium dark:text-zinc-100">Contact</div>
                </div>
              </div>
            </div>
          </div>
        </ExampleBox>
      </section>

      <InfoBox type="success" title="Padding Best Practices">
        <ul className="space-y-2">
          <li>✓ <strong>Always use box-sizing: border-box</strong> - Makes sizing predictable</li>
          <li>✓ <strong>Use consistent padding scale</strong> - E.g., 4px, 8px, 12px, 16px, 20px, 24px, 32px</li>
          <li>✓ <strong>Larger padding = easier to click</strong> - Important for buttons and links</li>
          <li>✓ <strong>Use shorthand for common patterns</strong> - padding: 12px 24px for buttons</li>
          <li>✓ <strong>Percentage padding for aspect ratios</strong> - Creates responsive boxes</li>
          <li>✓ <strong>Match padding to content importance</strong> - More padding = more emphasis</li>
          <li>✓ <strong>Mobile-first padding</strong> - Smaller padding on mobile, larger on desktop</li>
          <li>✓ <strong>Use padding for breathing room</strong> - Prevents text from touching edges</li>
        </ul>
      </InfoBox>
    </div>
  );
}
