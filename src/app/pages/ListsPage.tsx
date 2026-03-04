import { CodeBlock } from '../components/CodeBlock';
import { ExampleBox } from '../components/ExampleBox';
import { InfoBox } from '../components/InfoBox';
import { Check, X, Star, ArrowRight } from 'lucide-react';

export function ListsPage() {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-4xl font-bold text-zinc-900 dark:text-zinc-100 mb-4">CSS Lists</h1>
        <p className="text-lg text-zinc-600 dark:text-zinc-400">
          Style ordered and unordered lists with custom markers, positioning, and modern list patterns.
        </p>
      </div>

      <InfoBox type="info" title="Lists Overview">
        Lists organize related items in ordered (numbered) or unordered (bulleted) format. CSS provides properties to control list markers (bullets/numbers), positioning, and styling. Modern approaches include custom markers, icon lists, and removing default styling for navigation menus.
      </InfoBox>

      <div className="bg-gradient-to-r from-teal-50 to-emerald-50 dark:from-teal-950/30 dark:to-emerald-950/30 border border-teal-200 dark:border-teal-800 rounded-xl p-6">
        <h3 className="text-xl font-semibold text-teal-900 dark:text-teal-300 mb-3">Definition</h3>
        <p className="text-zinc-700 dark:text-zinc-300 leading-relaxed">
          <strong className="text-teal-700 dark:text-teal-400">CSS List Styling</strong> controls the appearance of <code>&lt;ul&gt;</code> (unordered) and <code>&lt;ol&gt;</code> (ordered) lists.
          The <strong>list-style-type</strong> property sets marker style (disc, circle, decimal, etc.),
          <strong>list-style-position</strong> controls marker placement (inside/outside), and
          <strong>list-style-image</strong> allows custom marker images. Modern patterns include removing default styles for navigation,
          using custom icons as markers, and creating styled list components.
        </p>
      </div>

      <section>
        <h2 className="text-2xl font-semibold text-zinc-900 dark:text-zinc-100 mb-4">List Style Type</h2>
        <p className="text-zinc-700 dark:text-zinc-300 mb-4">
          The <code className="bg-zinc-200 dark:bg-zinc-700 px-2 py-1 rounded">list-style-type</code> property sets the marker style for list items.
        </p>

        <CodeBlock
          title="List Style Type Options"
          code={`/* Unordered list markers */
ul.disc { list-style-type: disc; }         /* Filled circle (default) */
ul.circle { list-style-type: circle; }     /* Empty circle */
ul.square { list-style-type: square; }     /* Filled square */
ul.none { list-style-type: none; }         /* No marker */

/* Ordered list markers */
ol.decimal { list-style-type: decimal; }           /* 1, 2, 3... (default) */
ol.decimal-zero { list-style-type: decimal-leading-zero; } /* 01, 02, 03... */
ol.lower-roman { list-style-type: lower-roman; }   /* i, ii, iii... */
ol.upper-roman { list-style-type: upper-roman; }   /* I, II, III... */
ol.lower-alpha { list-style-type: lower-alpha; }   /* a, b, c... */
ol.upper-alpha { list-style-type: upper-alpha; }   /* A, B, C... */
ol.lower-greek { list-style-type: lower-greek; }   /* α, β, γ... */

/* Special markers */
ol.hiragana { list-style-type: hiragana; }         /* Japanese */
ol.katakana { list-style-type: katakana; }         /* Japanese */
ol.hebrew { list-style-type: hebrew; }             /* Hebrew numerals */

/* Remove all list styling */
ul.no-style {
  list-style: none;
  padding: 0;
  margin: 0;
}`}
        />

        <ExampleBox title="List Style Type Gallery">
          <div className="grid md:grid-cols-2 gap-8">
            <div className="space-y-6">
              <div>
                <h4 className="font-semibold mb-3 text-zinc-700 dark:text-zinc-300">Unordered Lists</h4>
                <div className="space-y-4 bg-zinc-100 dark:bg-zinc-800 p-4 rounded-lg">
                  <div>
                    <p className="text-xs text-zinc-600 dark:text-zinc-400 mb-1">list-style-type: disc</p>
                    <ul className="list-disc list-inside space-y-1">
                      <li className="dark:text-zinc-200">First item</li>
                      <li className="dark:text-zinc-200">Second item</li>
                      <li className="dark:text-zinc-200">Third item</li>
                    </ul>
                  </div>
                  <div>
                    <p className="text-xs text-zinc-600 dark:text-zinc-400 mb-1">list-style-type: circle</p>
                    <ul className="space-y-1" style={{ listStyleType: 'circle', paddingLeft: '20px' }}>
                      <li className="dark:text-zinc-200">First item</li>
                      <li className="dark:text-zinc-200">Second item</li>
                      <li className="dark:text-zinc-200">Third item</li>
                    </ul>
                  </div>
                  <div>
                    <p className="text-xs text-zinc-600 dark:text-zinc-400 mb-1">list-style-type: square</p>
                    <ul className="space-y-1" style={{ listStyleType: 'square', paddingLeft: '20px' }}>
                      <li className="dark:text-zinc-200">First item</li>
                      <li className="dark:text-zinc-200">Second item</li>
                      <li className="dark:text-zinc-200">Third item</li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>

            <div className="space-y-6">
              <div>
                <h4 className="font-semibold mb-3 text-zinc-700 dark:text-zinc-300">Ordered Lists</h4>
                <div className="space-y-4 bg-zinc-100 dark:bg-zinc-800 p-4 rounded-lg">
                  <div>
                    <p className="text-xs text-zinc-600 dark:text-zinc-400 mb-1">decimal (1, 2, 3)</p>
                    <ol className="list-decimal list-inside space-y-1">
                      <li className="dark:text-zinc-200">First item</li>
                      <li className="dark:text-zinc-200">Second item</li>
                      <li className="dark:text-zinc-200">Third item</li>
                    </ol>
                  </div>
                  <div>
                    <p className="text-xs text-zinc-600 dark:text-zinc-400 mb-1">upper-roman (I, II, III)</p>
                    <ol className="space-y-1" style={{ listStyleType: 'upper-roman', paddingLeft: '30px' }}>
                      <li className="dark:text-zinc-200">First item</li>
                      <li className="dark:text-zinc-200">Second item</li>
                      <li className="dark:text-zinc-200">Third item</li>
                    </ol>
                  </div>
                  <div>
                    <p className="text-xs text-zinc-600 dark:text-zinc-400 mb-1">lower-alpha (a, b, c)</p>
                    <ol className="space-y-1" style={{ listStyleType: 'lower-alpha', paddingLeft: '20px' }}>
                      <li className="dark:text-zinc-200">First item</li>
                      <li className="dark:text-zinc-200">Second item</li>
                      <li className="dark:text-zinc-200">Third item</li>
                    </ol>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </ExampleBox>
      </section>

      <section>
        <h2 className="text-2xl font-semibold text-zinc-900 dark:text-zinc-100 mb-4">List Style Position</h2>
        <p className="text-zinc-700 dark:text-zinc-300 mb-4">
          Control whether markers appear inside or outside the list item's content box.
        </p>

        <CodeBlock
          title="List Style Position"
          code={`/* Outside (default) - marker outside content box */
ul {
  list-style-position: outside;
  /* Marker hangs outside, text aligns */
}

/* Inside - marker inside content box */
ul {
  list-style-position: inside;
  /* Marker and text flow together */
}

/* Visual difference */
.list-outside {
  list-style-position: outside;
  padding-left: 20px; /* Space for markers */
}

.list-inside {
  list-style-position: inside;
  padding-left: 0; /* No extra space needed */
}`}
        />

        <ExampleBox title="Position Comparison">
          <div className="grid md:grid-cols-2 gap-6">
            <div className="bg-zinc-100 dark:bg-zinc-800 p-6 rounded-lg">
              <p className="text-sm font-semibold mb-3 text-zinc-700 dark:text-zinc-300">outside (default)</p>
              <ul className="list-disc space-y-2" style={{ listStylePosition: 'outside', paddingLeft: '20px' }}>
                <li className="dark:text-zinc-200">Marker is outside the content box. Text aligns nicely when wrapping to multiple lines.</li>
                <li className="dark:text-zinc-200">Second item</li>
                <li className="dark:text-zinc-200">Third item</li>
              </ul>
            </div>

            <div className="bg-zinc-100 dark:bg-zinc-800 p-6 rounded-lg">
              <p className="text-sm font-semibold mb-3 text-zinc-700 dark:text-zinc-300">inside</p>
              <ul className="list-disc space-y-2" style={{ listStylePosition: 'inside' }}>
                <li className="dark:text-zinc-200">Marker is inside the content box. Text wraps under the marker when it goes to multiple lines.</li>
                <li className="dark:text-zinc-200">Second item</li>
                <li className="dark:text-zinc-200">Third item</li>
              </ul>
            </div>
          </div>
        </ExampleBox>
      </section>

      <section>
        <h2 className="text-2xl font-semibold text-zinc-900 dark:text-zinc-100 mb-4">Custom List Markers</h2>
        <p className="text-zinc-700 dark:text-zinc-300 mb-4">
          Create custom markers using images, emojis, or CSS pseudo-elements.
        </p>

        <CodeBlock
          title="Custom Marker Techniques"
          code={`/* Method 1: list-style-image */
ul.custom-image {
  list-style-image: url('/images/check.png');
}

/* Method 2: ::marker pseudo-element (modern) */
li::marker {
  content: '✓ ';
  color: #10b981;
  font-size: 1.2em;
}

/* Different colors for each item */
li:nth-child(1)::marker { color: #3b82f6; }
li:nth-child(2)::marker { color: #10b981; }
li:nth-child(3)::marker { color: #f59e0b; }

/* Method 3: Remove marker, use ::before */
ul {
  list-style: none;
  padding-left: 0;
}

li::before {
  content: '→ ';
  color: #3b82f6;
  font-weight: bold;
  margin-right: 8px;
}

/* Icon markers with ::before */
li::before {
  content: '⭐';
  margin-right: 8px;
}

/* Custom numbered list */
ol {
  list-style: none;
  counter-reset: custom-counter;
}

ol li {
  counter-increment: custom-counter;
}

ol li::before {
  content: counter(custom-counter) '. ';
  color: #3b82f6;
  font-weight: bold;
  margin-right: 8px;
}`}
        />

        <ExampleBox title="Custom List Markers">
          <div className="space-y-8">
            <div>
              <h4 className="font-semibold mb-4 text-zinc-700 dark:text-zinc-300">Emoji Markers</h4>
              <div className="grid md:grid-cols-2 gap-6">
                <ul className="list-none space-y-2">
                  <li className="dark:text-zinc-200">✓ Completed task</li>
                  <li className="dark:text-zinc-200">✓ Another done item</li>
                  <li className="dark:text-zinc-200">✓ Finished work</li>
                </ul>
                <ul className="list-none space-y-2">
                  <li className="dark:text-zinc-200">⭐ Star item</li>
                  <li className="dark:text-zinc-200">⭐ Featured item</li>
                  <li className="dark:text-zinc-200">⭐ Important item</li>
                </ul>
              </div>
            </div>

            <div>
              <h4 className="font-semibold mb-4 text-zinc-700 dark:text-zinc-300">Colored Markers with ::marker</h4>
              <ul className="list-disc list-inside space-y-2">
                <li className="dark:text-zinc-200" style={{ color: '#3b82f6' }}>
                  <span className="text-zinc-900 dark:text-zinc-200">Blue marker</span>
                </li>
                <li className="dark:text-zinc-200" style={{ color: '#10b981' }}>
                  <span className="text-zinc-900 dark:text-zinc-200">Green marker</span>
                </li>
                <li className="dark:text-zinc-200" style={{ color: '#f59e0b' }}>
                  <span className="text-zinc-900 dark:text-zinc-200">Orange marker</span>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="font-semibold mb-4 text-zinc-700 dark:text-zinc-300">Icon Lists with Components</h4>
              <ul className="list-none space-y-3">
                <li className="flex items-start gap-3">
                  <Check className="w-5 h-5 text-green-500 flex-shrink-0 mt-0.5" />
                  <span className="dark:text-zinc-200">Task completed successfully with green checkmark</span>
                </li>
                <li className="flex items-start gap-3">
                  <X className="w-5 h-5 text-red-500 flex-shrink-0 mt-0.5" />
                  <span className="dark:text-zinc-200">Task failed or cancelled with red X</span>
                </li>
                <li className="flex items-start gap-3">
                  <Star className="w-5 h-5 text-yellow-500 flex-shrink-0 mt-0.5" />
                  <span className="dark:text-zinc-200">Important or featured item with star</span>
                </li>
              </ul>
            </div>
          </div>
        </ExampleBox>
      </section>

      <section>
        <h2 className="text-2xl font-semibold text-zinc-900 dark:text-zinc-100 mb-4">Nested Lists</h2>
        <p className="text-zinc-700 dark:text-zinc-300 mb-4">
          Style multi-level lists with different markers for each level.
        </p>

        <CodeBlock
          title="Nested List Styling"
          code={`/* Different markers per level */
ul { list-style-type: disc; }
ul ul { list-style-type: circle; }
ul ul ul { list-style-type: square; }

/* Ordered list with sub-items */
ol { list-style-type: decimal; }
ol ol { list-style-type: lower-alpha; }
ol ol ol { list-style-type: lower-roman; }

/* Custom indentation */
ul ul {
  padding-left: 30px;
}

/* Styled nested list */
.nested-list > li {
  margin-bottom: 8px;
}

.nested-list > li > ul {
  margin-top: 4px;
  padding-left: 24px;
}

.nested-list > li > ul > li {
  color: #666;
  font-size: 0.95em;
}`}
        />

        <ExampleBox title="Nested List Examples">
          <div className="grid md:grid-cols-2 gap-6">
            <div className="bg-zinc-100 dark:bg-zinc-800 p-6 rounded-lg">
              <h4 className="font-semibold mb-3 text-zinc-700 dark:text-zinc-300">Unordered Nested</h4>
              <ul className="list-disc list-outside space-y-2" style={{ paddingLeft: '20px' }}>
                <li className="dark:text-zinc-200">
                  Level 1 item
                  <ul className="list-circle mt-2 space-y-1" style={{ paddingLeft: '20px' }}>
                    <li className="dark:text-zinc-300">Level 2 item</li>
                    <li className="dark:text-zinc-300">
                      Level 2 item
                      <ul className="list-square mt-1 space-y-1" style={{ paddingLeft: '20px' }}>
                        <li className="dark:text-zinc-400 text-sm">Level 3 item</li>
                        <li className="dark:text-zinc-400 text-sm">Level 3 item</li>
                      </ul>
                    </li>
                  </ul>
                </li>
                <li className="dark:text-zinc-200">Level 1 item</li>
              </ul>
            </div>

            <div className="bg-zinc-100 dark:bg-zinc-800 p-6 rounded-lg">
              <h4 className="font-semibold mb-3 text-zinc-700 dark:text-zinc-300">Ordered Nested</h4>
              <ol className="list-decimal list-outside space-y-2" style={{ paddingLeft: '20px' }}>
                <li className="dark:text-zinc-200">
                  First item
                  <ol className="mt-2 space-y-1" style={{ listStyleType: 'lower-alpha', paddingLeft: '20px' }}>
                    <li className="dark:text-zinc-300">Sub-item a</li>
                    <li className="dark:text-zinc-300">Sub-item b</li>
                  </ol>
                </li>
                <li className="dark:text-zinc-200">Second item</li>
                <li className="dark:text-zinc-200">Third item</li>
              </ol>
            </div>
          </div>
        </ExampleBox>
      </section>

      <section>
        <h2 className="text-2xl font-semibold text-zinc-900 dark:text-zinc-100 mb-4">Practical List Patterns</h2>

        <ExampleBox title="Real-World List Designs">
          <div className="space-y-8">
            {/* Feature List */}
            <div>
              <h4 className="font-semibold mb-4 text-zinc-700 dark:text-zinc-300">Feature List</h4>
              <ul className="list-none space-y-3">
                {[
                  'Fast performance with optimized code',
                  'Responsive design for all devices',
                  'Secure authentication and data protection',
                  'Easy to use interface'
                ].map((feature, i) => (
                  <li key={i} className="flex items-start gap-3 p-3 bg-green-50 dark:bg-green-950/20 rounded-lg">
                    <Check className="w-5 h-5 text-green-500 flex-shrink-0 mt-0.5" />
                    <span className="text-zinc-700 dark:text-zinc-300">{feature}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Steps List */}
            <div>
              <h4 className="font-semibold mb-4 text-zinc-700 dark:text-zinc-300">Step-by-Step Guide</h4>
              <ol className="list-none space-y-4">
                {[
                  { title: 'Create Account', desc: 'Sign up with your email' },
                  { title: 'Verify Email', desc: 'Click the link in your inbox' },
                  { title: 'Complete Profile', desc: 'Add your personal information' },
                  { title: 'Start Using', desc: 'Begin exploring features' }
                ].map((step, i) => (
                  <li key={i} className="flex gap-4">
                    <div className="flex-shrink-0 w-8 h-8 bg-blue-500 text-white rounded-full flex items-center justify-center font-bold">
                      {i + 1}
                    </div>
                    <div>
                      <h5 className="font-semibold dark:text-zinc-100">{step.title}</h5>
                      <p className="text-sm text-zinc-600 dark:text-zinc-400">{step.desc}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>

            {/* Navigation List */}
            <div>
              <h4 className="font-semibold mb-4 text-zinc-700 dark:text-zinc-300">Navigation List (No Markers)</h4>
              <ul className="list-none space-y-2 bg-zinc-100 dark:bg-zinc-800 p-4 rounded-lg">
                {['Dashboard', 'Projects', 'Team', 'Settings'].map(item => (
                  <li key={item}>
                    <a href="#" className="flex items-center gap-2 p-2 rounded hover:bg-white dark:hover:bg-zinc-700 transition-colors group">
                      <ArrowRight className="w-4 h-4 text-zinc-400 group-hover:text-blue-500 group-hover:translate-x-1 transition-all" />
                      <span className="text-zinc-700 dark:text-zinc-300 group-hover:text-blue-600 dark:group-hover:text-blue-400">{item}</span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </ExampleBox>
      </section>

      <section>
        <h2 className="text-2xl font-semibold text-zinc-900 dark:text-zinc-100 mb-4">Removing List Styling</h2>
        <p className="text-zinc-700 dark:text-zinc-300 mb-4">
          Remove default list styling for navigation menus and custom designs.
        </p>

        <CodeBlock
          title="Reset List Styles"
          code={`/* Remove all default list styling */
ul.no-style,
ol.no-style {
  list-style: none;  /* Remove markers */
  padding: 0;        /* Remove padding */
  margin: 0;         /* Remove margin */
}

/* Common pattern for navigation */
nav ul {
  list-style: none;
  padding: 0;
  margin: 0;
  display: flex;
  gap: 16px;
}

nav li {
  /* List items now behave like regular elements */
}

/* Reset for styled components */
.custom-list {
  list-style: none;
  padding-left: 0;
}

.custom-list li {
  /* Full control over styling */
  padding: 12px;
  border-bottom: 1px solid #ddd;
}`}
        />

        <div className="bg-blue-50 dark:bg-blue-950/30 border border-blue-200 dark:border-blue-800 rounded-lg p-6">
          <h4 className="font-semibold mb-3 text-blue-900 dark:text-blue-300">When to Remove List Styles</h4>
          <ul className="space-y-2 text-zinc-700 dark:text-zinc-300 text-sm">
            <li>• <strong>Navigation menus</strong> - Horizontal or vertical nav links</li>
            <li>• <strong>Card layouts</strong> - Grid of items without markers</li>
            <li>• <strong>Custom styled lists</strong> - When using custom icons/markers</li>
            <li>• <strong>Footer links</strong> - Link collections without bullets</li>
          </ul>
        </div>
      </section>

      <InfoBox type="success" title="List Styling Best Practices">
        <ul className="space-y-2">
          <li>✓ <strong>Use semantic HTML</strong> - &lt;ul&gt; for unordered, &lt;ol&gt; for ordered lists</li>
          <li>✓ <strong>Consistent markers</strong> - Use same style throughout similar content</li>
          <li>✓ <strong>Adequate spacing</strong> - Add margin/padding between list items</li>
          <li>✓ <strong>Custom markers for branding</strong> - Use ::marker or ::before for unique styles</li>
          <li>✓ <strong>Remove styles for navigation</strong> - Lists make semantic sense, hide markers with CSS</li>
          <li>✓ <strong>Consider accessibility</strong> - Screen readers announce lists and counts</li>
          <li>✓ <strong>Nested lists for hierarchy</strong> - Use sub-lists for related items</li>
          <li>✓ <strong>Test readability</strong> - Ensure list content is scannable</li>
        </ul>
      </InfoBox>
    </div>
  );
}
