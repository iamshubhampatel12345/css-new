import { CodeBlock } from '../components/CodeBlock';
import { ExampleBox } from '../components/ExampleBox';
import { InfoBox } from '../components/InfoBox';

export function MarginPage() {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-4xl font-bold text-zinc-900 dark:text-zinc-100 mb-4">CSS Margin</h1>
        <p className="text-lg text-zinc-600 dark:text-zinc-400">
          Create space around elements, outside of any defined borders. Master margin properties for perfect spacing and layout control.
        </p>
      </div>

      <InfoBox type="info" title="Understanding Margin">
        Margin is the transparent space outside an element's border. It creates distance between elements and doesn't have a background color. Margins can be positive (push elements away) or negative (pull elements closer). Understanding margin collapse and auto margins is essential for layout control.
      </InfoBox>

      <div className="bg-gradient-to-r from-amber-50 to-orange-50 dark:from-amber-950/30 dark:to-orange-950/30 border border-amber-200 dark:border-amber-800 rounded-xl p-6">
        <h3 className="text-xl font-semibold text-amber-900 dark:text-amber-300 mb-3">Definition</h3>
        <p className="text-zinc-700 dark:text-zinc-300 leading-relaxed">
          <strong className="text-amber-700 dark:text-amber-400">CSS Margin</strong> is the outermost layer of the box model, creating transparent space around an element's border. 
          Margins separate elements from their neighbors and <strong>do not affect the element's size</strong>. They can have positive values (create space), 
          negative values (overlap elements), or auto values (for centering). Unlike padding, margins can <strong>collapse vertically</strong>, 
          where adjacent vertical margins merge into a single margin.
        </p>
      </div>

      {/* Margin Syntax */}
      <section>
        <h2 className="text-2xl font-semibold text-zinc-900 dark:text-zinc-100 mb-4">Margin Syntax & Values</h2>
        <p className="text-zinc-700 dark:text-zinc-300 mb-4">
          Margin can be set using individual properties for each side or using the shorthand <code className="bg-zinc-200 dark:bg-zinc-700 px-2 py-1 rounded">margin</code> property. 
          Values can be in pixels, percentages, em, rem, or the keyword <code className="bg-zinc-200 dark:bg-zinc-700 px-2 py-1 rounded">auto</code>.
        </p>

        <CodeBlock
          title="Margin Syntax Options"
          code={`/* Individual sides */
.element {
  margin-top: 20px;
  margin-right: 15px;
  margin-bottom: 20px;
  margin-left: 15px;
}

/* Shorthand - 1 value (all sides) */
.all-sides {
  margin: 20px;  /* top, right, bottom, left */
}

/* Shorthand - 2 values (vertical, horizontal) */
.vertical-horizontal {
  margin: 20px 40px;  /* top/bottom, left/right */
}

/* Shorthand - 3 values */
.three-values {
  margin: 10px 20px 30px;  /* top, left/right, bottom */
}

/* Shorthand - 4 values (clockwise from top) */
.four-values {
  margin: 10px 20px 30px 40px;  /* top, right, bottom, left */
}

/* Different units */
.units {
  margin: 1rem;           /* Relative to root font size */
  margin: 2em;            /* Relative to element's font size */
  margin: 5%;             /* Percentage of parent's WIDTH */
  margin: auto;           /* Browser calculates */
  margin: 0;              /* No margin */
}`}
        />

        <ExampleBox title="Margin Value Demonstrations">
          <div className="bg-zinc-100 dark:bg-zinc-800 p-6 space-y-4 rounded-lg">
            <div>
              <p className="text-sm font-semibold mb-2 text-zinc-700 dark:text-zinc-300">margin: 20px (all sides)</p>
              <div className="bg-blue-500 text-white p-4 rounded shadow-md" style={{ margin: '20px' }}>
                Equal margin on all sides
              </div>
            </div>
            
            <div>
              <p className="text-sm font-semibold mb-2 text-zinc-700 dark:text-zinc-300">margin: 30px 10px (vertical | horizontal)</p>
              <div className="bg-green-500 text-white p-4 rounded shadow-md" style={{ margin: '30px 10px' }}>
                30px top/bottom, 10px left/right
              </div>
            </div>
            
            <div>
              <p className="text-sm font-semibold mb-2 text-zinc-700 dark:text-zinc-300">margin: 10px 20px 30px 40px (top | right | bottom | left)</p>
              <div className="bg-purple-500 text-white p-4 rounded shadow-md" style={{ margin: '10px 20px 30px 40px' }}>
                Different margin on each side
              </div>
            </div>

            <div>
              <p className="text-sm font-semibold mb-2 text-zinc-700 dark:text-zinc-300">Individual side margins</p>
              <div className="bg-orange-500 text-white p-4 rounded shadow-md" style={{ marginTop: '40px', marginBottom: '10px' }}>
                margin-top: 40px, margin-bottom: 10px
              </div>
            </div>
          </div>
        </ExampleBox>
      </section>

      {/* Auto Margin */}
      <section>
        <h2 className="text-2xl font-semibold text-zinc-900 dark:text-zinc-100 mb-4">Auto Margin (Centering)</h2>
        <p className="text-zinc-700 dark:text-zinc-300 mb-4">
          Setting margin to <code className="bg-zinc-200 dark:bg-zinc-700 px-2 py-1 rounded">auto</code> is a powerful technique for centering block elements horizontally. 
          The browser automatically calculates equal margins on both sides, pushing the element to the center.
        </p>

        <CodeBlock
          title="Auto Margin Techniques"
          code={`/* Center horizontally (requires width) */
.centered {
  width: 300px;
  margin: 0 auto;  /* 0 top/bottom, auto left/right */
}

.centered-alt {
  width: 50%;
  margin-left: auto;
  margin-right: auto;
}

/* Push to right */
.push-right {
  width: 200px;
  margin-left: auto;  /* Takes all available space */
}

/* Push to left (default behavior) */
.push-left {
  width: 200px;
  margin-right: auto;
}

/* Flexbox alternative for centering */
.flex-center {
  display: flex;
  justify-content: center;
}

/* ⚠️ Auto margin only works horizontally for block elements */
/* For vertical centering, use flexbox or grid */`}
        />

        <ExampleBox title="Auto Margin in Action">
          <div className="space-y-6">
            <div>
              <p className="text-sm font-semibold mb-2 text-zinc-700 dark:text-zinc-300">Centered with margin: 0 auto</p>
              <div className="bg-blue-500 text-white p-4 text-center rounded shadow-md" style={{ width: '300px', margin: '0 auto' }}>
                Centered Block Element
              </div>
            </div>

            <div>
              <p className="text-sm font-semibold mb-2 text-zinc-700 dark:text-zinc-300">Pushed right with margin-left: auto</p>
              <div className="flex">
                <div className="bg-green-500 text-white p-4 rounded shadow-md" style={{ marginLeft: 'auto' }}>
                  Pushed to Right
                </div>
              </div>
            </div>

            <div>
              <p className="text-sm font-semibold mb-2 text-zinc-700 dark:text-zinc-300">Centered with percentage width</p>
              <div className="bg-purple-500 text-white p-4 text-center rounded shadow-md" style={{ width: '60%', margin: '0 auto' }}>
                60% Width, Auto Centered
              </div>
            </div>

            <div>
              <p className="text-sm font-semibold mb-2 text-zinc-700 dark:text-zinc-300">Multiple elements with auto margins</p>
              <div className="flex gap-4">
                <div className="bg-orange-500 text-white p-4 rounded shadow-md" style={{ marginLeft: 'auto' }}>
                  Right
                </div>
                <div className="bg-pink-500 text-white p-4 rounded shadow-md">
                  Far Right
                </div>
              </div>
            </div>
          </div>
        </ExampleBox>

        <InfoBox type="tip" title="Auto Margin Requirements">
          <ul className="space-y-1">
            <li>• The element must have a defined <strong>width</strong> (not 100%)</li>
            <li>• Works only for <strong>horizontal centering</strong> of block elements</li>
            <li>• For vertical centering, use Flexbox or Grid instead</li>
            <li>• <code className="bg-blue-100 dark:bg-blue-900 px-2 py-1 rounded text-xs">margin: auto</code> on all sides won't center vertically</li>
          </ul>
        </InfoBox>
      </section>

      {/* Margin Collapse */}
      <section>
        <h2 className="text-2xl font-semibold text-zinc-900 dark:text-zinc-100 mb-4">Margin Collapse</h2>
        <p className="text-zinc-700 dark:text-zinc-300 mb-4">
          <strong>Margin collapse</strong> is a CSS behavior where adjacent vertical margins (top and bottom) merge into a single margin. 
          The final margin equals the <strong>larger</strong> of the two margins, not their sum. This only happens with vertical margins, never horizontal.
        </p>

        <CodeBlock
          title="Margin Collapse Examples"
          code={`/* Basic collapse */
.box1 {
  margin-bottom: 30px;
}

.box2 {
  margin-top: 20px;
}
/* Actual space between: 30px (not 50px!) */

/* Parent-child collapse */
.parent {
  margin-top: 40px;
}

.child {
  margin-top: 60px;
}
/* Parent's top margin becomes 60px */

/* Preventing margin collapse: */

/* Method 1: Add border or padding */
.parent {
  border: 1px solid transparent;
  /* or */
  padding: 1px;
}

/* Method 2: Use flexbox or grid */
.parent {
  display: flex;
  flex-direction: column;
}

/* Method 3: Overflow */
.parent {
  overflow: auto;
}

/* Empty block collapse */
.empty {
  margin-top: 20px;
  margin-bottom: 30px;
  /* If empty, these collapse to 30px */
}`}
        />

        <ExampleBox title="Margin Collapse Visualization">
          <div className="space-y-8">
            <div>
              <h4 className="font-semibold mb-3 text-zinc-700 dark:text-zinc-300">Adjacent Siblings (Margins Collapse)</h4>
              <div className="bg-zinc-100 dark:bg-zinc-800 p-4 rounded">
                <div className="space-y-0">
                  <div className="bg-blue-500 text-white p-4 rounded" style={{ marginBottom: '30px' }}>
                    <div className="font-semibold">Box 1</div>
                    <div className="text-sm opacity-90">margin-bottom: 30px</div>
                  </div>
                  <div className="bg-green-500 text-white p-4 rounded" style={{ marginTop: '20px' }}>
                    <div className="font-semibold">Box 2</div>
                    <div className="text-sm opacity-90">margin-top: 20px</div>
                  </div>
                </div>
                <div className="text-xs mt-3 text-zinc-600 dark:text-zinc-400 text-center bg-yellow-100 dark:bg-yellow-900/30 p-2 rounded">
                  ⚠️ Space between boxes: 30px (larger margin wins, not 50px)
                </div>
              </div>
            </div>

            <div>
              <h4 className="font-semibold mb-3 text-zinc-700 dark:text-zinc-300">No Collapse (with border or flexbox)</h4>
              <div className="bg-zinc-100 dark:bg-zinc-800 p-4 rounded flex flex-col gap-4">
                <div className="bg-blue-500 text-white p-4 rounded" style={{ marginBottom: '30px' }}>
                  <div className="font-semibold">Box 1</div>
                  <div className="text-sm opacity-90">margin-bottom: 30px</div>
                </div>
                <div className="bg-green-500 text-white p-4 rounded" style={{ marginTop: '20px' }}>
                  <div className="font-semibold">Box 2</div>
                  <div className="text-sm opacity-90">margin-top: 20px</div>
                </div>
                <div className="text-xs text-zinc-600 dark:text-zinc-400 text-center bg-green-100 dark:bg-green-900/30 p-2 rounded">
                  ✓ Flexbox parent prevents collapse: Full 50px space (30px + 20px)
                </div>
              </div>
            </div>

            <div>
              <h4 className="font-semibold mb-3 text-zinc-700 dark:text-zinc-300">Horizontal Margins (Never Collapse)</h4>
              <div className="bg-zinc-100 dark:bg-zinc-800 p-4 rounded">
                <div className="flex">
                  <div className="bg-purple-500 text-white p-4 rounded" style={{ marginRight: '20px' }}>
                    margin-right: 20px
                  </div>
                  <div className="bg-orange-500 text-white p-4 rounded" style={{ marginLeft: '30px' }}>
                    margin-left: 30px
                  </div>
                </div>
                <div className="text-xs mt-3 text-zinc-600 dark:text-zinc-400 text-center bg-blue-100 dark:bg-blue-900/30 p-2 rounded">
                  ✓ Horizontal margins never collapse: Full 50px space (20px + 30px)
                </div>
              </div>
            </div>
          </div>
        </ExampleBox>

        <InfoBox type="warning" title="Margin Collapse Gotchas">
          <ul className="space-y-1">
            <li>• Only <strong>vertical margins</strong> collapse (top/bottom), never horizontal</li>
            <li>• Only happens between <strong>block-level</strong> elements</li>
            <li>• <strong>Negative margins</strong> can also collapse (complex calculation)</li>
            <li>• Margins collapse through empty elements</li>
            <li>• <strong>Parent-child</strong> margins can collapse if no padding/border separates them</li>
            <li>• Flexbox and Grid <strong>prevent</strong> margin collapse</li>
          </ul>
        </InfoBox>
      </section>

      {/* Negative Margins */}
      <section>
        <h2 className="text-2xl font-semibold text-zinc-900 dark:text-zinc-100 mb-4">Negative Margins</h2>
        <p className="text-zinc-700 dark:text-zinc-300 mb-4">
          Negative margins pull elements in the opposite direction, causing them to overlap other elements. 
          This is a powerful technique for creative layouts and positioning, but use it carefully to avoid layout issues.
        </p>

        <CodeBlock
          title="Negative Margin Examples"
          code={`/* Pull element up */
.overlap-top {
  margin-top: -20px;
}

/* Pull element left (overlap previous) */
.overlap-left {
  margin-left: -30px;
}

/* Expand element beyond container */
.full-bleed {
  margin-left: -20px;
  margin-right: -20px;
}

/* Overlapping cards effect */
.card {
  margin-left: -40px;
}

.card:first-child {
  margin-left: 0;
}

/* Negative margin for layout */
.row {
  margin-left: -15px;
  margin-right: -15px;
}

.column {
  padding-left: 15px;
  padding-right: 15px;
}`}
        />

        <ExampleBox title="Negative Margin Demonstrations">
          <div className="space-y-6">
            <div>
              <h4 className="font-semibold mb-3 text-zinc-700 dark:text-zinc-300">Overlapping Elements</h4>
              <div className="bg-zinc-100 dark:bg-zinc-800 p-6 rounded">
                <div className="bg-blue-500 text-white p-6 rounded shadow-lg">
                  First Element
                </div>
                <div className="bg-green-500 text-white p-6 rounded shadow-lg" style={{ marginTop: '-20px' }}>
                  Second Element (margin-top: -20px)
                </div>
              </div>
            </div>

            <div>
              <h4 className="font-semibold mb-3 text-zinc-700 dark:text-zinc-300">Overlapping Cards Effect</h4>
              <div className="bg-zinc-100 dark:bg-zinc-800 p-6 rounded overflow-x-auto">
                <div className="flex">
                  <div className="bg-purple-500 text-white p-6 rounded shadow-lg min-w-[200px]">
                    Card 1
                  </div>
                  <div className="bg-pink-500 text-white p-6 rounded shadow-lg min-w-[200px]" style={{ marginLeft: '-40px' }}>
                    Card 2
                  </div>
                  <div className="bg-orange-500 text-white p-6 rounded shadow-lg min-w-[200px]" style={{ marginLeft: '-40px' }}>
                    Card 3
                  </div>
                </div>
              </div>
            </div>

            <div>
              <h4 className="font-semibold mb-3 text-zinc-700 dark:text-zinc-300">Full-Bleed Content</h4>
              <div className="bg-zinc-100 dark:bg-zinc-800 p-6 rounded">
                <div className="bg-gradient-to-r from-blue-500 to-purple-500 text-white p-6 rounded-lg" style={{ marginLeft: '-24px', marginRight: '-24px' }}>
                  This content extends beyond its container using negative margins
                </div>
              </div>
            </div>
          </div>
        </ExampleBox>
      </section>

      {/* Percentage Margins */}
      <section>
        <h2 className="text-2xl font-semibold text-zinc-900 dark:text-zinc-100 mb-4">Percentage Margins</h2>
        <p className="text-zinc-700 dark:text-zinc-300 mb-4">
          Percentage margins are calculated based on the <strong>width of the parent container</strong>, even for top and bottom margins! 
          This can be useful for responsive designs and maintaining aspect ratios.
        </p>

        <CodeBlock
          title="Percentage Margin Examples"
          code={`/* All percentage margins based on parent's WIDTH */
.responsive-margin {
  margin: 5%;  /* 5% of parent's width on all sides */
}

/* Aspect ratio trick */
.aspect-ratio-box {
  width: 100%;
  padding-top: 56.25%;  /* 16:9 ratio */
  position: relative;
}

/* Responsive spacing */
.container {
  margin-left: 10%;
  margin-right: 10%;
}

/* Note: top/bottom percentages also use parent WIDTH */
.vertical-percentage {
  margin-top: 10%;  /* 10% of parent's WIDTH, not height! */
}`}
        />

        <ExampleBox title="Percentage Margin Demo">
          <div className="space-y-4 bg-zinc-100 dark:bg-zinc-800 p-6 rounded">
            <div className="bg-blue-500 text-white p-4 rounded text-center" style={{ margin: '5%' }}>
              margin: 5% (5% of parent width on all sides)
            </div>
            <div className="bg-green-500 text-white p-4 rounded text-center" style={{ marginLeft: '10%', marginRight: '10%' }}>
              margin-left: 10%, margin-right: 10%
            </div>
          </div>
        </ExampleBox>
      </section>

      {/* Practical Examples */}
      <section>
        <h2 className="text-2xl font-semibold text-zinc-900 dark:text-zinc-100 mb-4">Practical Margin Examples</h2>

        <CodeBlock
          title="Real-World Margin Use Cases"
          code={`/* Container with side margins */
.container {
  max-width: 1200px;
  margin: 0 auto;  /* Center container */
  padding: 0 20px; /* Prevent edge touching */
}

/* Card grid spacing */
.card-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 20px;
  margin-bottom: 40px;
}

/* Section spacing */
.section {
  margin-bottom: 60px;
}

.section:last-child {
  margin-bottom: 0;  /* Remove margin from last section */
}

/* Button spacing */
.button-group {
  display: flex;
  gap: 12px;  /* Modern way */
}

/* Legacy button spacing */
.button {
  margin-right: 12px;
}

.button:last-child {
  margin-right: 0;
}

/* Responsive margins */
@media (max-width: 768px) {
  .section {
    margin-bottom: 30px;
  }
}

/* Utility classes */
.m-0 { margin: 0; }
.m-1 { margin: 0.25rem; }
.m-2 { margin: 0.5rem; }
.m-4 { margin: 1rem; }
.m-8 { margin: 2rem; }

.mt-4 { margin-top: 1rem; }
.mb-4 { margin-bottom: 1rem; }
.mx-auto { margin-left: auto; margin-right: auto; }`}
        />

        <ExampleBox title="Practical Layout Examples">
          <div className="space-y-8">
            <div>
              <h4 className="font-semibold mb-3 text-zinc-700 dark:text-zinc-300">Centered Container</h4>
              <div className="bg-gradient-to-r from-blue-500 to-purple-500 p-4 rounded">
                <div className="bg-white dark:bg-zinc-800 p-6 rounded shadow-lg" style={{ maxWidth: '800px', margin: '0 auto' }}>
                  <h3 className="font-semibold text-lg mb-2 dark:text-zinc-100">Centered Content</h3>
                  <p className="text-zinc-600 dark:text-zinc-400">This container is centered using margin: 0 auto with a max-width</p>
                </div>
              </div>
            </div>

            <div>
              <h4 className="font-semibold mb-3 text-zinc-700 dark:text-zinc-300">Section Spacing</h4>
              <div className="space-y-6">
                <div className="bg-blue-100 dark:bg-blue-900/30 p-6 rounded" style={{ marginBottom: '24px' }}>
                  <h3 className="font-semibold dark:text-zinc-100">Section 1</h3>
                  <p className="text-sm text-zinc-600 dark:text-zinc-400">margin-bottom: 24px</p>
                </div>
                <div className="bg-green-100 dark:bg-green-900/30 p-6 rounded" style={{ marginBottom: '24px' }}>
                  <h3 className="font-semibold dark:text-zinc-100">Section 2</h3>
                  <p className="text-sm text-zinc-600 dark:text-zinc-400">margin-bottom: 24px</p>
                </div>
                <div className="bg-purple-100 dark:bg-purple-900/30 p-6 rounded">
                  <h3 className="font-semibold dark:text-zinc-100">Section 3 (Last)</h3>
                  <p className="text-sm text-zinc-600 dark:text-zinc-400">No bottom margin</p>
                </div>
              </div>
            </div>

            <div>
              <h4 className="font-semibold mb-3 text-zinc-700 dark:text-zinc-300">Button Group Spacing</h4>
              <div className="flex flex-wrap gap-3">
                <button className="bg-blue-500 text-white px-6 py-2 rounded-lg hover:bg-blue-600 transition-colors">
                  Primary
                </button>
                <button className="bg-green-500 text-white px-6 py-2 rounded-lg hover:bg-green-600 transition-colors">
                  Success
                </button>
                <button className="bg-zinc-500 text-white px-6 py-2 rounded-lg hover:bg-zinc-600 transition-colors">
                  Cancel
                </button>
              </div>
            </div>
          </div>
        </ExampleBox>
      </section>

      <InfoBox type="success" title="Margin Best Practices">
        <ul className="space-y-2">
          <li>✓ <strong>Use margin: 0 auto for horizontal centering</strong> - Requires a defined width</li>
          <li>✓ <strong>Be aware of margin collapse</strong> - Vertical margins merge, horizontal don't</li>
          <li>✓ <strong>Use consistent spacing scale</strong> - E.g., 4px, 8px, 16px, 24px, 32px, 48px</li>
          <li>✓ <strong>Remove last-child margins</strong> - Prevents unwanted space at container edges</li>
          <li>✓ <strong>Prefer Flexbox/Grid gap</strong> - For consistent spacing between flex/grid items</li>
          <li>✓ <strong>Use negative margins sparingly</strong> - Can break layouts if overused</li>
          <li>✓ <strong>Mobile-first margins</strong> - Smaller margins on mobile, larger on desktop</li>
          <li>✓ <strong>Document complex margin logic</strong> - Especially with negative or percentage margins</li>
        </ul>
      </InfoBox>
    </div>
  );
}
