import { CodeBlock } from '../components/CodeBlock';
import { ExampleBox } from '../components/ExampleBox';
import { InfoBox } from '../components/InfoBox';

export function FloatPage() {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-4xl font-bold text-zinc-900 dark:text-zinc-100 mb-4">CSS Float and Clear</h1>
        <p className="text-lg text-zinc-600 dark:text-zinc-400">
          Float elements to wrap text around them, and use clear to control layout flow. Essential for text wrapping and legacy layouts.
        </p>
      </div>

      <InfoBox type="info" title="Float & Clear Overview">
        Float was originally designed for wrapping text around images (like magazine layouts). It removes elements from normal document flow, allowing content to flow around them. The clear property prevents elements from appearing next to floated elements. While modern layouts use Flexbox and Grid, float is still valuable for text wrapping.
      </InfoBox>

      <div className="bg-gradient-to-r from-amber-50 to-yellow-50 dark:from-amber-950/30 dark:to-yellow-950/30 border border-amber-200 dark:border-amber-800 rounded-xl p-6">
        <h3 className="text-xl font-semibold text-amber-900 dark:text-amber-300 mb-3">Definition</h3>
        <p className="text-zinc-700 dark:text-zinc-300 leading-relaxed">
          <strong className="text-amber-700 dark:text-amber-400">Float</strong> removes an element from normal document flow and pushes it to the left or right,
          allowing content to wrap around it. Floated elements are positioned as far left/right as possible within their container.
          <strong>Clear</strong> prevents elements from appearing beside floated elements, forcing them below floats instead.
          Common values: <code>float: left | right | none</code> and <code>clear: left | right | both | none</code>.
          The clearfix hack solves container collapse issues when children are floated.
        </p>
      </div>

      <section>
        <h2 className="text-2xl font-semibold text-zinc-900 dark:text-zinc-100 mb-4">Float Property</h2>
        <p className="text-zinc-700 dark:text-zinc-300 mb-4">
          The float property positions an element to the left or right, allowing text and inline elements to wrap around it.
        </p>

        <CodeBlock
          title="Float Values"
          code={`/* Float to the left */
.float-left {
  float: left;
  margin-right: 16px; /* Add spacing */
  margin-bottom: 16px;
}

/* Float to the right */
.float-right {
  float: right;
  margin-left: 16px; /* Add spacing */
  margin-bottom: 16px;
}

/* Remove float */
.float-none {
  float: none; /* Default value */
}

/* Inline float (old technique) */
.inline-start {
  float: inline-start; /* Left in LTR, right in RTL */
}

.inline-end {
  float: inline-end; /* Right in LTR, left in RTL */
}

/* Common pattern: floating images */
img.article-image {
  float: left;
  max-width: 300px;
  margin: 0 20px 20px 0;
  border-radius: 8px;
}`}
        />

        <ExampleBox title="Float Left - Text Wrapping">
          <div className="bg-zinc-100 dark:bg-zinc-800 p-6 rounded-lg">
            <div className="float-left w-40 h-40 bg-blue-500 text-white flex items-center justify-center mr-4 mb-4 rounded-lg font-bold shadow-lg">
              Floated Left
            </div>
            <p className="text-zinc-700 dark:text-zinc-300 leading-relaxed">
              This text wraps around the floated element. When an element is floated left, it moves to the left side of its container, 
              and subsequent content flows around its right side. Lorem ipsum dolor sit amet, consectetur adipiscing elit. 
              Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud 
              exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit 
              in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, 
              sunt in culpa qui officia deserunt mollit anim id est laborum.
            </p>
          </div>
        </ExampleBox>

        <ExampleBox title="Float Right - Text Wrapping">
          <div className="bg-zinc-100 dark:bg-zinc-800 p-6 rounded-lg">
            <div className="float-right w-40 h-40 bg-green-500 text-white flex items-center justify-center ml-4 mb-4 rounded-lg font-bold shadow-lg">
              Floated Right
            </div>
            <p className="text-zinc-700 dark:text-zinc-300 leading-relaxed">
              This text wraps around the element floated to the right. The floated element moves to the right side of its container, 
              and content flows around its left side. Lorem ipsum dolor sit amet, consectetur adipiscing elit. 
              Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud 
              exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit 
              in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident.
            </p>
          </div>
        </ExampleBox>

        <ExampleBox title="Multiple Floats - Side by Side">
          <div className="bg-zinc-100 dark:bg-zinc-800 p-6 rounded-lg">
            <div className="float-left w-32 h-32 bg-purple-500 text-white flex items-center justify-center m-2 rounded-lg font-bold">
              Box 1
            </div>
            <div className="float-left w-32 h-32 bg-pink-500 text-white flex items-center justify-center m-2 rounded-lg font-bold">
              Box 2
            </div>
            <div className="float-left w-32 h-32 bg-orange-500 text-white flex items-center justify-center m-2 rounded-lg font-bold">
              Box 3
            </div>
            <div className="clear-both"></div>
            <p className="text-zinc-700 dark:text-zinc-300 mt-4">
              Multiple elements floated in the same direction sit side by side (if there's space).
            </p>
          </div>
        </ExampleBox>
      </section>

      <section>
        <h2 className="text-2xl font-semibold text-zinc-900 dark:text-zinc-100 mb-4">Clear Property</h2>
        <p className="text-zinc-700 dark:text-zinc-300 mb-4">
          Clear prevents elements from appearing next to floated elements, forcing them to appear below instead.
        </p>

        <CodeBlock
          title="Clear Values"
          code={`/* Clear floats on the left */
.clear-left {
  clear: left;
  /* Element won't sit next to left-floated elements */
}

/* Clear floats on the right */
.clear-right {
  clear: right;
  /* Element won't sit next to right-floated elements */
}

/* Clear both sides (most common) */
.clear-both {
  clear: both;
  /* Element won't sit next to any floated elements */
}

/* No clearing (default) */
.clear-none {
  clear: none;
}

/* Common usage */
.section-divider {
  clear: both;
  margin-top: 20px;
  /* Ensures section starts below all floats */
}`}
        />

        <ExampleBox title="Clear: left">
          <div className="bg-zinc-100 dark:bg-zinc-800 p-6 rounded-lg">
            <div className="float-left w-28 h-28 bg-blue-500 text-white flex items-center justify-center m-2 rounded-lg font-bold text-sm text-center">
              Float Left
            </div>
            <div className="float-right w-28 h-28 bg-green-500 text-white flex items-center justify-center m-2 rounded-lg font-bold text-sm text-center">
              Float Right
            </div>
            <div className="clear-left bg-purple-500 text-white p-4 mt-2 rounded-lg font-semibold">
              clear: left - Clears left float only
            </div>
            <div className="clear-both"></div>
            <p className="text-xs text-zinc-600 dark:text-zinc-400 mt-4">
              Notice: Element with clear: left appears below left float but may sit next to right float
            </p>
          </div>
        </ExampleBox>

        <ExampleBox title="Clear: both (Most Common)">
          <div className="bg-zinc-100 dark:bg-zinc-800 p-6 rounded-lg">
            <div className="float-left w-28 h-28 bg-blue-500 text-white flex items-center justify-center m-2 rounded-lg font-bold text-sm">
              Float 1
            </div>
            <div className="float-left w-28 h-28 bg-green-500 text-white flex items-center justify-center m-2 rounded-lg font-bold text-sm">
              Float 2
            </div>
            <div className="float-left w-28 h-28 bg-orange-500 text-white flex items-center justify-center m-2 rounded-lg font-bold text-sm">
              Float 3
            </div>
            <div className="clear-both bg-purple-600 text-white p-4 mt-2 rounded-lg font-semibold">
              clear: both - Appears below ALL floats
            </div>
            <div className="clear-both"></div>
            <p className="text-xs text-zinc-600 dark:text-zinc-400 mt-4">
              Most common: clear: both ensures element appears below all floated elements
            </p>
          </div>
        </ExampleBox>
      </section>

      <section>
        <h2 className="text-2xl font-semibold text-zinc-900 dark:text-zinc-100 mb-4">The Clearfix Hack</h2>
        <p className="text-zinc-700 dark:text-zinc-300 mb-4">
          When all children are floated, the parent container collapses to zero height. The clearfix hack fixes this.
        </p>

        <CodeBlock
          title="Clearfix Solutions"
          code={`/* Problem: Container collapse */
.container {
  background: lightblue;
  padding: 10px;
}

.box {
  float: left;
  /* Container height becomes 0! */
}

/* Solution 1: Classic Clearfix (most compatible) */
.clearfix::after {
  content: "";
  display: table;
  clear: both;
}

/* Solution 2: Modern Clearfix */
.clearfix::after {
  content: "";
  display: block;
  clear: both;
}

/* Solution 3: Overflow method */
.container {
  overflow: auto; /* or overflow: hidden */
  /* Simple but can cause scrollbars */
}

/* Solution 4: Modern - use display: flow-root */
.container {
  display: flow-root;
  /* Cleanest modern solution, no pseudo-element needed */
}

/* Usage */
<div class="clearfix">
  <div class="float-left">Content</div>
  <div class="float-left">Content</div>
</div>`}
        />

        <ExampleBox title="Container Collapse Problem">
          <div className="space-y-6">
            <div>
              <p className="text-sm font-semibold mb-3 text-zinc-700 dark:text-zinc-300">❌ Without Clearfix (Container collapses)</p>
              <div className="bg-red-100 dark:bg-red-950/30 border-2 border-red-300 dark:border-red-800 p-4 rounded-lg">
                <div className="float-left w-24 h-24 bg-blue-500 text-white flex items-center justify-center m-2 rounded font-bold text-sm">
                  Float
                </div>
                <div className="float-left w-24 h-24 bg-green-500 text-white flex items-center justify-center m-2 rounded font-bold text-sm">
                  Float
                </div>
                {/* No clearfix - floats escape */}
              </div>
              <p className="text-xs text-red-600 dark:text-red-400 mt-2">
                Red border shows collapsed container - it doesn't wrap around floated children!
              </p>
            </div>

            <div>
              <p className="text-sm font-semibold mb-3 text-zinc-700 dark:text-zinc-300">✅ With Clearfix (Container wraps properly)</p>
              <div className="bg-green-100 dark:bg-green-950/30 border-2 border-green-300 dark:border-green-800 p-4 rounded-lg after:content-[''] after:display-block after:clear-both">
                <div className="float-left w-24 h-24 bg-blue-500 text-white flex items-center justify-center m-2 rounded font-bold text-sm">
                  Float
                </div>
                <div className="float-left w-24 h-24 bg-green-500 text-white flex items-center justify-center m-2 rounded font-bold text-sm">
                  Float
                </div>
              </div>
              <p className="text-xs text-green-600 dark:text-green-400 mt-2">
                Green border shows container properly contains its floated children!
              </p>
            </div>

            <div>
              <p className="text-sm font-semibold mb-3 text-zinc-700 dark:text-zinc-300">✅ Modern Solution: display: flow-root</p>
              <div className="bg-blue-100 dark:bg-blue-950/30 border-2 border-blue-300 dark:border-blue-800 p-4 rounded-lg" style={{ display: 'flow-root' }}>
                <div className="float-left w-24 h-24 bg-purple-500 text-white flex items-center justify-center m-2 rounded font-bold text-sm">
                  Float
                </div>
                <div className="float-left w-24 h-24 bg-pink-500 text-white flex items-center justify-center m-2 rounded font-bold text-sm">
                  Float
                </div>
              </div>
              <p className="text-xs text-blue-600 dark:text-blue-400 mt-2">
                No clearfix needed - display: flow-root automatically contains floats!
              </p>
            </div>
          </div>
        </ExampleBox>
      </section>

      <section>
        <h2 className="text-2xl font-semibold text-zinc-900 dark:text-zinc-100 mb-4">Practical Float Examples</h2>

        <ExampleBox title="Real-World Float Patterns">
          <div className="space-y-8">
            {/* Article with Image */}
            <div>
              <h4 className="font-semibold mb-4 text-zinc-700 dark:text-zinc-300">Article with Floated Image</h4>
              <div className="bg-white dark:bg-zinc-900 p-6 rounded-lg border border-zinc-200 dark:border-zinc-700">
                <div className="float-left w-48 h-32 bg-gradient-to-br from-blue-400 to-blue-600 mr-6 mb-4 rounded-lg flex items-center justify-center text-white font-bold shadow-lg">
                  Article Image
                </div>
                <h3 className="text-xl font-bold mb-3 dark:text-zinc-100">Article Title Goes Here</h3>
                <p className="text-zinc-700 dark:text-zinc-300 leading-relaxed mb-3">
                  Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. 
                  Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.
                </p>
                <p className="text-zinc-700 dark:text-zinc-300 leading-relaxed">
                  Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. 
                  Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.
                </p>
                <div className="clear-both"></div>
              </div>
            </div>

            {/* Pull Quote */}
            <div>
              <h4 className="font-semibold mb-4 text-zinc-700 dark:text-zinc-300">Pull Quote (Floated)</h4>
              <div className="bg-white dark:bg-zinc-900 p-6 rounded-lg border border-zinc-200 dark:border-zinc-700">
                <blockquote className="float-right w-64 bg-blue-50 dark:bg-blue-950/30 border-l-4 border-blue-500 p-4 ml-6 mb-4 italic">
                  <p className="text-blue-900 dark:text-blue-300 font-semibold">"This is a pull quote that stands out from the main text."</p>
                  <cite className="text-sm text-blue-700 dark:text-blue-400 not-italic">— Author Name</cite>
                </blockquote>
                <p className="text-zinc-700 dark:text-zinc-300 leading-relaxed mb-3">
                  Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. 
                  Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.
                </p>
                <p className="text-zinc-700 dark:text-zinc-300 leading-relaxed mb-3">
                  Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. 
                  Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.
                </p>
                <p className="text-zinc-700 dark:text-zinc-300 leading-relaxed">
                  Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium.
                </p>
                <div className="clear-both"></div>
              </div>
            </div>

            {/* Multi-Column with Floats (Old Technique) */}
            <div>
              <h4 className="font-semibold mb-4 text-zinc-700 dark:text-zinc-300">Multi-Column Layout (Legacy Float Technique)</h4>
              <div className="bg-zinc-100 dark:bg-zinc-800 p-6 rounded-lg after:content-[''] after:display-block after:clear-both">
                <div className="float-left w-1/3 pr-4">
                  <div className="bg-white dark:bg-zinc-900 p-4 rounded-lg border border-zinc-200 dark:border-zinc-700">
                    <h5 className="font-semibold mb-2 dark:text-zinc-100">Column 1</h5>
                    <p className="text-sm text-zinc-600 dark:text-zinc-400">Content for first column</p>
                  </div>
                </div>
                <div className="float-left w-1/3 px-2">
                  <div className="bg-white dark:bg-zinc-900 p-4 rounded-lg border border-zinc-200 dark:border-zinc-700">
                    <h5 className="font-semibold mb-2 dark:text-zinc-100">Column 2</h5>
                    <p className="text-sm text-zinc-600 dark:text-zinc-400">Content for second column</p>
                  </div>
                </div>
                <div className="float-left w-1/3 pl-4">
                  <div className="bg-white dark:bg-zinc-900 p-4 rounded-lg border border-zinc-200 dark:border-zinc-700">
                    <h5 className="font-semibold mb-2 dark:text-zinc-100">Column 3</h5>
                    <p className="text-sm text-zinc-600 dark:text-zinc-400">Content for third column</p>
                  </div>
                </div>
              </div>
              <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-2">
                ⚠️ This works but Flexbox/Grid is better for layouts
              </p>
            </div>
          </div>
        </ExampleBox>
      </section>

      <section>
        <h2 className="text-2xl font-semibold text-zinc-900 dark:text-zinc-100 mb-4">Common Float Issues & Solutions</h2>

        <div className="space-y-4">
          <div className="bg-red-50 dark:bg-red-950/30 border border-red-200 dark:border-red-800 rounded-lg p-6">
            <h4 className="font-semibold text-red-900 dark:text-red-300 mb-3">❌ Problem 1: Parent Collapse</h4>
            <p className="text-zinc-700 dark:text-zinc-300 mb-2"><strong>Issue:</strong> Container height becomes 0 when all children are floated</p>
            <p className="text-zinc-700 dark:text-zinc-300"><strong>Solution:</strong> Add clearfix or use <code className="bg-red-100 dark:bg-red-900 px-2 py-1 rounded text-sm">display: flow-root</code></p>
          </div>

          <div className="bg-red-50 dark:bg-red-950/30 border border-red-200 dark:border-red-800 rounded-lg p-6">
            <h4 className="font-semibold text-red-900 dark:text-red-300 mb-3">❌ Problem 2: Overlapping Elements</h4>
            <p className="text-zinc-700 dark:text-zinc-300 mb-2"><strong>Issue:</strong> Floated elements overlap non-floated elements</p>
            <p className="text-zinc-700 dark:text-zinc-300"><strong>Solution:</strong> Use <code className="bg-red-100 dark:bg-red-900 px-2 py-1 rounded text-sm">clear: both</code> or add margin</p>
          </div>

          <div className="bg-red-50 dark:bg-red-950/30 border border-red-200 dark:border-red-800 rounded-lg p-6">
            <h4 className="font-semibold text-red-900 dark:text-red-300 mb-3">❌ Problem 3: Float Drops to Next Line</h4>
            <p className="text-zinc-700 dark:text-zinc-300 mb-2"><strong>Issue:</strong> Floated elements don't fit and wrap to next line</p>
            <p className="text-zinc-700 dark:text-zinc-300"><strong>Solution:</strong> Reduce widths, check margins/padding, ensure parent is wide enough</p>
          </div>

          <div className="bg-red-50 dark:bg-red-950/30 border border-red-200 dark:border-red-800 rounded-lg p-6">
            <h4 className="font-semibold text-red-900 dark:text-red-300 mb-3">❌ Problem 4: Text Doesn't Wrap Properly</h4>
            <p className="text-zinc-700 dark:text-zinc-300 mb-2"><strong>Issue:</strong> Text overlaps floated element or doesn't wrap</p>
            <p className="text-zinc-700 dark:text-zinc-300"><strong>Solution:</strong> Add margin to floated element, ensure it's not positioned absolute</p>
          </div>
        </div>
      </section>

      <section>
        <h2 className="text-2xl font-semibold text-zinc-900 dark:text-zinc-100 mb-4">When to Use Float vs Modern Layouts</h2>

        <div className="grid md:grid-cols-2 gap-6">
          <div className="bg-green-50 dark:bg-green-950/30 border border-green-200 dark:border-green-800 rounded-lg p-6">
            <h4 className="font-semibold text-green-900 dark:text-green-300 mb-3">✅ Still Use Float For:</h4>
            <ul className="space-y-2 text-zinc-700 dark:text-zinc-300 text-sm">
              <li>• <strong>Text wrapping around images</strong> - Float's original purpose</li>
              <li>• <strong>Pull quotes in articles</strong> - Floating text callouts</li>
              <li>• <strong>Magazine-style layouts</strong> - Flowing text around elements</li>
              <li>• <strong>Legacy browser support</strong> - When IE compatibility needed</li>
            </ul>
          </div>

          <div className="bg-blue-50 dark:bg-blue-950/30 border border-blue-200 dark:border-blue-800 rounded-lg p-6">
            <h4 className="font-semibold text-blue-900 dark:text-blue-300 mb-3">✨ Use Modern Layouts For:</h4>
            <ul className="space-y-2 text-zinc-700 dark:text-zinc-300 text-sm">
              <li>• <strong>Page layouts</strong> - Use CSS Grid</li>
              <li>• <strong>Component layouts</strong> - Use Flexbox</li>
              <li>• <strong>Navigation menus</strong> - Use Flexbox</li>
              <li>• <strong>Card grids</strong> - Use Grid or Flexbox</li>
              <li>• <strong>Responsive designs</strong> - Grid and Flexbox are easier</li>
            </ul>
          </div>
        </div>
      </section>

      <InfoBox type="warning" title="Modern Alternatives to Float">
        While float is still used for text wrapping, modern CSS provides better solutions for layouts:
        <ul className="mt-3 space-y-2">
          <li>• <strong>Flexbox</strong> - For one-dimensional layouts (rows or columns)</li>
          <li>• <strong>CSS Grid</strong> - For two-dimensional layouts (rows AND columns)</li>
          <li>• <strong>display: flow-root</strong> - Better than clearfix for containing floats</li>
          <li>• <strong>shape-outside</strong> - Advanced text wrapping around custom shapes</li>
        </ul>
      </InfoBox>

      <InfoBox type="success" title="Float & Clear Best Practices">
        <ul className="space-y-2">
          <li>✓ <strong>Add margin to floated elements</strong> - Prevent text from touching edge (16px recommended)</li>
          <li>✓ <strong>Use clearfix on parent containers</strong> - Prevent collapse when children are floated</li>
          <li>✓ <strong>Prefer display: flow-root</strong> - Modern clearfix alternative</li>
          <li>✓ <strong>Use clear: both after floats</strong> - Ensure next content appears below</li>
          <li>✓ <strong>Specify width on floats</strong> - Prevents unexpected behavior</li>
          <li>✓ <strong>Consider modern alternatives</strong> - Flexbox and Grid are easier for layouts</li>
          <li>✓ <strong>Float for text wrapping only</strong> - Use it for its original purpose: magazine-style text flow</li>
          <li>✓ <strong>Test thoroughly</strong> - Floats can behave unexpectedly in complex layouts</li>
        </ul>
      </InfoBox>
    </div>
  );
}
