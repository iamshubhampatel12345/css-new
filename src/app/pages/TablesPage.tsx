import { CodeBlock } from '../components/CodeBlock';
import { ExampleBox } from '../components/ExampleBox';
import { InfoBox } from '../components/InfoBox';

export function TablesPage() {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-4xl font-bold text-zinc-900 dark:text-zinc-100 mb-4">CSS Tables</h1>
        <p className="text-lg text-zinc-600 dark:text-zinc-400">
          Style HTML tables for beautiful, readable presentation of tabular data with borders, striping, and responsive patterns.
        </p>
      </div>

      <InfoBox type="info" title="Tables Overview">
        HTML tables organize data in rows and columns. CSS provides properties for table layout, borders, spacing, and styling. Modern table design includes responsive patterns, striped rows, hover states, and sticky headers. Tables should only be used for tabular data, not page layouts.
      </InfoBox>

      <div className="bg-gradient-to-r from-indigo-50 to-blue-50 dark:from-indigo-950/30 dark:to-blue-950/30 border border-indigo-200 dark:border-indigo-800 rounded-xl p-6">
        <h3 className="text-xl font-semibold text-indigo-900 dark:text-indigo-300 mb-3">Definition</h3>
        <p className="text-zinc-700 dark:text-zinc-300 leading-relaxed">
          <strong className="text-indigo-700 dark:text-indigo-400">CSS Table Styling</strong> controls the appearance of HTML <code>&lt;table&gt;</code> elements.
          Key properties include: <strong>border-collapse</strong> (merge/separate borders), <strong>border-spacing</strong> (gap between cells),
          <strong>table-layout</strong> (fixed/auto sizing), and <strong>caption-side</strong> (caption position).
          Modern patterns include striped rows (:nth-child), hover effects, sticky headers (position: sticky), and responsive tables with overflow or card layouts on mobile.
        </p>
      </div>

      <section>
        <h2 className="text-2xl font-semibold text-zinc-900 dark:text-zinc-100 mb-4">Table Border Properties</h2>
        <p className="text-zinc-700 dark:text-zinc-300 mb-4">
          Control how table borders appear and whether cell borders collapse or remain separate.
        </p>

        <CodeBlock
          title="Table Border Styling"
          code={`/* Collapsed borders (single border between cells) */
table {
  border-collapse: collapse; /* Recommended */
  width: 100%;
}

th, td {
  border: 1px solid #ddd;
  padding: 12px;
  text-align: left;
}

/* Separate borders (double borders, spacing between) */
table {
  border-collapse: separate;
  border-spacing: 10px; /* Gap between cells */
}

/* Border only on specific sides */
table {
  border-collapse: collapse;
}

th, td {
  border-bottom: 1px solid #ddd; /* Only bottom border */
}

/* Thick outer border, thin inner */
table {
  border: 2px solid #333;
  border-collapse: collapse;
}

th, td {
  border: 1px solid #ddd;
  padding: 12px;
}

/* No borders */
table {
  border-collapse: collapse;
}

th, td {
  border: none;
  padding: 12px;
}`}
        />

        <ExampleBox title="Border Style Comparisons">
          <div className="space-y-8">
            <div>
              <p className="text-sm font-semibold mb-3 text-zinc-700 dark:text-zinc-300">border-collapse: collapse (Recommended)</p>
              <table className="w-full border-collapse border border-zinc-300 dark:border-zinc-600">
                <thead>
                  <tr className="bg-zinc-100 dark:bg-zinc-800">
                    <th className="border border-zinc-300 dark:border-zinc-600 p-3 text-left dark:text-zinc-100">Header 1</th>
                    <th className="border border-zinc-300 dark:border-zinc-600 p-3 text-left dark:text-zinc-100">Header 2</th>
                    <th className="border border-zinc-300 dark:border-zinc-600 p-3 text-left dark:text-zinc-100">Header 3</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td className="border border-zinc-300 dark:border-zinc-600 p-3 dark:text-zinc-200">Data 1</td>
                    <td className="border border-zinc-300 dark:border-zinc-600 p-3 dark:text-zinc-200">Data 2</td>
                    <td className="border border-zinc-300 dark:border-zinc-600 p-3 dark:text-zinc-200">Data 3</td>
                  </tr>
                  <tr>
                    <td className="border border-zinc-300 dark:border-zinc-600 p-3 dark:text-zinc-200">Data 4</td>
                    <td className="border border-zinc-300 dark:border-zinc-600 p-3 dark:text-zinc-200">Data 5</td>
                    <td className="border border-zinc-300 dark:border-zinc-600 p-3 dark:text-zinc-200">Data 6</td>
                  </tr>
                </tbody>
              </table>
            </div>

            <div>
              <p className="text-sm font-semibold mb-3 text-zinc-700 dark:text-zinc-300">border-collapse: separate with spacing</p>
              <table className="w-full" style={{ borderCollapse: 'separate', borderSpacing: '8px' }}>
                <thead>
                  <tr>
                    <th className="bg-zinc-100 dark:bg-zinc-800 border border-zinc-300 dark:border-zinc-600 p-3 text-left dark:text-zinc-100">Header 1</th>
                    <th className="bg-zinc-100 dark:bg-zinc-800 border border-zinc-300 dark:border-zinc-600 p-3 text-left dark:text-zinc-100">Header 2</th>
                    <th className="bg-zinc-100 dark:bg-zinc-800 border border-zinc-300 dark:border-zinc-600 p-3 text-left dark:text-zinc-100">Header 3</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td className="border border-zinc-300 dark:border-zinc-600 p-3 dark:text-zinc-200">Data 1</td>
                    <td className="border border-zinc-300 dark:border-zinc-600 p-3 dark:text-zinc-200">Data 2</td>
                    <td className="border border-zinc-300 dark:border-zinc-600 p-3 dark:text-zinc-200">Data 3</td>
                  </tr>
                  <tr>
                    <td className="border border-zinc-300 dark:border-zinc-600 p-3 dark:text-zinc-200">Data 4</td>
                    <td className="border border-zinc-300 dark:border-zinc-600 p-3 dark:text-zinc-200">Data 5</td>
                    <td className="border border-zinc-300 dark:border-zinc-600 p-3 dark:text-zinc-200">Data 6</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </ExampleBox>
      </section>

      <section>
        <h2 className="text-2xl font-semibold text-zinc-900 dark:text-zinc-100 mb-4">Table Header Styling</h2>
        <p className="text-zinc-700 dark:text-zinc-300 mb-4">
          Style table headers (&lt;th&gt;) to distinguish them from regular cells.
        </p>

        <CodeBlock
          title="Table Header Styles"
          code={`/* Basic header styling */
th {
  background-color: #3498db;
  color: white;
  font-weight: 600;
  text-align: left;
  padding: 12px;
}

/* Gradient header */
thead {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
}

/* Dark header */
th {
  background-color: #1f2937;
  color: white;
  border-bottom: 2px solid #3b82f6;
}

/* Minimal header */
th {
  background-color: transparent;
  border-bottom: 2px solid #e5e7eb;
  font-weight: 600;
  color: #374151;
  padding-bottom: 12px;
}

/* Header with text transform */
th {
  background-color: #f3f4f6;
  color: #374151;
  text-transform: uppercase;
  font-size: 0.875rem;
  letter-spacing: 0.05em;
  font-weight: 600;
}`}
        />

        <ExampleBox title="Header Style Variations">
          <div className="space-y-6">
            <div>
              <p className="text-sm font-semibold mb-3 text-zinc-700 dark:text-zinc-300">Blue Header</p>
              <table className="w-full border-collapse">
                <thead>
                  <tr className="bg-blue-600">
                    <th className="p-3 text-left text-white">Name</th>
                    <th className="p-3 text-left text-white">Email</th>
                    <th className="p-3 text-left text-white">Role</th>
                  </tr>
                </thead>
                <tbody>
                  <tr className="border-b border-zinc-200 dark:border-zinc-700">
                    <td className="p-3 dark:text-zinc-200">John Doe</td>
                    <td className="p-3 dark:text-zinc-200">john@example.com</td>
                    <td className="p-3 dark:text-zinc-200">Developer</td>
                  </tr>
                  <tr className="border-b border-zinc-200 dark:border-zinc-700">
                    <td className="p-3 dark:text-zinc-200">Jane Smith</td>
                    <td className="p-3 dark:text-zinc-200">jane@example.com</td>
                    <td className="p-3 dark:text-zinc-200">Designer</td>
                  </tr>
                </tbody>
              </table>
            </div>

            <div>
              <p className="text-sm font-semibold mb-3 text-zinc-700 dark:text-zinc-300">Minimal Header (Border Only)</p>
              <table className="w-full border-collapse">
                <thead>
                  <tr>
                    <th className="p-3 text-left border-b-2 border-zinc-300 dark:border-zinc-600 font-semibold dark:text-zinc-100">Product</th>
                    <th className="p-3 text-left border-b-2 border-zinc-300 dark:border-zinc-600 font-semibold dark:text-zinc-100">Price</th>
                    <th className="p-3 text-left border-b-2 border-zinc-300 dark:border-zinc-600 font-semibold dark:text-zinc-100">Stock</th>
                  </tr>
                </thead>
                <tbody>
                  <tr className="border-b border-zinc-200 dark:border-zinc-700">
                    <td className="p-3 dark:text-zinc-200">Widget</td>
                    <td className="p-3 dark:text-zinc-200">$29.99</td>
                    <td className="p-3 dark:text-zinc-200">In Stock</td>
                  </tr>
                  <tr className="border-b border-zinc-200 dark:border-zinc-700">
                    <td className="p-3 dark:text-zinc-200">Gadget</td>
                    <td className="p-3 dark:text-zinc-200">$49.99</td>
                    <td className="p-3 dark:text-zinc-200">Limited</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </ExampleBox>
      </section>

      <section>
        <h2 className="text-2xl font-semibold text-zinc-900 dark:text-zinc-100 mb-4">Striped Rows (Zebra Stripes)</h2>
        <p className="text-zinc-700 dark:text-zinc-300 mb-4">
          Alternate row colors improve readability in large tables using :nth-child selector.
        </p>

        <CodeBlock
          title="Striped Row Patterns"
          code={`/* Stripe odd rows */
tbody tr:nth-child(odd) {
  background-color: #f9fafb;
}

/* Stripe even rows */
tbody tr:nth-child(even) {
  background-color: #f3f4f6;
}

/* Stripe with hover */
tbody tr:nth-child(odd) {
  background-color: #f9fafb;
}

tbody tr:hover {
  background-color: #e5e7eb;
}

/* Different stripe pattern (every 3rd row) */
tbody tr:nth-child(3n) {
  background-color: #f3f4f6;
}

/* Dark mode stripes */
.dark tbody tr:nth-child(odd) {
  background-color: rgba(255, 255, 255, 0.05);
}

.dark tbody tr:hover {
  background-color: rgba(255, 255, 255, 0.1);
}`}
        />

        <ExampleBox title="Striped Table Examples">
          <div className="space-y-6">
            <div>
              <p className="text-sm font-semibold mb-3 text-zinc-700 dark:text-zinc-300">Standard Striped Table</p>
              <table className="w-full border-collapse">
                <thead>
                  <tr className="bg-zinc-800 text-white dark:bg-zinc-700">
                    <th className="p-3 text-left">Name</th>
                    <th className="p-3 text-left">Department</th>
                    <th className="p-3 text-left">Salary</th>
                  </tr>
                </thead>
                <tbody>
                  {[
                    ['Alice Johnson', 'Engineering', '$95,000'],
                    ['Bob Williams', 'Marketing', '$75,000'],
                    ['Carol Davis', 'Sales', '$82,000'],
                    ['David Brown', 'Engineering', '$98,000'],
                    ['Eve Martinez', 'HR', '$70,000'],
                  ].map((row, i) => (
                    <tr 
                      key={i}
                      className={`border-b border-zinc-200 dark:border-zinc-700 hover:bg-zinc-100 dark:hover:bg-zinc-700 transition-colors ${
                        i % 2 === 0 ? 'bg-zinc-50 dark:bg-zinc-800/50' : ''
                      }`}
                    >
                      <td className="p-3 dark:text-zinc-200">{row[0]}</td>
                      <td className="p-3 dark:text-zinc-200">{row[1]}</td>
                      <td className="p-3 dark:text-zinc-200">{row[2]}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </ExampleBox>
      </section>

      <section>
        <h2 className="text-2xl font-semibold text-zinc-900 dark:text-zinc-100 mb-4">Hover Effects</h2>
        <p className="text-zinc-700 dark:text-zinc-300 mb-4">
          Add hover states to rows for better interactivity and data tracking.
        </p>

        <CodeBlock
          title="Table Hover States"
          code={`/* Basic row hover */
tbody tr:hover {
  background-color: #f3f4f6;
}

/* Hover with transition */
tbody tr {
  transition: background-color 0.2s ease;
}

tbody tr:hover {
  background-color: #dbeafe;
  cursor: pointer;
}

/* Hover with scale effect (modern) */
tbody tr {
  transition: all 0.2s ease;
}

tbody tr:hover {
  background-color: #e0f2fe;
  transform: scale(1.01);
  box-shadow: 0 2px 8px rgba(0,0,0,0.1);
}

/* Cell hover */
td:hover {
  background-color: #fef3c7;
  cursor: pointer;
}

/* Hover with border */
tbody tr {
  border-left: 3px solid transparent;
  transition: all 0.2s ease;
}

tbody tr:hover {
  border-left-color: #3b82f6;
  background-color: #eff6ff;
}`}
        />

        <ExampleBox title="Interactive Hover Table">
          <table className="w-full border-collapse">
            <thead>
              <tr className="bg-blue-600">
                <th className="p-3 text-left text-white">Product</th>
                <th className="p-3 text-left text-white">Category</th>
                <th className="p-3 text-left text-white">Status</th>
              </tr>
            </thead>
            <tbody>
              {[
                ['Laptop Pro', 'Electronics', 'Available'],
                ['Office Chair', 'Furniture', 'Low Stock'],
                ['Coffee Maker', 'Appliances', 'Available'],
                ['Desk Lamp', 'Furniture', 'Out of Stock'],
              ].map((row, i) => (
                <tr 
                  key={i}
                  className="border-b border-zinc-200 dark:border-zinc-700 hover:bg-blue-50 dark:hover:bg-blue-950/20 transition-colors cursor-pointer"
                >
                  <td className="p-3 dark:text-zinc-200">{row[0]}</td>
                  <td className="p-3 dark:text-zinc-200">{row[1]}</td>
                  <td className="p-3">
                    <span className={`px-2 py-1 rounded text-xs font-semibold ${
                      row[2] === 'Available' ? 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400' :
                      row[2] === 'Low Stock' ? 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-400' :
                      'bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-400'
                    }`}>
                      {row[2]}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </ExampleBox>
      </section>

      <section>
        <h2 className="text-2xl font-semibold text-zinc-900 dark:text-zinc-100 mb-4">Responsive Tables</h2>
        <p className="text-zinc-700 dark:text-zinc-300 mb-4">
          Make tables work on small screens with horizontal scroll or card layout patterns.
        </p>

        <CodeBlock
          title="Responsive Table Techniques"
          code={`/* Method 1: Horizontal scroll (simple) */
.table-container {
  overflow-x: auto;
  -webkit-overflow-scrolling: touch; /* Smooth scrolling on iOS */
}

table {
  min-width: 600px; /* Ensure table doesn't shrink too much */
}

/* Method 2: Stacked on mobile */
@media (max-width: 640px) {
  table, thead, tbody, th, td, tr {
    display: block;
  }
  
  thead tr {
    position: absolute;
    top: -9999px;
    left: -9999px;
  }
  
  tr {
    margin-bottom: 16px;
    border: 1px solid #ddd;
    border-radius: 8px;
    padding: 8px;
  }
  
  td {
    position: relative;
    padding-left: 50%;
    border: none;
    border-bottom: 1px solid #eee;
  }
  
  td:before {
    content: attr(data-label);
    position: absolute;
    left: 6px;
    width: 45%;
    padding-right: 10px;
    font-weight: bold;
    text-align: left;
  }
}

/* Method 3: Card layout on mobile */
@media (max-width: 640px) {
  .responsive-table {
    display: grid;
    grid-template-columns: 1fr;
    gap: 16px;
  }
  
  .responsive-table tr {
    display: grid;
    grid-template-columns: 1fr;
    gap: 8px;
    padding: 16px;
    background: white;
    border-radius: 8px;
    box-shadow: 0 2px 4px rgba(0,0,0,0.1);
  }
}`}
        />

        <div className="bg-zinc-100 dark:bg-zinc-800 p-6 rounded-lg">
          <p className="text-sm font-semibold mb-4 text-zinc-700 dark:text-zinc-300">
            Horizontal Scroll Table (try on mobile or resize window)
          </p>
          <div className="overflow-x-auto">
            <table className="w-full border-collapse min-w-[600px]">
              <thead>
                <tr className="bg-purple-600">
                  <th className="p-3 text-left text-white whitespace-nowrap">Customer Name</th>
                  <th className="p-3 text-left text-white whitespace-nowrap">Email Address</th>
                  <th className="p-3 text-left text-white whitespace-nowrap">Order Number</th>
                  <th className="p-3 text-left text-white whitespace-nowrap">Order Date</th>
                  <th className="p-3 text-left text-white whitespace-nowrap">Total Amount</th>
                  <th className="p-3 text-left text-white whitespace-nowrap">Status</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-zinc-200 dark:border-zinc-700">
                  <td className="p-3 dark:text-zinc-200">John Anderson</td>
                  <td className="p-3 dark:text-zinc-200">john@example.com</td>
                  <td className="p-3 dark:text-zinc-200">#12345</td>
                  <td className="p-3 dark:text-zinc-200">2024-03-15</td>
                  <td className="p-3 dark:text-zinc-200">$159.99</td>
                  <td className="p-3 dark:text-zinc-200">Shipped</td>
                </tr>
                <tr className="border-b border-zinc-200 dark:border-zinc-700">
                  <td className="p-3 dark:text-zinc-200">Sarah Williams</td>
                  <td className="p-3 dark:text-zinc-200">sarah@example.com</td>
                  <td className="p-3 dark:text-zinc-200">#12346</td>
                  <td className="p-3 dark:text-zinc-200">2024-03-16</td>
                  <td className="p-3 dark:text-zinc-200">$89.50</td>
                  <td className="p-3 dark:text-zinc-200">Processing</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-2">
            Scroll horizontally to see all columns →
          </p>
        </div>

        <InfoBox type="tip" title="Responsive Table Strategies">
          <ul className="space-y-1">
            <li>• <strong>Small tables:</strong> Use horizontal scroll with overflow-x: auto</li>
            <li>• <strong>Medium tables:</strong> Hide less important columns on mobile</li>
            <li>• <strong>Large tables:</strong> Convert to card layout on mobile</li>
            <li>• <strong>Data-heavy tables:</strong> Provide download/export option</li>
          </ul>
        </InfoBox>
      </section>

      <section>
        <h2 className="text-2xl font-semibold text-zinc-900 dark:text-zinc-100 mb-4">Table Best Practices</h2>

        <ExampleBox title="Modern Table Design">
          <div className="space-y-6">
            <div>
              <h4 className="font-semibold mb-4 text-zinc-700 dark:text-zinc-300">Professional Data Table</h4>
              <div className="border border-zinc-200 dark:border-zinc-700 rounded-lg overflow-hidden">
                <table className="w-full border-collapse">
                  <thead>
                    <tr className="bg-gradient-to-r from-blue-600 to-blue-700">
                      <th className="p-4 text-left text-white font-semibold">Employee</th>
                      <th className="p-4 text-left text-white font-semibold">Position</th>
                      <th className="p-4 text-left text-white font-semibold">Department</th>
                      <th className="p-4 text-left text-white font-semibold">Salary</th>
                      <th className="p-4 text-left text-white font-semibold">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {[
                      ['Michael Scott', 'Regional Manager', 'Management', '$85,000'],
                      ['Jim Halpert', 'Sales Representative', 'Sales', '$62,000'],
                      ['Pam Beesly', 'Receptionist', 'Administration', '$45,000'],
                      ['Dwight Schrute', 'Sales Representative', 'Sales', '$68,000'],
                    ].map((row, i) => (
                      <tr 
                        key={i}
                        className={`border-b border-zinc-200 dark:border-zinc-700 hover:bg-blue-50 dark:hover:bg-blue-950/20 transition-colors ${
                          i % 2 === 0 ? 'bg-white dark:bg-zinc-900' : 'bg-zinc-50 dark:bg-zinc-800/50'
                        }`}
                      >
                        <td className="p-4 font-medium dark:text-zinc-100">{row[0]}</td>
                        <td className="p-4 text-zinc-600 dark:text-zinc-400">{row[1]}</td>
                        <td className="p-4 text-zinc-600 dark:text-zinc-400">{row[2]}</td>
                        <td className="p-4 font-semibold text-green-600 dark:text-green-400">{row[3]}</td>
                        <td className="p-4">
                          <button className="text-blue-600 dark:text-blue-400 hover:text-blue-800 dark:hover:text-blue-300 text-sm font-medium">
                            View Details
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </ExampleBox>
      </section>

      <InfoBox type="success" title="Table Styling Best Practices">
        <ul className="space-y-2">
          <li>✓ <strong>Use border-collapse: collapse</strong> - Cleaner appearance with single borders</li>
          <li>✓ <strong>Add adequate padding</strong> - Minimum 12px for readability</li>
          <li>✓ <strong>Style headers distinctly</strong> - Background color or border to separate from data</li>
          <li>✓ <strong>Use striped rows</strong> - Improves readability in tables with many rows</li>
          <li>✓ <strong>Add hover states</strong> - Helps users track across columns</li>
          <li>✓ <strong>Make tables responsive</strong> - Horizontal scroll or mobile-friendly layout</li>
          <li>✓ <strong>Use semantic HTML</strong> - &lt;thead&gt;, &lt;tbody&gt;, &lt;th&gt; for accessibility</li>
          <li>✓ <strong>Align numbers right</strong> - Makes comparing values easier</li>
          <li>✓ <strong>Consider dark mode</strong> - Ensure sufficient contrast in both themes</li>
        </ul>
      </InfoBox>
    </div>
  );
}
