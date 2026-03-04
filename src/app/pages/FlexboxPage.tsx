import { CodeBlock } from '../components/CodeBlock';
import { ExampleBox } from '../components/ExampleBox';
import { InfoBox } from '../components/InfoBox';

export function FlexboxPage() {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-4xl font-bold text-zinc-900 dark:text-zinc-100 mb-4">CSS Flexbox</h1>
        <p className="text-lg text-zinc-600 dark:text-zinc-400">
          Master the Flexible Box Layout Module for creating powerful one-dimensional layouts with perfect alignment and distribution.
        </p>
      </div>

      <InfoBox type="info" title="Flexbox Overview">
        Flexbox is a one-dimensional layout method for arranging items in rows or columns. Items flex to fill additional space or shrink to fit into smaller spaces. It's perfect for navigation bars, card layouts, centering content, and creating responsive designs without media queries.
      </InfoBox>

      <div className="bg-gradient-to-r from-cyan-50 to-blue-50 dark:from-cyan-950/30 dark:to-blue-950/30 border border-cyan-200 dark:border-cyan-800 rounded-xl p-6">
        <h3 className="text-xl font-semibold text-cyan-900 dark:text-cyan-300 mb-3">Definition</h3>
        <p className="text-zinc-700 dark:text-zinc-300 leading-relaxed">
          <strong className="text-cyan-700 dark:text-cyan-400">CSS Flexbox</strong> (Flexible Box Layout) is a layout model that arranges elements in a single dimension - either as a row or column.
          It consists of <strong>flex containers</strong> (parent elements with display: flex) and <strong>flex items</strong> (direct children). 
          Flexbox excels at distributing space, aligning content, and creating responsive layouts that adapt to different screen sizes.
          Unlike floats or positioning, flexbox was designed specifically for layouts, making complex arrangements simple.
        </p>
      </div>

      {/* Flex Container Basics */}
      <section>
        <h2 className="text-2xl font-semibold text-zinc-900 dark:text-zinc-100 mb-4">Flex Container Basics</h2>
        <p className="text-zinc-700 dark:text-zinc-300 mb-4">
          To create a flex container, set <code className="bg-zinc-200 dark:bg-zinc-700 px-2 py-1 rounded">display: flex</code> on the parent element. 
          All direct children automatically become flex items.
        </p>

        <CodeBlock
          title="Creating a Flex Container"
          code={`/* Make an element a flex container */
.container {
  display: flex;        /* Block-level flex container */
}

.inline-container {
  display: inline-flex; /* Inline-level flex container */
}

/* Direct children become flex items automatically */
.container > * {
  /* These are now flex items */
}

/* Example */
.nav {
  display: flex;
}

.nav-item {
  /* Automatically a flex item */
}`}
        />

        <ExampleBox title="Flex Container Demo">
          <div className="space-y-6">
            <div>
              <p className="text-sm font-semibold mb-3 text-zinc-700 dark:text-zinc-300">Without Flexbox (Normal Block Elements)</p>
              <div className="bg-zinc-100 dark:bg-zinc-800 p-4 rounded">
                <div className="bg-blue-500 text-white p-4 mb-2 rounded">Item 1</div>
                <div className="bg-green-500 text-white p-4 mb-2 rounded">Item 2</div>
                <div className="bg-purple-500 text-white p-4 rounded">Item 3</div>
              </div>
            </div>

            <div>
              <p className="text-sm font-semibold mb-3 text-zinc-700 dark:text-zinc-300">With Flexbox (display: flex)</p>
              <div className="bg-zinc-100 dark:bg-zinc-800 p-4 rounded">
                <div className="flex gap-2">
                  <div className="bg-blue-500 text-white p-4 rounded">Item 1</div>
                  <div className="bg-green-500 text-white p-4 rounded">Item 2</div>
                  <div className="bg-purple-500 text-white p-4 rounded">Item 3</div>
                </div>
              </div>
            </div>
          </div>
        </ExampleBox>
      </section>

      {/* Flex Direction */}
      <section>
        <h2 className="text-2xl font-semibold text-zinc-900 dark:text-zinc-100 mb-4">Flex Direction</h2>
        <p className="text-zinc-700 dark:text-zinc-300 mb-4">
          The <code className="bg-zinc-200 dark:bg-zinc-700 px-2 py-1 rounded">flex-direction</code> property defines the main axis direction - 
          whether flex items are laid out in rows or columns.
        </p>

        <CodeBlock
          title="Flex Direction Options"
          code={`/* Row (default - left to right) */
.row {
  display: flex;
  flex-direction: row;
}

/* Row reversed (right to left) */
.row-reverse {
  display: flex;
  flex-direction: row-reverse;
}

/* Column (top to bottom) */
.column {
  display: flex;
  flex-direction: column;
}

/* Column reversed (bottom to top) */
.column-reverse {
  display: flex;
  flex-direction: column-reverse;
}`}
        />

        <ExampleBox title="Flex Direction Gallery">
          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <p className="text-sm font-semibold mb-3 text-zinc-700 dark:text-zinc-300">flex-direction: row (default)</p>
              <div className="flex flex-row gap-2 bg-zinc-100 dark:bg-zinc-800 p-4 rounded">
                <div className="bg-blue-500 text-white p-4 rounded">1</div>
                <div className="bg-green-500 text-white p-4 rounded">2</div>
                <div className="bg-purple-500 text-white p-4 rounded">3</div>
              </div>
            </div>

            <div>
              <p className="text-sm font-semibold mb-3 text-zinc-700 dark:text-zinc-300">flex-direction: row-reverse</p>
              <div className="flex flex-row-reverse gap-2 bg-zinc-100 dark:bg-zinc-800 p-4 rounded">
                <div className="bg-blue-500 text-white p-4 rounded">1</div>
                <div className="bg-green-500 text-white p-4 rounded">2</div>
                <div className="bg-purple-500 text-white p-4 rounded">3</div>
              </div>
            </div>

            <div>
              <p className="text-sm font-semibold mb-3 text-zinc-700 dark:text-zinc-300">flex-direction: column</p>
              <div className="flex flex-col gap-2 bg-zinc-100 dark:bg-zinc-800 p-4 rounded">
                <div className="bg-blue-500 text-white p-4 rounded text-center">1</div>
                <div className="bg-green-500 text-white p-4 rounded text-center">2</div>
                <div className="bg-purple-500 text-white p-4 rounded text-center">3</div>
              </div>
            </div>

            <div>
              <p className="text-sm font-semibold mb-3 text-zinc-700 dark:text-zinc-300">flex-direction: column-reverse</p>
              <div className="flex flex-col-reverse gap-2 bg-zinc-100 dark:bg-zinc-800 p-4 rounded">
                <div className="bg-blue-500 text-white p-4 rounded text-center">1</div>
                <div className="bg-green-500 text-white p-4 rounded text-center">2</div>
                <div className="bg-purple-500 text-white p-4 rounded text-center">3</div>
              </div>
            </div>
          </div>
        </ExampleBox>
      </section>

      {/* Justify Content */}
      <section>
        <h2 className="text-2xl font-semibold text-zinc-900 dark:text-zinc-100 mb-4">Justify Content (Main Axis)</h2>
        <p className="text-zinc-700 dark:text-zinc-300 mb-4">
          The <code className="bg-zinc-200 dark:bg-zinc-700 px-2 py-1 rounded">justify-content</code> property aligns flex items along the main axis (horizontal for row, vertical for column) and distributes extra space.
        </p>

        <CodeBlock
          title="Justify Content Values"
          code={`/* Start of container (default) */
.start {
  justify-content: flex-start;
}

/* Center of container */
.center {
  justify-content: center;
}

/* End of container */
.end {
  justify-content: flex-end;
}

/* Equal space between items */
.between {
  justify-content: space-between;
}

/* Equal space around items */
.around {
  justify-content: space-around;
}

/* Equal space evenly (including edges) */
.evenly {
  justify-content: space-evenly;
}`}
        />

        <ExampleBox title="Justify Content Complete Gallery">
          <div className="space-y-4">
            {[
              { name: 'flex-start (default)', value: 'justify-start', desc: 'Items at start' },
              { name: 'center', value: 'justify-center', desc: 'Items centered' },
              { name: 'flex-end', value: 'justify-end', desc: 'Items at end' },
              { name: 'space-between', value: 'justify-between', desc: 'Space between items' },
              { name: 'space-around', value: 'justify-around', desc: 'Space around items' },
              { name: 'space-evenly', value: 'justify-evenly', desc: 'Equal space everywhere' }
            ].map(({ name, value, desc }) => (
              <div key={name}>
                <p className="text-sm font-semibold mb-2 text-zinc-700 dark:text-zinc-300">{name}</p>
                <div className={`flex ${value} gap-2 bg-zinc-100 dark:bg-zinc-800 p-4 rounded`}>
                  <div className="bg-blue-500 text-white p-4 w-20 rounded text-center">1</div>
                  <div className="bg-green-500 text-white p-4 w-20 rounded text-center">2</div>
                  <div className="bg-purple-500 text-white p-4 w-20 rounded text-center">3</div>
                </div>
                <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-1">{desc}</p>
              </div>
            ))}
          </div>
        </ExampleBox>
      </section>

      {/* Align Items */}
      <section>
        <h2 className="text-2xl font-semibold text-zinc-900 dark:text-zinc-100 mb-4">Align Items (Cross Axis)</h2>
        <p className="text-zinc-700 dark:text-zinc-300 mb-4">
          The <code className="bg-zinc-200 dark:bg-zinc-700 px-2 py-1 rounded">align-items</code> property aligns flex items along the cross axis (perpendicular to main axis).
        </p>

        <CodeBlock
          title="Align Items Values"
          code={`/* Stretch to fill container (default) */
.stretch {
  align-items: stretch;
}

/* Align to start of cross axis */
.start {
  align-items: flex-start;
}

/* Center on cross axis */
.center {
  align-items: center;
}

/* Align to end of cross axis */
.end {
  align-items: flex-end;
}

/* Align baselines of text */
.baseline {
  align-items: baseline;
}`}
        />

        <ExampleBox title="Align Items Gallery">
          <div className="space-y-4">
            {[
              { name: 'stretch (default)', value: 'items-stretch' },
              { name: 'flex-start', value: 'items-start' },
              { name: 'center', value: 'items-center' },
              { name: 'flex-end', value: 'items-end' },
              { name: 'baseline', value: 'items-baseline' }
            ].map(({ name, value }) => (
              <div key={name}>
                <p className="text-sm font-semibold mb-2 text-zinc-700 dark:text-zinc-300">align-items: {name}</p>
                <div className={`flex ${value} gap-2 bg-zinc-100 dark:bg-zinc-800 p-4 rounded h-32`}>
                  <div className="bg-blue-500 text-white p-3 rounded">Item 1</div>
                  <div className="bg-green-500 text-white p-6 rounded">Taller Item 2</div>
                  <div className="bg-purple-500 text-white p-3 rounded">Item 3</div>
                </div>
              </div>
            ))}
          </div>
        </ExampleBox>
      </section>

      {/* Gap Property */}
      <section>
        <h2 className="text-2xl font-semibold text-zinc-900 dark:text-zinc-100 mb-4">Gap Property</h2>
        <p className="text-zinc-700 dark:text-zinc-300 mb-4">
          The <code className="bg-zinc-200 dark:bg-zinc-700 px-2 py-1 rounded">gap</code> property (formerly grid-gap) creates space between flex items without using margins.
        </p>

        <CodeBlock
          title="Gap Examples"
          code={`/* Single value (row and column gap) */
.container {
  display: flex;
  gap: 20px;
}

/* Two values (row-gap column-gap) */
.container-dual {
  display: flex;
  gap: 20px 40px;
}

/* Individual properties */
.individual {
  display: flex;
  row-gap: 20px;
  column-gap: 40px;
}`}
        />

        <ExampleBox title="Gap Demonstrations">
          <div className="space-y-6">
            <div>
              <p className="text-sm font-semibold mb-3 text-zinc-700 dark:text-zinc-300">Without Gap (using margins)</p>
              <div className="flex bg-zinc-100 dark:bg-zinc-800 p-4 rounded">
                <div className="bg-blue-500 text-white p-4 rounded mr-2">1</div>
                <div className="bg-green-500 text-white p-4 rounded mr-2">2</div>
                <div className="bg-purple-500 text-white p-4 rounded">3</div>
              </div>
            </div>

            <div>
              <p className="text-sm font-semibold mb-3 text-zinc-700 dark:text-zinc-300">With gap: 16px</p>
              <div className="flex gap-4 bg-zinc-100 dark:bg-zinc-800 p-4 rounded">
                <div className="bg-blue-500 text-white p-4 rounded">1</div>
                <div className="bg-green-500 text-white p-4 rounded">2</div>
                <div className="bg-purple-500 text-white p-4 rounded">3</div>
              </div>
            </div>

            <div>
              <p className="text-sm font-semibold mb-3 text-zinc-700 dark:text-zinc-300">With gap: 32px (larger)</p>
              <div className="flex gap-8 bg-zinc-100 dark:bg-zinc-800 p-4 rounded">
                <div className="bg-blue-500 text-white p-4 rounded">1</div>
                <div className="bg-green-500 text-white p-4 rounded">2</div>
                <div className="bg-purple-500 text-white p-4 rounded">3</div>
              </div>
            </div>
          </div>
        </ExampleBox>
      </section>

      {/* Flex Wrap */}
      <section>
        <h2 className="text-2xl font-semibold text-zinc-900 dark:text-zinc-100 mb-4">Flex Wrap</h2>
        <p className="text-zinc-700 dark:text-zinc-300 mb-4">
          The <code className="bg-zinc-200 dark:bg-zinc-700 px-2 py-1 rounded">flex-wrap</code> property controls whether flex items wrap onto multiple lines when they don't fit in the container.
        </p>

        <CodeBlock
          title="Flex Wrap Options"
          code={`/* No wrapping (default) - items shrink to fit */
.nowrap {
  flex-wrap: nowrap;
}

/* Wrap to next line */
.wrap {
  flex-wrap: wrap;
}

/* Wrap in reverse */
.wrap-reverse {
  flex-wrap: wrap-reverse;
}`}
        />

        <ExampleBox title="Flex Wrap Comparison">
          <div className="space-y-6">
            <div>
              <p className="text-sm font-semibold mb-3 text-zinc-700 dark:text-zinc-300">flex-wrap: nowrap (default)</p>
              <div className="flex flex-nowrap gap-2 bg-zinc-100 dark:bg-zinc-800 p-4 rounded overflow-x-auto">
                {[1,2,3,4,5,6].map(n => (
                  <div key={n} className="bg-blue-500 text-white p-4 rounded min-w-[100px] text-center">{n}</div>
                ))}
              </div>
              <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-1">Items shrink or overflow</p>
            </div>

            <div>
              <p className="text-sm font-semibold mb-3 text-zinc-700 dark:text-zinc-300">flex-wrap: wrap</p>
              <div className="flex flex-wrap gap-2 bg-zinc-100 dark:bg-zinc-800 p-4 rounded">
                {[1,2,3,4,5,6].map(n => (
                  <div key={n} className="bg-green-500 text-white p-4 rounded w-[120px] text-center">{n}</div>
                ))}
              </div>
              <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-1">Items wrap to new lines</p>
            </div>
          </div>
        </ExampleBox>
      </section>

      {/* Flex Items */}
      <section>
        <h2 className="text-2xl font-semibold text-zinc-900 dark:text-zinc-100 mb-4">Flex Item Properties</h2>
        <p className="text-zinc-700 dark:text-zinc-300 mb-4">
          Flex items can grow, shrink, and have a base size. These properties control how items respond to available space.
        </p>

        <CodeBlock
          title="Flex Item Properties"
          code={`/* Flex grow - how much item grows relative to others */
.grow-2 {
  flex-grow: 2;  /* Grows twice as much as flex-grow: 1 */
}

/* Flex shrink - how much item shrinks */
.no-shrink {
  flex-shrink: 0;  /* Won't shrink below its size */
}

/* Flex basis - initial size before growing/shrinking */
.basis {
  flex-basis: 200px;  /* Start at 200px */
}

/* Flex shorthand: grow shrink basis */
.flex-1 {
  flex: 1;  /* Same as flex: 1 1 0% */
}

.flex-2 {
  flex: 2;  /* Grows twice as much */
}

.flex-none {
  flex: none;  /* Don't grow or shrink */
}

/* Common patterns */
.equal-width {
  flex: 1;  /* All items equal width */
}

.fixed-width {
  flex: 0 0 200px;  /* Fixed 200px, no grow/shrink */
}`}
        />

        <ExampleBox title="Flex Item Demonstrations">
          <div className="space-y-6">
            <div>
              <p className="text-sm font-semibold mb-3 text-zinc-700 dark:text-zinc-300">flex-grow: Items growing to fill space</p>
              <div className="flex gap-2 bg-zinc-100 dark:bg-zinc-800 p-4 rounded">
                <div className="bg-blue-500 text-white p-4 rounded" style={{ flex: '1' }}>
                  flex: 1
                </div>
                <div className="bg-green-500 text-white p-4 rounded" style={{ flex: '2' }}>
                  flex: 2 (grows 2x)
                </div>
                <div className="bg-purple-500 text-white p-4 rounded" style={{ flex: '1' }}>
                  flex: 1
                </div>
              </div>
            </div>

            <div>
              <p className="text-sm font-semibold mb-3 text-zinc-700 dark:text-zinc-300">flex-basis: Initial sizes</p>
              <div className="flex gap-2 bg-zinc-100 dark:bg-zinc-800 p-4 rounded">
                <div className="bg-blue-500 text-white p-4 rounded" style={{ flexBasis: '100px', flexGrow: 0 }}>
                  basis: 100px
                </div>
                <div className="bg-green-500 text-white p-4 rounded" style={{ flexBasis: '200px', flexGrow: 0 }}>
                  basis: 200px
                </div>
                <div className="bg-purple-500 text-white p-4 rounded" style={{ flexBasis: '150px', flexGrow: 0 }}>
                  basis: 150px
                </div>
              </div>
            </div>
          </div>
        </ExampleBox>
      </section>

      {/* Practical Examples */}
      <section>
        <h2 className="text-2xl font-semibold text-zinc-900 dark:text-zinc-100 mb-4">Practical Flexbox Layouts</h2>

        <ExampleBox title="Real-World Flexbox Patterns">
          <div className="space-y-8">
            {/* Navigation */}
            <div>
              <h4 className="font-semibold mb-3 text-zinc-700 dark:text-zinc-300">Navigation Bar</h4>
              <nav className="flex justify-between items-center bg-blue-600 text-white p-4 rounded-lg">
                <div className="text-xl font-bold">Logo</div>
                <div className="flex gap-6">
                  <a href="#" className="hover:underline">Home</a>
                  <a href="#" className="hover:underline">About</a>
                  <a href="#" className="hover:underline">Contact</a>
                </div>
                <button className="bg-white text-blue-600 px-4 py-2 rounded font-semibold">Login</button>
              </nav>
            </div>

            {/* Card Grid */}
            <div>
              <h4 className="font-semibold mb-3 text-zinc-700 dark:text-zinc-300">Responsive Card Grid</h4>
              <div className="flex flex-wrap gap-4">
                {[1, 2, 3].map(n => (
                  <div key={n} className="flex-1 min-w-[250px] bg-white dark:bg-zinc-800 rounded-lg p-6 shadow-md border border-zinc-200 dark:border-zinc-700">
                    <h3 className="font-semibold text-lg mb-2 dark:text-zinc-100">Card {n}</h3>
                    <p className="text-zinc-600 dark:text-zinc-400">Flexible card that grows and shrinks responsively.</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Centered Content */}
            <div>
              <h4 className="font-semibold mb-3 text-zinc-700 dark:text-zinc-300">Perfect Centering</h4>
              <div className="flex justify-center items-center bg-gradient-to-r from-purple-500 to-pink-500 rounded-lg h-48">
                <div className="bg-white dark:bg-zinc-800 p-8 rounded-lg shadow-xl">
                  <h3 className="font-bold text-xl mb-2 dark:text-zinc-100">Perfectly Centered</h3>
                  <p className="text-zinc-600 dark:text-zinc-400">Both horizontally and vertically</p>
                </div>
              </div>
            </div>
          </div>
        </ExampleBox>
      </section>

      <InfoBox type="success" title="Flexbox Best Practices">
        <ul className="space-y-2">
          <li>✓ <strong>Use flexbox for one-dimensional layouts</strong> - Rows or columns, not both</li>
          <li>✓ <strong>Use gap instead of margins</strong> - Cleaner and more consistent</li>
          <li>✓ <strong>flex: 1 for equal-width items</strong> - Simplest way to distribute space</li>
          <li>✓ <strong>justify-content and align-items for alignment</strong> - Powerful centering</li>
          <li>✓ <strong>flex-wrap for responsive grids</strong> - Items wrap automatically</li>
          <li>✓ <strong>Order property sparingly</strong> - Can confuse screen readers</li>
          <li>✓ <strong>Combine with min-width/max-width</strong> - Prevents items from becoming too small/large</li>
          <li>✓ <strong>Use Grid for two-dimensional layouts</strong> - Better for complex grids</li>
        </ul>
      </InfoBox>
    </div>
  );
}
