import { CodeBlock } from '../components/CodeBlock';
import { ExampleBox } from '../components/ExampleBox';
import { InfoBox } from '../components/InfoBox';

export function GridPage() {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-4xl font-bold text-zinc-900 dark:text-zinc-100 mb-4">CSS Grid</h1>
        <p className="text-lg text-zinc-600 dark:text-zinc-400">
          Create powerful two-dimensional layouts with CSS Grid - control both rows and columns simultaneously for complex designs.
        </p>
      </div>

      <InfoBox type="info" title="Grid Layout Overview">
        CSS Grid is a two-dimensional layout system that lets you create complex layouts with rows and columns. Unlike Flexbox (one-dimensional), Grid excels at creating magazine-style layouts, dashboards, image galleries, and any design requiring precise control over both dimensions.
      </InfoBox>

      <div className="bg-gradient-to-r from-violet-50 to-purple-50 dark:from-violet-950/30 dark:to-purple-950/30 border border-violet-200 dark:border-violet-800 rounded-xl p-6">
        <h3 className="text-xl font-semibold text-violet-900 dark:text-violet-300 mb-3">Definition</h3>
        <p className="text-zinc-700 dark:text-zinc-300 leading-relaxed">
          <strong className="text-violet-700 dark:text-violet-400">CSS Grid Layout</strong> is a two-dimensional layout system that divides space into rows and columns.
          Grid containers hold grid items, which can span multiple rows/columns and be precisely placed. The <strong>fr unit</strong> (fraction) distributes available space,
          while functions like <strong>repeat()</strong> and <strong>minmax()</strong> enable responsive grids. Grid Template Areas provide semantic layouts with named regions.
          Grid is the most powerful CSS layout system for complex, two-dimensional designs.
        </p>
      </div>

      {/* Grid Container Basics */}
      <section>
        <h2 className="text-2xl font-semibold text-zinc-900 dark:text-zinc-100 mb-4">Grid Container Basics</h2>
        <p className="text-zinc-700 dark:text-zinc-300 mb-4">
          Create a grid container with <code className="bg-zinc-200 dark:bg-zinc-700 px-2 py-1 rounded">display: grid</code>. 
          All direct children become grid items and can be positioned within the grid.
        </p>

        <CodeBlock
          title="Creating a Grid Container"
          code={`/* Make an element a grid container */
.container {
  display: grid;        /* Block-level grid */
}

.inline-grid {
  display: inline-grid; /* Inline-level grid */
}

/* Basic grid setup */
.grid {
  display: grid;
  grid-template-columns: 1fr 1fr 1fr;  /* 3 equal columns */
  grid-template-rows: 100px 200px;     /* 2 rows with fixed heights */
  gap: 20px;                           /* Space between items */
}`}
        />

        <ExampleBox title="Grid Container Demo">
          <div className="space-y-6">
            <div>
              <p className="text-sm font-semibold mb-3 text-zinc-700 dark:text-zinc-300">Without Grid (Normal Block Flow)</p>
              <div className="bg-zinc-100 dark:bg-zinc-800 p-4 rounded">
                <div className="bg-blue-500 text-white p-4 mb-2 rounded text-center">Item 1</div>
                <div className="bg-green-500 text-white p-4 mb-2 rounded text-center">Item 2</div>
                <div className="bg-purple-500 text-white p-4 rounded text-center">Item 3</div>
              </div>
            </div>

            <div>
              <p className="text-sm font-semibold mb-3 text-zinc-700 dark:text-zinc-300">With Grid (3 columns)</p>
              <div className="bg-zinc-100 dark:bg-zinc-800 p-4 rounded">
                <div className="grid grid-cols-3 gap-4">
                  {[1, 2, 3, 4, 5, 6].map(n => (
                    <div key={n} className="bg-blue-500 text-white p-6 rounded text-center font-semibold">
                      {n}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </ExampleBox>
      </section>

      {/* Grid Template Columns */}
      <section>
        <h2 className="text-2xl font-semibold text-zinc-900 dark:text-zinc-100 mb-4">Grid Template Columns</h2>
        <p className="text-zinc-700 dark:text-zinc-300 mb-4">
          The <code className="bg-zinc-200 dark:bg-zinc-700 px-2 py-1 rounded">grid-template-columns</code> property defines the column structure of your grid.
          Use fixed units (px), flexible units (fr), or a mix.
        </p>

        <CodeBlock
          title="Grid Column Patterns"
          code={`/* Equal columns using fr (fraction) unit */
.equal {
  grid-template-columns: 1fr 1fr 1fr;  /* 3 equal columns */
}

/* Mixed sizes */
.mixed {
  grid-template-columns: 200px 1fr 2fr;
  /* Fixed 200px, then remaining space split 1:2 */
}

/* repeat() function for patterns */
.repeat {
  grid-template-columns: repeat(4, 1fr);  /* 4 equal columns */
  grid-template-columns: repeat(3, 100px); /* 3 fixed 100px columns */
}

/* Auto-fit: Fit as many columns as possible */
.auto-fit {
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  /* Columns at least 200px, max 1fr, fills available space */
}

/* Auto-fill: Create empty columns to fill space */
.auto-fill {
  grid-template-columns: repeat(auto-fill, minmax(150px, 1fr));
}

/* Multiple track sizes */
.complex {
  grid-template-columns: 100px repeat(3, 1fr) 100px;
  /* Fixed edges, flexible middle */
}`}
        />

        <ExampleBox title="Grid Column Demonstrations">
          <div className="space-y-6">
            <div>
              <p className="text-sm font-semibold mb-3 text-zinc-700 dark:text-zinc-300">Equal Columns (1fr 1fr 1fr)</p>
              <div className="grid grid-cols-3 gap-4 bg-zinc-100 dark:bg-zinc-800 p-4 rounded">
                {[1, 2, 3].map(n => (
                  <div key={n} className="bg-blue-500 text-white p-6 text-center rounded">{n}</div>
                ))}
              </div>
            </div>

            <div>
              <p className="text-sm font-semibold mb-3 text-zinc-700 dark:text-zinc-300">Mixed Sizes (200px 1fr 2fr)</p>
              <div className="grid gap-4 bg-zinc-100 dark:bg-zinc-800 p-4 rounded" style={{ gridTemplateColumns: '200px 1fr 2fr' }}>
                <div className="bg-green-500 text-white p-6 text-center rounded">200px</div>
                <div className="bg-purple-500 text-white p-6 text-center rounded">1fr</div>
                <div className="bg-orange-500 text-white p-6 text-center rounded">2fr</div>
              </div>
            </div>

            <div>
              <p className="text-sm font-semibold mb-3 text-zinc-700 dark:text-zinc-300">Repeat Function (repeat(4, 1fr))</p>
              <div className="grid grid-cols-4 gap-4 bg-zinc-100 dark:bg-zinc-800 p-4 rounded">
                {[1, 2, 3, 4].map(n => (
                  <div key={n} className="bg-pink-500 text-white p-6 text-center rounded">{n}</div>
                ))}
              </div>
            </div>

            <div>
              <p className="text-sm font-semibold mb-3 text-zinc-700 dark:text-zinc-300">Auto-fit (repeat(auto-fit, minmax(150px, 1fr)))</p>
              <div className="grid gap-4 bg-zinc-100 dark:bg-zinc-800 p-4 rounded" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))' }}>
                {[1, 2, 3, 4, 5].map(n => (
                  <div key={n} className="bg-cyan-500 text-white p-6 text-center rounded">{n}</div>
                ))}
              </div>
              <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-2">Resize window to see responsive behavior</p>
            </div>
          </div>
        </ExampleBox>

        <InfoBox type="tip" title="Fr Unit vs Percentages">
          The <strong>fr unit</strong> (fraction) is better than percentages for grid layouts:
          <ul className="mt-2 space-y-1">
            <li>• fr distributes <strong>available space</strong> after fixed sizes</li>
            <li>• Percentages are based on <strong>total container size</strong></li>
            <li>• fr works with gap, percentages don't account for gaps</li>
            <li>• Use fr for flexible columns, px/rem for fixed sidebars</li>
          </ul>
        </InfoBox>
      </section>

      {/* Grid Gap */}
      <section>
        <h2 className="text-2xl font-semibold text-zinc-900 dark:text-zinc-100 mb-4">Grid Gap</h2>
        <p className="text-zinc-700 dark:text-zinc-300 mb-4">
          The <code className="bg-zinc-200 dark:bg-zinc-700 px-2 py-1 rounded">gap</code> property creates gutters between grid items without using margins.
        </p>

        <CodeBlock
          title="Grid Gap Syntax"
          code={`/* Single value (rows and columns) */
.grid {
  gap: 20px;
}

/* Two values (row-gap column-gap) */
.grid {
  gap: 20px 40px;  /* 20px row, 40px column */
}

/* Individual properties */
.grid {
  row-gap: 20px;
  column-gap: 40px;
}

/* Formerly grid-gap (still works) */
.legacy {
  grid-gap: 20px;
}`}
        />

        <ExampleBox title="Gap Demonstrations">
          <div className="space-y-6">
            <div>
              <p className="text-sm font-semibold mb-3 text-zinc-700 dark:text-zinc-300">gap: 8px</p>
              <div className="grid grid-cols-4 gap-2 bg-zinc-100 dark:bg-zinc-800 p-4 rounded">
                {[1, 2, 3, 4, 5, 6, 7, 8].map(n => (
                  <div key={n} className="bg-blue-500 text-white p-4 text-center rounded">{n}</div>
                ))}
              </div>
            </div>

            <div>
              <p className="text-sm font-semibold mb-3 text-zinc-700 dark:text-zinc-300">gap: 24px</p>
              <div className="grid grid-cols-4 gap-6 bg-zinc-100 dark:bg-zinc-800 p-4 rounded">
                {[1, 2, 3, 4, 5, 6, 7, 8].map(n => (
                  <div key={n} className="bg-green-500 text-white p-4 text-center rounded">{n}</div>
                ))}
              </div>
            </div>

            <div>
              <p className="text-sm font-semibold mb-3 text-zinc-700 dark:text-zinc-300">gap: 16px 32px (row column)</p>
              <div className="grid grid-cols-4 bg-zinc-100 dark:bg-zinc-800 p-4 rounded" style={{ gap: '16px 32px' }}>
                {[1, 2, 3, 4, 5, 6, 7, 8].map(n => (
                  <div key={n} className="bg-purple-500 text-white p-4 text-center rounded">{n}</div>
                ))}
              </div>
            </div>
          </div>
        </ExampleBox>
      </section>

      {/* Grid Item Placement */}
      <section>
        <h2 className="text-2xl font-semibold text-zinc-900 dark:text-zinc-100 mb-4">Grid Item Placement</h2>
        <p className="text-zinc-700 dark:text-zinc-300 mb-4">
          Control where grid items are placed using <code className="bg-zinc-200 dark:bg-zinc-700 px-2 py-1 rounded">grid-column</code> and 
          <code className="bg-zinc-200 dark:bg-zinc-700 px-2 py-1 rounded ml-1">grid-row</code> properties.
        </p>

        <CodeBlock
          title="Grid Item Positioning"
          code={`/* Span multiple columns */
.wide {
  grid-column: 1 / 3;  /* Start at line 1, end at line 3 (spans 2 columns) */
  grid-column: 1 / span 2;  /* Start at 1, span 2 columns */
}

/* Span multiple rows */
.tall {
  grid-row: 1 / 3;     /* Span 2 rows */
  grid-row: 1 / span 3;  /* Span 3 rows */
}

/* Shorthand spanning */
.large {
  grid-column: span 2;  /* Span 2 columns from current position */
  grid-row: span 2;     /* Span 2 rows */
}

/* Specific placement */
.positioned {
  grid-column: 2 / 4;  /* Columns 2-3 */
  grid-row: 1 / 2;     /* First row */
}

/* Full-width */
.full {
  grid-column: 1 / -1;  /* First to last column */
}`}
        />

        <ExampleBox title="Grid Item Spanning">
          <div className="space-y-6">
            <div>
              <p className="text-sm font-semibold mb-3 text-zinc-700 dark:text-zinc-300">Column Spanning</p>
              <div className="grid grid-cols-4 gap-4 bg-zinc-100 dark:bg-zinc-800 p-4 rounded">
                <div className="bg-blue-500 text-white p-6 text-center rounded col-span-2">
                  Spans 2 columns
                </div>
                <div className="bg-green-500 text-white p-6 text-center rounded">1</div>
                <div className="bg-purple-500 text-white p-6 text-center rounded">2</div>
                <div className="bg-orange-500 text-white p-6 text-center rounded">3</div>
                <div className="bg-pink-500 text-white p-6 text-center rounded col-span-3">
                  Spans 3 columns
                </div>
              </div>
            </div>

            <div>
              <p className="text-sm font-semibold mb-3 text-zinc-700 dark:text-zinc-300">Row & Column Spanning</p>
              <div className="grid grid-cols-3 grid-rows-3 gap-4 bg-zinc-100 dark:bg-zinc-800 p-4 rounded h-80">
                <div className="bg-blue-500 text-white p-6 flex items-center justify-center rounded row-span-2 col-span-2">
                  <div className="text-center">
                    <div className="font-bold">Large Item</div>
                    <div className="text-sm">2×2</div>
                  </div>
                </div>
                <div className="bg-green-500 text-white p-6 text-center rounded">1</div>
                <div className="bg-purple-500 text-white p-6 text-center rounded">2</div>
                <div className="bg-orange-500 text-white p-6 text-center rounded col-span-2">Span 2</div>
                <div className="bg-pink-500 text-white p-6 text-center rounded">3</div>
              </div>
            </div>
          </div>
        </ExampleBox>
      </section>

      {/* Grid Template Areas */}
      <section>
        <h2 className="text-2xl font-semibold text-zinc-900 dark:text-zinc-100 mb-4">Grid Template Areas</h2>
        <p className="text-zinc-700 dark:text-zinc-300 mb-4">
          Create semantic, visual grid layouts using named areas. This makes complex layouts easy to understand and modify.
        </p>

        <CodeBlock
          title="Grid Template Areas Syntax"
          code={`/* Define named areas */
.container {
  display: grid;
  grid-template-areas:
    "header header header"
    "sidebar content content"
    "sidebar content content"
    "footer footer footer";
  grid-template-columns: 200px 1fr 1fr;
  grid-template-rows: auto 1fr 1fr auto;
  gap: 20px;
}

/* Assign items to areas */
.header  { grid-area: header; }
.sidebar { grid-area: sidebar; }
.content { grid-area: content; }
.footer  { grid-area: footer; }

/* Use dots for empty cells */
.layout {
  grid-template-areas:
    "logo nav nav"
    "sidebar main ."
    "footer footer footer";
}

/* Responsive areas */
@media (max-width: 768px) {
  .container {
    grid-template-areas:
      "header"
      "content"
      "sidebar"
      "footer";
    grid-template-columns: 1fr;
  }
}`}
        />

        <ExampleBox title="Grid Areas Layout">
          <div className="grid gap-4" 
               style={{ 
                 gridTemplateAreas: `
                   "header header header"
                   "sidebar main main"
                   "sidebar main main"
                   "footer footer footer"
                 `,
                 gridTemplateColumns: '200px 1fr 1fr',
                 minHeight: '400px'
               }}>
            <div className="bg-blue-500 text-white p-6 flex items-center justify-center rounded font-semibold" 
                 style={{ gridArea: 'header' }}>
              Header
            </div>
            <div className="bg-green-500 text-white p-6 flex items-center justify-center rounded font-semibold" 
                 style={{ gridArea: 'sidebar' }}>
              Sidebar
            </div>
            <div className="bg-purple-500 text-white p-6 flex items-center justify-center rounded font-semibold" 
                 style={{ gridArea: 'main' }}>
              Main Content
            </div>
            <div className="bg-orange-500 text-white p-6 flex items-center justify-center rounded font-semibold" 
                 style={{ gridArea: 'footer' }}>
              Footer
            </div>
          </div>
        </ExampleBox>

        <InfoBox type="tip" title="Grid Areas Benefits">
          <ul className="space-y-1">
            <li>• <strong>Visual representation</strong> - Layout is clear in the code</li>
            <li>• <strong>Semantic names</strong> - "header" is clearer than "grid-column: 1 / 4"</li>
            <li>• <strong>Easy reorganization</strong> - Change layout by updating template string</li>
            <li>• <strong>Responsive</strong> - Redefine areas in media queries</li>
          </ul>
        </InfoBox>
      </section>

      {/* Alignment */}
      <section>
        <h2 className="text-2xl font-semibold text-zinc-900 dark:text-zinc-100 mb-4">Grid Alignment</h2>
        <p className="text-zinc-700 dark:text-zinc-300 mb-4">
          Grid provides powerful alignment properties for both the grid container and individual items.
        </p>

        <CodeBlock
          title="Grid Alignment Properties"
          code={`/* Align all items within their grid cells */
.container {
  justify-items: center;  /* Horizontal: start | center | end | stretch */
  align-items: center;    /* Vertical: start | center | end | stretch */
}

/* Align the grid within the container */
.container {
  justify-content: center;  /* Horizontal grid alignment */
  align-content: center;    /* Vertical grid alignment */
}

/* Align individual item */
.item {
  justify-self: center;  /* Override justify-items for this item */
  align-self: center;    /* Override align-items for this item */
}

/* Center everything */
.centered {
  place-items: center;    /* Shorthand for justify-items + align-items */
  place-content: center;  /* Shorthand for justify-content + align-content */
}`}
        />

        <ExampleBox title="Grid Alignment Examples">
          <div className="space-y-6">
            <div>
              <p className="text-sm font-semibold mb-3 text-zinc-700 dark:text-zinc-300">justify-items: center, align-items: center</p>
              <div className="grid grid-cols-3 gap-4 bg-zinc-100 dark:bg-zinc-800 p-4 rounded h-48" style={{ justifyItems: 'center', alignItems: 'center' }}>
                <div className="bg-blue-500 text-white p-4 rounded">1</div>
                <div className="bg-green-500 text-white p-4 rounded">2</div>
                <div className="bg-purple-500 text-white p-4 rounded">3</div>
              </div>
            </div>

            <div>
              <p className="text-sm font-semibold mb-3 text-zinc-700 dark:text-zinc-300">justify-items: stretch (default)</p>
              <div className="grid grid-cols-3 gap-4 bg-zinc-100 dark:bg-zinc-800 p-4 rounded" style={{ justifyItems: 'stretch' }}>
                <div className="bg-blue-500 text-white p-4 rounded text-center">Stretched</div>
                <div className="bg-green-500 text-white p-4 rounded text-center">Stretched</div>
                <div className="bg-purple-500 text-white p-4 rounded text-center">Stretched</div>
              </div>
            </div>
          </div>
        </ExampleBox>
      </section>

      {/* Practical Examples */}
      <section>
        <h2 className="text-2xl font-semibold text-zinc-900 dark:text-zinc-100 mb-4">Practical Grid Layouts</h2>

        <ExampleBox title="Real-World Grid Patterns">
          <div className="space-y-8">
            {/* Image Gallery */}
            <div>
              <h4 className="font-semibold mb-4 text-zinc-700 dark:text-zinc-300">Responsive Image Gallery</h4>
              <div className="grid gap-4" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))' }}>
                {[1, 2, 3, 4, 5, 6].map(n => (
                  <div key={n} className="bg-gradient-to-br from-blue-400 to-purple-500 aspect-square rounded-lg flex items-center justify-center text-white text-2xl font-bold">
                    {n}
                  </div>
                ))}
              </div>
            </div>

            {/* Dashboard */}
            <div>
              <h4 className="font-semibold mb-4 text-zinc-700 dark:text-zinc-300">Dashboard Layout</h4>
              <div className="grid gap-4" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))' }}>
                {['Users', 'Revenue', 'Orders', 'Traffic'].map(title => (
                  <div key={title} className="bg-white dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 rounded-lg p-6 shadow-md">
                    <h3 className="font-semibold text-lg mb-2 dark:text-zinc-100">{title}</h3>
                    <p className="text-3xl font-bold text-blue-600 dark:text-blue-400">1,234</p>
                    <p className="text-sm text-green-600 dark:text-green-400 mt-2">↑ 12% increase</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Complex Layout */}
            <div>
              <h4 className="font-semibold mb-4 text-zinc-700 dark:text-zinc-300">Magazine Layout</h4>
              <div className="grid grid-cols-4 grid-rows-4 gap-4 h-96">
                <div className="col-span-2 row-span-2 bg-gradient-to-br from-pink-500 to-orange-500 rounded-lg p-6 flex items-center justify-center text-white text-xl font-bold">
                  Featured Article
                </div>
                <div className="col-span-2 bg-blue-500 rounded-lg p-4 flex items-center justify-center text-white font-semibold">
                  Article 1
                </div>
                <div className="col-span-2 bg-green-500 rounded-lg p-4 flex items-center justify-center text-white font-semibold">
                  Article 2
                </div>
                <div className="bg-purple-500 rounded-lg p-4 flex items-center justify-center text-white font-semibold">
                  3
                </div>
                <div className="bg-cyan-500 rounded-lg p-4 flex items-center justify-center text-white font-semibold">
                  4
                </div>
                <div className="col-span-2 row-span-2 bg-gradient-to-br from-indigo-500 to-purple-500 rounded-lg p-6 flex items-center justify-center text-white text-lg font-bold">
                  Secondary Feature
                </div>
              </div>
            </div>
          </div>
        </ExampleBox>
      </section>

      <InfoBox type="success" title="Grid Best Practices">
        <ul className="space-y-2">
          <li>✓ <strong>Use Grid for two-dimensional layouts</strong> - When you need rows AND columns</li>
          <li>✓ <strong>Use fr units for flexible columns</strong> - Better than percentages with gap</li>
          <li>✓ <strong>auto-fit and minmax() for responsive grids</strong> - No media queries needed</li>
          <li>✓ <strong>Grid Template Areas for complex layouts</strong> - More readable and maintainable</li>
          <li>✓ <strong>Combine Grid and Flexbox</strong> - Grid for page layout, Flexbox for components</li>
          <li>✓ <strong>Use gap instead of margins</strong> - Cleaner spacing between items</li>
          <li>✓ <strong>Consider browser support</strong> - Grid works in all modern browsers (IE11 needs prefixes)</li>
          <li>✓ <strong>Implicit grid for unknown item counts</strong> - Let grid create rows automatically</li>
        </ul>
      </InfoBox>
    </div>
  );
}
