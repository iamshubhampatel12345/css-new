import { CodeBlock } from '../components/CodeBlock';
import { ExampleBox } from '../components/ExampleBox';
import { InfoBox } from '../components/InfoBox';

export function DisplayPage() {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-4xl font-bold text-zinc-900 dark:text-zinc-100 mb-4">CSS Display</h1>
        <p className="text-lg text-zinc-600 dark:text-zinc-400">
          Control how elements are displayed, their box behavior, and whether they participate in the document flow.
        </p>
      </div>

      <InfoBox type="info" title="Display Property Overview">
        The display property is one of the most important CSS properties. It controls whether an element is treated as a block, inline, flex container, grid container, or completely hidden. Understanding display is fundamental to CSS layout.
      </InfoBox>

      <div className="bg-gradient-to-r from-blue-50 to-indigo-50 dark:from-blue-950/30 dark:to-indigo-950/30 border border-blue-200 dark:border-blue-800 rounded-xl p-6">
        <h3 className="text-xl font-semibold text-blue-900 dark:text-blue-300 mb-3">Definition</h3>
        <p className="text-zinc-700 dark:text-zinc-300 leading-relaxed">
          <strong className="text-blue-700 dark:text-blue-400">The display property</strong> sets an element's inner and outer display type.
          The <strong>outer display type</strong> determines how the element participates in flow layout (block vs inline).
          The <strong>inner display type</strong> determines how children are laid out (flex, grid, or normal flow).
          Common values include block, inline, inline-block, flex, grid, and none.
        </p>
      </div>

      {/* Block Display */}
      <section>
        <h2 className="text-2xl font-semibold text-zinc-900 dark:text-zinc-100 mb-4">Block Display</h2>
        <p className="text-zinc-700 dark:text-zinc-300 mb-4">
          Block-level elements take up the full width available, start on a new line, and stack vertically.
        </p>

        <CodeBlock
          title="Block Display Properties"
          code={`/* Block-level elements */
div, p, h1-h6, section, article, header, footer {
  display: block;  /* Default for these elements */
}

/* Block characteristics */
.block {
  display: block;
  width: 100%;      /* Takes full width by default */
  /* Starts on a new line */
  /* Can set width and height */
  /* Respects margin, padding, border */
}`}
        />

        <ExampleBox title="Block Display Demo">
          <div className="space-y-4 bg-zinc-100 dark:bg-zinc-800 p-4 rounded">
            <div className="bg-blue-500 text-white p-4 rounded">
              <strong>Block Element 1</strong> - Full width, new line
            </div>
            <div className="bg-green-500 text-white p-4 rounded w-1/2">
              <strong>Block Element 2</strong> - Can set custom width (50%)
            </div>
            <div className="bg-purple-500 text-white p-4 rounded">
              <strong>Block Element 3</strong> - Stacks vertically
            </div>
          </div>
          <p className="text-sm text-zinc-600 dark:text-zinc-400 mt-2">
            Each block element starts on a new line and takes up the full available width (unless width is set).
          </p>
        </ExampleBox>
      </section>

      {/* Inline Display */}
      <section>
        <h2 className="text-2xl font-semibold text-zinc-900 dark:text-zinc-100 mb-4">Inline Display</h2>
        <p className="text-zinc-700 dark:text-zinc-300 mb-4">
          Inline elements flow within text, only take up as much width as needed, and <strong>don't respect width/height properties</strong>.
        </p>

        <CodeBlock
          title="Inline Display Properties"
          code={`/* Inline elements */
span, a, strong, em, img {
  display: inline;  /* Default for these elements */
}

/* Inline characteristics */
.inline {
  display: inline;
  /* Only takes width of content */
  /* Does NOT start on new line */
  /* Width and height are IGNORED */
  /* Vertical margin/padding partially ignored */
  /* Horizontal margin/padding work normally */
}`}
        />

        <ExampleBox title="Inline Display Demo">
          <div className="bg-zinc-100 dark:bg-zinc-800 p-4 rounded">
            <p className="dark:text-zinc-100 mb-4">
              This is a paragraph with{' '}
              <span className="bg-blue-500 text-white px-2 py-1">inline element 1</span>{' '}
              and{' '}
              <span className="bg-green-500 text-white px-2 py-1">inline element 2</span>{' '}
              and{' '}
              <span className="bg-purple-500 text-white px-2 py-1">inline element 3</span>{' '}
              flowing within the text.
            </p>
            <div>
              <span className="bg-orange-500 text-white px-4 py-2 rounded">Inline A</span>
              <span className="bg-pink-500 text-white px-4 py-2 rounded">Inline B</span>
              <span className="bg-cyan-500 text-white px-4 py-2 rounded">Inline C</span>
            </div>
          </div>
          <p className="text-sm text-zinc-600 dark:text-zinc-400 mt-2">
            Inline elements flow together on the same line and wrap naturally with text.
          </p>
        </ExampleBox>

        <InfoBox type="warning" title="Inline Element Limitations">
          <ul className="space-y-1">
            <li>• <strong>width and height</strong> are ignored</li>
            <li>• <strong>Vertical margins</strong> don't work properly</li>
            <li>• <strong>Vertical padding</strong> doesn't push other elements away</li>
            <li>• Use <code className="bg-orange-100 dark:bg-orange-900 px-2 py-1 rounded text-xs">inline-block</code> if you need width/height</li>
          </ul>
        </InfoBox>
      </section>

      {/* Inline-Block Display */}
      <section>
        <h2 className="text-2xl font-semibold text-zinc-900 dark:text-zinc-100 mb-4">Inline-Block Display</h2>
        <p className="text-zinc-700 dark:text-zinc-300 mb-4">
          Inline-block combines the best of both: flows inline like text but respects width, height, and all spacing properties like a block.
        </p>

        <CodeBlock
          title="Inline-Block Properties"
          code={`/* Inline-block characteristics */
.inline-block {
  display: inline-block;
  /* Flows inline (doesn't start new line) */
  /* Respects width and height */
  /* Respects all margin and padding */
  /* Perfect for navigation items, buttons, badges */
}

/* Common use cases */
.nav-item {
  display: inline-block;
  padding: 10px 20px;
  margin: 0 5px;
}

.button {
  display: inline-block;
  width: 150px;
  height: 40px;
}`}
        />

        <ExampleBox title="Inline-Block Demo">
          <div className="space-y-6">
            <div className="bg-zinc-100 dark:bg-zinc-800 p-4 rounded">
              <p className="text-sm font-semibold mb-3 text-zinc-600 dark:text-zinc-400">Inline-block boxes with custom dimensions</p>
              <div className="inline-block bg-blue-500 text-white p-6 m-2 rounded" style={{ width: '120px', height: '80px' }}>
                120×80
              </div>
              <div className="inline-block bg-green-500 text-white p-6 m-2 rounded" style={{ width: '100px', height: '100px' }}>
                100×100
              </div>
              <div className="inline-block bg-purple-500 text-white p-6 m-2 rounded" style={{ width: '140px', height: '60px' }}>
                140×60
              </div>
            </div>

            <div className="bg-zinc-100 dark:bg-zinc-800 p-4 rounded">
              <p className="text-sm font-semibold mb-3 text-zinc-600 dark:text-zinc-400">Navigation with inline-block items</p>
              <nav>
                <a href="#" className="inline-block bg-blue-600 text-white px-6 py-3 m-1 rounded hover:bg-blue-700 transition-colors">Home</a>
                <a href="#" className="inline-block bg-blue-600 text-white px-6 py-3 m-1 rounded hover:bg-blue-700 transition-colors">About</a>
                <a href="#" className="inline-block bg-blue-600 text-white px-6 py-3 m-1 rounded hover:bg-blue-700 transition-colors">Services</a>
                <a href="#" className="inline-block bg-blue-600 text-white px-6 py-3 m-1 rounded hover:bg-blue-700 transition-colors">Contact</a>
              </nav>
            </div>
          </div>
        </ExampleBox>
      </section>

      {/* Flex and Grid */}
      <section>
        <h2 className="text-2xl font-semibold text-zinc-900 dark:text-zinc-100 mb-4">Flex and Grid Display</h2>
        <p className="text-zinc-700 dark:text-zinc-300 mb-4">
          Modern layout modes that create flex or grid containers. Children become flex/grid items with special layout behaviors.
        </p>

        <CodeBlock
          title="Flex and Grid Display"
          code={`/* Flexbox - one-dimensional layout */
.flex-container {
  display: flex;  /* Block-level flex container */
  display: inline-flex;  /* Inline-level flex container */
}

/* Grid - two-dimensional layout */
.grid-container {
  display: grid;  /* Block-level grid container */
  display: inline-grid;  /* Inline-level grid container */
  grid-template-columns: repeat(3, 1fr);
}

/* Children automatically become flex/grid items */
.flex-container > * {
  /* Flex item */
}

.grid-container > * {
  /* Grid item */
}`}
        />

        <ExampleBox title="Flex vs Grid Display">
          <div className="space-y-6">
            <div>
              <p className="text-sm font-semibold mb-3 text-zinc-700 dark:text-zinc-300">display: flex</p>
              <div className="flex gap-4 bg-zinc-100 dark:bg-zinc-800 p-4 rounded">
                <div className="flex-1 bg-blue-500 text-white p-6 rounded text-center">Flex 1</div>
                <div className="flex-1 bg-green-500 text-white p-6 rounded text-center">Flex 2</div>
                <div className="flex-1 bg-purple-500 text-white p-6 rounded text-center">Flex 3</div>
              </div>
            </div>

            <div>
              <p className="text-sm font-semibold mb-3 text-zinc-700 dark:text-zinc-300">display: grid</p>
              <div className="grid grid-cols-3 gap-4 bg-zinc-100 dark:bg-zinc-800 p-4 rounded">
                <div className="bg-blue-500 text-white p-6 rounded text-center">Grid 1</div>
                <div className="bg-green-500 text-white p-6 rounded text-center">Grid 2</div>
                <div className="bg-purple-500 text-white p-6 rounded text-center">Grid 3</div>
              </div>
            </div>
          </div>
        </ExampleBox>
      </section>

      {/* Display None vs Visibility Hidden */}
      <section>
        <h2 className="text-2xl font-semibold text-zinc-900 dark:text-zinc-100 mb-4">Display None vs Visibility Hidden</h2>
        <p className="text-zinc-700 dark:text-zinc-300 mb-4">
          Both hide elements, but <code className="bg-zinc-200 dark:bg-zinc-700 px-2 py-1 rounded">display: none</code> removes them from the layout flow 
          while <code className="bg-zinc-200 dark:bg-zinc-700 px-2 py-1 rounded">visibility: hidden</code> keeps their space.
        </p>

        <CodeBlock
          title="Hiding Elements"
          code={`/* display: none - Removes from layout */
.hidden {
  display: none;
  /* Element is completely removed from flow */
  /* No space reserved */
  /* Cannot be focused or interacted with */
  /* Not read by screen readers */
}

/* visibility: hidden - Keeps space */
.invisible {
  visibility: hidden;
  /* Element is invisible */
  /* Space is still reserved */
  /* Cannot be interacted with */
  /* Still takes up layout space */
}

/* opacity: 0 - Invisible but interactive */
.transparent {
  opacity: 0;
  /* Element is invisible */
  /* Space is reserved */
  /* CAN still be focused/clicked */
  /* Useful for transitions */
}`}
        />

        <ExampleBox title="Hiding Methods Comparison">
          <div className="space-y-8">
            <div>
              <p className="text-sm font-semibold mb-3 text-zinc-700 dark:text-zinc-300">display: none (No space reserved)</p>
              <div className="bg-zinc-100 dark:bg-zinc-800 p-4 rounded space-y-2">
                <div className="bg-blue-500 text-white p-4 rounded">Element Before</div>
                <div className="bg-green-500 text-white p-4 rounded hidden">Hidden with display: none</div>
                <div className="bg-purple-500 text-white p-4 rounded">Element After (no gap)</div>
              </div>
            </div>

            <div>
              <p className="text-sm font-semibold mb-3 text-zinc-700 dark:text-zinc-300">visibility: hidden (Space reserved)</p>
              <div className="bg-zinc-100 dark:bg-zinc-800 p-4 rounded space-y-2">
                <div className="bg-blue-500 text-white p-4 rounded">Element Before</div>
                <div className="bg-green-500 text-white p-4 rounded invisible">Hidden with visibility: hidden</div>
                <div className="bg-purple-500 text-white p-4 rounded">Element After (gap present)</div>
              </div>
            </div>

            <div>
              <p className="text-sm font-semibold mb-3 text-zinc-700 dark:text-zinc-300">opacity: 0 (Transparent, still interactive)</p>
              <div className="bg-zinc-100 dark:bg-zinc-800 p-4 rounded space-y-2">
                <div className="bg-blue-500 text-white p-4 rounded">Element Before</div>
                <div className="bg-green-500 text-white p-4 rounded opacity-0">Hidden with opacity: 0</div>
                <div className="bg-purple-500 text-white p-4 rounded">Element After (gap present)</div>
              </div>
            </div>
          </div>
        </ExampleBox>

        <InfoBox type="tip" title="When to Use Each Hiding Method">
          <ul className="space-y-1">
            <li>• <strong>display: none</strong> - Completely remove element (modals, dropdowns)</li>
            <li>• <strong>visibility: hidden</strong> - Hide but maintain layout spacing</li>
            <li>• <strong>opacity: 0</strong> - Hide but keep interactive (transitions, animations)</li>
            <li>• <strong>clip-path</strong> - Hide visually but keep for screen readers</li>
          </ul>
        </InfoBox>
      </section>

      {/* Other Display Values */}
      <section>
        <h2 className="text-2xl font-semibold text-zinc-900 dark:text-zinc-100 mb-4">Other Display Values</h2>
        <p className="text-zinc-700 dark:text-zinc-300 mb-4">
          CSS provides several other display values for specific use cases like tables, list items, and flow-root.
        </p>

        <CodeBlock
          title="Additional Display Values"
          code={`/* Table display modes */
.table { display: table; }
.table-row { display: table-row; }
.table-cell { display: table-cell; }

/* List item */
.list-item {
  display: list-item;  /* Shows bullet/number */
}

/* Flow-root (creates new block formatting context) */
.flow-root {
  display: flow-root;
  /* Contains floats */
  /* Prevents margin collapse */
}

/* Contents (removes element's box, keeps children) */
.contents {
  display: contents;
  /* Element itself doesn't generate a box */
  /* Children participate in parent's layout */
}`}
        />

        <ExampleBox title="Table Display Example">
          <div className="bg-zinc-100 dark:bg-zinc-800 p-4 rounded">
            <div className="table w-full border-collapse">
              <div className="table-row">
                <div className="table-cell border border-zinc-300 dark:border-zinc-600 p-3 bg-blue-100 dark:bg-blue-900/30 font-semibold dark:text-zinc-100">Header 1</div>
                <div className="table-cell border border-zinc-300 dark:border-zinc-600 p-3 bg-blue-100 dark:bg-blue-900/30 font-semibold dark:text-zinc-100">Header 2</div>
                <div className="table-cell border border-zinc-300 dark:border-zinc-600 p-3 bg-blue-100 dark:bg-blue-900/30 font-semibold dark:text-zinc-100">Header 3</div>
              </div>
              <div className="table-row">
                <div className="table-cell border border-zinc-300 dark:border-zinc-600 p-3 dark:text-zinc-100">Row 1, Cell 1</div>
                <div className="table-cell border border-zinc-300 dark:border-zinc-600 p-3 dark:text-zinc-100">Row 1, Cell 2</div>
                <div className="table-cell border border-zinc-300 dark:border-zinc-600 p-3 dark:text-zinc-100">Row 1, Cell 3</div>
              </div>
              <div className="table-row">
                <div className="table-cell border border-zinc-300 dark:border-zinc-600 p-3 dark:text-zinc-100">Row 2, Cell 1</div>
                <div className="table-cell border border-zinc-300 dark:border-zinc-600 p-3 dark:text-zinc-100">Row 2, Cell 2</div>
                <div className="table-cell border border-zinc-300 dark:border-zinc-600 p-3 dark:text-zinc-100">Row 2, Cell 3</div>
              </div>
            </div>
            <p className="text-xs text-zinc-600 dark:text-zinc-400 mt-2">
              Table display modes without using actual &lt;table&gt; elements
            </p>
          </div>
        </ExampleBox>
      </section>

      <InfoBox type="success" title="Display Property Best Practices">
        <ul className="space-y-2">
          <li>✓ <strong>Use flex for one-dimensional layouts</strong> - Navigation, button groups, cards</li>
          <li>✓ <strong>Use grid for two-dimensional layouts</strong> - Page layouts, galleries, dashboards</li>
          <li>✓ <strong>inline-block for flowing boxes</strong> - Navigation items, badges, tags</li>
          <li>✓ <strong>display: none for conditional rendering</strong> - Modals, dropdowns, mobile menus</li>
          <li>✓ <strong>Avoid table display unless necessary</strong> - Use actual tables or grid/flex instead</li>
          <li>✓ <strong>Remember display affects children</strong> - flex/grid change how children behave</li>
          <li>✓ <strong>Consider accessibility</strong> - display: none removes from screen readers</li>
          <li>✓ <strong>Combine with other properties</strong> - position, float, overflow</li>
        </ul>
      </InfoBox>
    </div>
  );
}
