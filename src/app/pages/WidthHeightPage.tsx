import { CodeBlock } from '../components/CodeBlock';
import { ExampleBox } from '../components/ExampleBox';
import { InfoBox } from '../components/InfoBox';

export function WidthHeightPage() {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-4xl font-bold text-zinc-900 dark:text-zinc-100 mb-4">CSS Width and Height</h1>
        <p className="text-lg text-zinc-600 dark:text-zinc-400">
          Control the dimensions of elements with width, height, and their min/max variants. Master sizing for responsive layouts.
        </p>
      </div>

      <InfoBox type="info" title="Understanding Width & Height">
        Width and height properties control an element's dimensions. They can be set using pixels, percentages, viewport units, or keywords like auto, min-content, max-content, and fit-content. Combined with min/max constraints, they provide powerful responsive control.
      </InfoBox>

      <div className="bg-gradient-to-r from-sky-50 to-blue-50 dark:from-sky-950/30 dark:to-blue-950/30 border border-sky-200 dark:border-sky-800 rounded-xl p-6">
        <h3 className="text-xl font-semibold text-sky-900 dark:text-sky-300 mb-3">Definition</h3>
        <p className="text-zinc-700 dark:text-zinc-300 leading-relaxed">
          <strong className="text-sky-700 dark:text-sky-400">Width and Height properties</strong> define the dimensions of an element's content box (or total box if using border-box). 
          They accept various units including pixels (px), percentages (%), viewport units (vw, vh), and keywords. 
          By default, <strong>width applies to the content area only</strong>, with padding and border adding to the total size unless box-sizing: border-box is used. 
          Height behaves differently than width for percentage values - requiring the parent to have an explicit height.
        </p>
      </div>

      {/* Basic Width & Height */}
      <section>
        <h2 className="text-2xl font-semibold text-zinc-900 dark:text-zinc-100 mb-4">Width & Height Basics</h2>
        <p className="text-zinc-700 dark:text-zinc-300 mb-4">
          Width and height can be specified using absolute units (px, rem, em) or relative units (%, vw, vh). 
          Understanding when to use each is key to creating responsive layouts.
        </p>

        <CodeBlock
          title="Width & Height Syntax"
          code={`/* Fixed dimensions */
.box {
  width: 300px;
  height: 200px;
}

/* Percentage (relative to parent) */
.percent {
  width: 50%;      /* 50% of parent's width */
  height: 100%;    /* 100% of parent's height (parent needs explicit height!) */
}

/* Viewport units (relative to browser window) */
.viewport {
  width: 100vw;    /* 100% of viewport width */
  height: 100vh;   /* 100% of viewport height */
  width: 50vw;     /* 50% of viewport width */
  height: 75vh;    /* 75% of viewport height */
}

/* Relative units */
.relative {
  width: 30rem;    /* 30 * root font size */
  height: 20em;    /* 20 * element's font size */
}

/* Auto (default) */
.auto {
  width: auto;     /* Takes available space or content width */
  height: auto;    /* Based on content height */
}

/* Full width */
.full-width {
  width: 100%;     /* Fill parent container */
}`}
        />

        <ExampleBox title="Width & Height Demonstrations">
          <div className="space-y-6">
            <div>
              <p className="text-sm font-semibold mb-3 text-zinc-700 dark:text-zinc-300">Fixed Dimensions</p>
              <div className="flex flex-wrap gap-4">
                <div className="bg-blue-500 text-white p-4 flex items-center justify-center rounded shadow-md" style={{ width: '200px', height: '100px' }}>
                  <div className="text-center">
                    <div className="font-semibold">200px × 100px</div>
                    <div className="text-xs opacity-80">Fixed size</div>
                  </div>
                </div>
                <div className="bg-green-500 text-white p-4 flex items-center justify-center rounded shadow-md" style={{ width: '150px', height: '150px' }}>
                  <div className="text-center">
                    <div className="font-semibold">150px × 150px</div>
                    <div className="text-xs opacity-80">Square</div>
                  </div>
                </div>
              </div>
            </div>

            <div>
              <p className="text-sm font-semibold mb-3 text-zinc-700 dark:text-zinc-300">Percentage Width</p>
              <div className="space-y-3 bg-zinc-100 dark:bg-zinc-800 p-4 rounded">
                <div className="bg-purple-500 text-white p-4 text-center rounded shadow-md" style={{ width: '100%' }}>
                  width: 100% (full container width)
                </div>
                <div className="bg-orange-500 text-white p-4 text-center rounded shadow-md" style={{ width: '75%' }}>
                  width: 75%
                </div>
                <div className="bg-pink-500 text-white p-4 text-center rounded shadow-md" style={{ width: '50%' }}>
                  width: 50%
                </div>
                <div className="bg-cyan-500 text-white p-4 text-center rounded shadow-md" style={{ width: '33.333%' }}>
                  width: 33.333%
                </div>
              </div>
            </div>

            <div>
              <p className="text-sm font-semibold mb-3 text-zinc-700 dark:text-zinc-300">Viewport Units</p>
              <div className="space-y-3">
                <div className="bg-indigo-500 text-white p-4 text-center rounded shadow-md" style={{ width: '50vw' }}>
                  width: 50vw (50% of viewport width)
                </div>
                <div className="bg-violet-500 text-white p-4 flex items-center justify-center rounded shadow-md" style={{ height: '20vh' }}>
                  height: 20vh (20% of viewport height)
                </div>
              </div>
            </div>
          </div>
        </ExampleBox>

        <InfoBox type="warning" title="Percentage Height Gotcha">
          <p className="mb-2"><strong>Percentage height only works if the parent has an explicit height!</strong></p>
          <ul className="space-y-1 text-sm">
            <li>• If parent has <code className="bg-orange-100 dark:bg-orange-900 px-2 py-1 rounded">height: auto</code> (default), child's % height won't work</li>
            <li>• Parent needs <code className="bg-orange-100 dark:bg-orange-900 px-2 py-1 rounded">height: 100px</code> or <code className="bg-orange-100 dark:bg-orange-900 px-2 py-1 rounded">height: 100vh</code> etc.</li>
            <li>• Alternative: Use <code className="bg-orange-100 dark:bg-orange-900 px-2 py-1 rounded">min-height: 100vh</code> on parent</li>
            <li>• Or use Flexbox/Grid which handle height differently</li>
          </ul>
        </InfoBox>
      </section>

      {/* Max Width & Max Height */}
      <section>
        <h2 className="text-2xl font-semibold text-zinc-900 dark:text-zinc-100 mb-4">Max-Width & Max-Height</h2>
        <p className="text-zinc-700 dark:text-zinc-300 mb-4">
          <code className="bg-zinc-200 dark:bg-zinc-700 px-2 py-1 rounded">max-width</code> and <code className="bg-zinc-200 dark:bg-zinc-700 px-2 py-1 rounded">max-height</code> set 
          the maximum size an element can grow to. They're essential for responsive designs and preventing content from becoming too wide.
        </p>

        <CodeBlock
          title="Max-Width & Max-Height Examples"
          code={`/* Responsive container */
.container {
  width: 100%;          /* Fill available space */
  max-width: 1200px;    /* But never exceed 1200px */
  margin: 0 auto;       /* Center it */
}

/* Responsive image */
.image {
  max-width: 100%;      /* Never overflow container */
  height: auto;         /* Maintain aspect ratio */
}

/* Max height with scroll */
.scrollable {
  max-height: 400px;    /* Limit height */
  overflow-y: auto;     /* Scroll if content exceeds */
}

/* Combined with width */
.flexible {
  width: 90%;
  max-width: 800px;     /* Responsive but capped */
}

/* Max dimensions for modal */
.modal {
  width: 90vw;
  max-width: 600px;
  max-height: 80vh;
  overflow: auto;
}`}
        />

        <ExampleBox title="Max-Width Demonstrations">
          <div className="space-y-6">
            <div>
              <p className="text-sm font-semibold mb-3 text-zinc-700 dark:text-zinc-300">Responsive Container (width: 100%, max-width: 600px)</p>
              <div className="bg-zinc-100 dark:bg-zinc-800 p-4 rounded">
                <div className="bg-blue-500 text-white p-6 text-center rounded shadow-md" style={{ width: '100%', maxWidth: '600px', margin: '0 auto' }}>
                  <div className="font-semibold mb-2">Responsive Box</div>
                  <div className="text-sm opacity-90">Resize your browser - I'll shrink below 600px but never grow beyond it</div>
                </div>
              </div>
            </div>

            <div>
              <p className="text-sm font-semibold mb-3 text-zinc-700 dark:text-zinc-300">Content Cards with Different Max-Widths</p>
              <div className="space-y-4">
                <div className="bg-green-500 text-white p-4 rounded shadow-md" style={{ maxWidth: '400px' }}>
                  <div className="font-semibold mb-1">max-width: 400px</div>
                  <div className="text-sm opacity-90">Narrow content card</div>
                </div>
                <div className="bg-purple-500 text-white p-4 rounded shadow-md" style={{ maxWidth: '700px' }}>
                  <div className="font-semibold mb-1">max-width: 700px</div>
                  <div className="text-sm opacity-90">Medium content card</div>
                </div>
                <div className="bg-orange-500 text-white p-4 rounded shadow-md" style={{ maxWidth: '100%' }}>
                  <div className="font-semibold mb-1">max-width: 100% (no limit)</div>
                  <div className="text-sm opacity-90">Full-width card</div>
                </div>
              </div>
            </div>

            <div>
              <p className="text-sm font-semibold mb-3 text-zinc-700 dark:text-zinc-300">Max-Height with Scroll (max-height: 150px)</p>
              <div className="bg-white dark:bg-zinc-800 border border-zinc-300 dark:border-zinc-600 rounded p-4 overflow-y-auto" style={{ maxHeight: '150px' }}>
                <p className="text-zinc-700 dark:text-zinc-300 mb-2">This content has a max-height of 150px. If the content exceeds that height, it becomes scrollable.</p>
                <p className="text-zinc-700 dark:text-zinc-300 mb-2">Line 2: Lorem ipsum dolor sit amet, consectetur adipiscing elit.</p>
                <p className="text-zinc-700 dark:text-zinc-300 mb-2">Line 3: Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.</p>
                <p className="text-zinc-700 dark:text-zinc-300 mb-2">Line 4: Ut enim ad minim veniam, quis nostrud exercitation ullamco.</p>
                <p className="text-zinc-700 dark:text-zinc-300 mb-2">Line 5: Duis aute irure dolor in reprehenderit in voluptate velit.</p>
                <p className="text-zinc-700 dark:text-zinc-300">Line 6: Scroll to see me!</p>
              </div>
            </div>
          </div>
        </ExampleBox>
      </section>

      {/* Min Width & Min Height */}
      <section>
        <h2 className="text-2xl font-semibold text-zinc-900 dark:text-zinc-100 mb-4">Min-Width & Min-Height</h2>
        <p className="text-zinc-700 dark:text-zinc-300 mb-4">
          <code className="bg-zinc-200 dark:bg-zinc-700 px-2 py-1 rounded">min-width</code> and <code className="bg-zinc-200 dark:bg-zinc-700 px-2 py-1 rounded">min-height</code> set 
          the minimum size an element can shrink to. They prevent elements from becoming too small and ensure readability.
        </p>

        <CodeBlock
          title="Min-Width & Min-Height Examples"
          code={`/* Minimum button width */
.button {
  min-width: 120px;     /* Never smaller than 120px */
  padding: 12px 24px;
}

/* Minimum card height */
.card {
  min-height: 200px;    /* At least 200px tall */
}

/* Full viewport height */
.full-page {
  min-height: 100vh;    /* At least full viewport height */
}

/* Flexible with constraints */
.flexible-box {
  width: 50%;
  min-width: 300px;     /* Won't shrink below 300px */
  max-width: 800px;     /* Won't grow beyond 800px */
}

/* Content-based with minimum */
.auto-with-min {
  width: auto;          /* Fits content */
  min-width: 200px;     /* But at least 200px */
}`}
        />

        <ExampleBox title="Min-Width & Min-Height Demonstrations">
          <div className="space-y-6">
            <div>
              <p className="text-sm font-semibold mb-3 text-zinc-700 dark:text-zinc-300">Buttons with min-width: 120px</p>
              <div className="flex flex-wrap gap-3">
                <button className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600 transition-colors" style={{ minWidth: '120px' }}>
                  OK
                </button>
                <button className="bg-green-500 text-white px-4 py-2 rounded hover:bg-green-600 transition-colors" style={{ minWidth: '120px' }}>
                  Submit
                </button>
                <button className="bg-purple-500 text-white px-4 py-2 rounded hover:bg-purple-600 transition-colors" style={{ minWidth: '120px' }}>
                  Long Button Text
                </button>
              </div>
              <p className="text-xs text-zinc-600 dark:text-zinc-400 mt-2">All buttons maintain minimum 120px width for consistency</p>
            </div>

            <div>
              <p className="text-sm font-semibold mb-3 text-zinc-700 dark:text-zinc-300">Cards with min-height: 200px</p>
              <div className="grid md:grid-cols-3 gap-4">
                <div className="bg-white dark:bg-zinc-800 border border-zinc-300 dark:border-zinc-600 rounded-lg p-6 shadow-md" style={{ minHeight: '200px' }}>
                  <h3 className="font-semibold mb-2 dark:text-zinc-100">Short Content</h3>
                  <p className="text-sm text-zinc-600 dark:text-zinc-400">Still 200px tall</p>
                </div>
                <div className="bg-white dark:bg-zinc-800 border border-zinc-300 dark:border-zinc-600 rounded-lg p-6 shadow-md" style={{ minHeight: '200px' }}>
                  <h3 className="font-semibold mb-2 dark:text-zinc-100">Medium Content</h3>
                  <p className="text-sm text-zinc-600 dark:text-zinc-400">This card has more content but still respects the minimum height of 200 pixels.</p>
                </div>
                <div className="bg-white dark:bg-zinc-800 border border-zinc-300 dark:border-zinc-600 rounded-lg p-6 shadow-md" style={{ minHeight: '200px' }}>
                  <h3 className="font-semibold mb-2 dark:text-zinc-100">Long Content</h3>
                  <p className="text-sm text-zinc-600 dark:text-zinc-400">This card has even more content which causes it to grow beyond the minimum height. The minimum height ensures consistency for cards with less content while allowing taller cards when needed.</p>
                </div>
              </div>
            </div>

            <div>
              <p className="text-sm font-semibold mb-3 text-zinc-700 dark:text-zinc-300">Responsive with Constraints (width: 50%, min-width: 300px, max-width: 600px)</p>
              <div className="bg-gradient-to-r from-pink-500 to-purple-500 text-white p-6 rounded-lg shadow-lg text-center" style={{ width: '50%', minWidth: '300px', maxWidth: '600px', margin: '0 auto' }}>
                <div className="font-semibold mb-2">Flexible Width with Limits</div>
                <div className="text-sm opacity-90">I'm 50% wide, but never smaller than 300px or larger than 600px</div>
              </div>
            </div>
          </div>
        </ExampleBox>
      </section>

      {/* Intrinsic Sizing */}
      <section>
        <h2 className="text-2xl font-semibold text-zinc-900 dark:text-zinc-100 mb-4">Intrinsic Sizing Keywords</h2>
        <p className="text-zinc-700 dark:text-zinc-300 mb-4">
          Modern CSS provides intrinsic sizing keywords that automatically calculate dimensions based on content: 
          <code className="bg-zinc-200 dark:bg-zinc-700 px-2 py-1 rounded mx-1">min-content</code>, 
          <code className="bg-zinc-200 dark:bg-zinc-700 px-2 py-1 rounded mx-1">max-content</code>, and 
          <code className="bg-zinc-200 dark:bg-zinc-700 px-2 py-1 rounded mx-1">fit-content</code>.
        </p>

        <CodeBlock
          title="Intrinsic Sizing Keywords"
          code={`/* min-content - smallest size that fits content without overflow */
.min-content {
  width: min-content;  /* As narrow as possible without breaking words */
}

/* max-content - ideal size for content (no wrapping) */
.max-content {
  width: max-content;  /* As wide as content needs (no line breaks) */
}

/* fit-content - use available space but don't exceed max-content */
.fit-content {
  width: fit-content;           /* Smart sizing */
  width: fit-content(500px);    /* Capped at 500px */
}

/* Practical use cases */
.button {
  width: fit-content;  /* Button size fits text exactly */
  padding: 12px 24px;
}

.table-cell {
  width: max-content;  /* Column as wide as longest content */
}

.badge {
  width: fit-content;  /* Badge fits text snugly */
  padding: 4px 12px;
}`}
        />

        <ExampleBox title="Intrinsic Sizing Demonstrations">
          <div className="space-y-6 bg-zinc-100 dark:bg-zinc-800 p-6 rounded">
            <div>
              <p className="text-sm font-semibold mb-3 text-zinc-700 dark:text-zinc-300">width: min-content</p>
              <div className="bg-blue-500 text-white p-4 rounded shadow-md inline-block" style={{ width: 'min-content' }}>
                This text wraps to the narrowest possible width
              </div>
            </div>

            <div>
              <p className="text-sm font-semibold mb-3 text-zinc-700 dark:text-zinc-300">width: max-content</p>
              <div className="bg-green-500 text-white p-4 rounded shadow-md inline-block" style={{ width: 'max-content' }}>
                This text stays on one line at its maximum content width
              </div>
            </div>

            <div>
              <p className="text-sm font-semibold mb-3 text-zinc-700 dark:text-zinc-300">width: fit-content</p>
              <div className="bg-purple-500 text-white p-4 rounded shadow-md inline-block" style={{ width: 'fit-content' }}>
                This fits content smartly
              </div>
            </div>

            <div>
              <p className="text-sm font-semibold mb-3 text-zinc-700 dark:text-zinc-300">Practical Examples</p>
              <div className="space-y-3">
                <button className="bg-orange-500 text-white px-6 py-3 rounded-lg hover:bg-orange-600 transition-colors" style={{ width: 'fit-content' }}>
                  Button with fit-content
                </button>
                <div className="flex gap-2">
                  <span className="bg-blue-600 text-white px-3 py-1 rounded-full text-sm" style={{ width: 'fit-content' }}>Badge 1</span>
                  <span className="bg-green-600 text-white px-3 py-1 rounded-full text-sm" style={{ width: 'fit-content' }}>Longer Badge 2</span>
                  <span className="bg-purple-600 text-white px-3 py-1 rounded-full text-sm" style={{ width: 'fit-content' }}>Short</span>
                </div>
              </div>
            </div>
          </div>
        </ExampleBox>
      </section>

      {/* Practical Examples */}
      <section>
        <h2 className="text-2xl font-semibold text-zinc-900 dark:text-zinc-100 mb-4">Practical Width & Height Examples</h2>

        <CodeBlock
          title="Real-World Sizing Patterns"
          code={`/* Centered container */
.container {
  width: 100%;
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 20px;
}

/* Responsive image */
.responsive-image {
  max-width: 100%;
  height: auto;          /* Maintains aspect ratio */
}

/* Full-height section */
.hero {
  min-height: 100vh;     /* At least full viewport */
  display: flex;
  align-items: center;
}

/* Modal */
.modal {
  width: 90vw;
  max-width: 600px;
  max-height: 90vh;
  overflow: auto;
}

/* Sidebar */
.sidebar {
  width: 300px;
  min-height: 100vh;
}

/* Grid item */
.grid-item {
  width: 100%;
  aspect-ratio: 1 / 1;   /* Square */
}

/* Flexible columns */
.column {
  width: 100%;
  max-width: 400px;
}

@media (min-width: 768px) {
  .column {
    width: 50%;
  }
}

/* Button sizing */
.button {
  min-width: 120px;
  height: 44px;          /* Touch-friendly */
  padding: 0 24px;
}

/* Card dimensions */
.card {
  width: 100%;
  min-height: 300px;
  max-width: 500px;
}`}
        />

        <ExampleBox title="Common Layout Patterns">
          <div className="space-y-8">
            <div>
              <h4 className="font-semibold mb-4 text-zinc-700 dark:text-zinc-300">Centered Container</h4>
              <div className="bg-gradient-to-r from-blue-500 to-purple-500 p-6 rounded">
                <div className="bg-white dark:bg-zinc-800 p-6 rounded shadow-lg" style={{ maxWidth: '900px', margin: '0 auto' }}>
                  <h3 className="font-semibold text-lg mb-2 dark:text-zinc-100">Centered Content</h3>
                  <p className="text-zinc-600 dark:text-zinc-400">width: 100%, max-width: 900px, margin: 0 auto</p>
                </div>
              </div>
            </div>

            <div>
              <h4 className="font-semibold mb-4 text-zinc-700 dark:text-zinc-300">Responsive Grid (min-width for columns)</h4>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {[1, 2, 3].map((i) => (
                  <div key={i} className="bg-white dark:bg-zinc-800 border border-zinc-300 dark:border-zinc-600 rounded-lg p-6 shadow-md" style={{ minHeight: '200px' }}>
                    <h3 className="font-semibold mb-2 dark:text-zinc-100">Column {i}</h3>
                    <p className="text-sm text-zinc-600 dark:text-zinc-400">min-height: 200px ensures equal heights</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </ExampleBox>
      </section>

      <InfoBox type="success" title="Width & Height Best Practices">
        <ul className="space-y-2">
          <li>✓ <strong>Use max-width: 100% for images</strong> - Prevents overflow on small screens</li>
          <li>✓ <strong>Combine width: 100% with max-width</strong> - Creates responsive containers</li>
          <li>✓ <strong>Use min-height: 100vh for full-page sections</strong> - Ensures full viewport coverage</li>
          <li>✓ <strong>Avoid fixed heights when possible</strong> - Let content determine height</li>
          <li>✓ <strong>Use min-width for buttons</strong> - Ensures consistent button sizes</li>
          <li>✓ <strong>Prefer box-sizing: border-box</strong> - Makes width/height calculations intuitive</li>
          <li>✓ <strong>Use viewport units (vw, vh) sparingly</strong> - Can cause horizontal scroll on mobile</li>
          <li>✓ <strong>Percentage height needs parent height</strong> - Or use flexbox/grid instead</li>
        </ul>
      </InfoBox>
    </div>
  );
}
