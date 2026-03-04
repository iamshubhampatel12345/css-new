import { CodeBlock } from '../components/CodeBlock';
import { ExampleBox } from '../components/ExampleBox';
import { InfoBox } from '../components/InfoBox';
import { Menu } from 'lucide-react';

export function SelectorsPage() {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-4xl font-bold text-zinc-900 dark:text-zinc-100 mb-4">CSS Selectors</h1>
        <p className="text-lg text-zinc-600 dark:text-zinc-400">
          CSS selectors are patterns used to select and style HTML elements. Master selectors to target exactly what you need with precision and efficiency.
        </p>
      </div>

      <InfoBox type="info" title="Selectors Overview">
        CSS selectors define which HTML elements to style. From simple element selectors to complex combinators and pseudo-classes, selectors are the foundation of CSS. Understanding specificity (ID &gt; Class &gt; Element) and combining selectors efficiently is key to maintainable stylesheets.
      </InfoBox>

      <div className="bg-gradient-to-r from-indigo-50 to-blue-50 dark:from-indigo-950/30 dark:to-blue-950/30 border border-indigo-200 dark:border-indigo-800 rounded-xl p-6">
        <h3 className="text-xl font-semibold text-indigo-900 dark:text-indigo-300 mb-3">Definition</h3>
        <p className="text-zinc-700 dark:text-zinc-300 leading-relaxed">
          <strong className="text-indigo-700 dark:text-indigo-400">CSS Selectors</strong> are patterns that match elements in your HTML document.
          Basic selectors include: <strong>universal (*)</strong> (all elements), <strong>element (div, p)</strong> (by tag name),
          <strong>class (.className)</strong> (reusable styles), and <strong>ID (#uniqueId)</strong> (unique element).
          Combinators join selectors: <strong>descendant (space)</strong>, <strong>child (&gt;)</strong>, <strong>adjacent sibling (+)</strong>, <strong>general sibling (~)</strong>.
          Advanced selectors include <strong>attribute selectors</strong>, <strong>pseudo-classes</strong> (:hover, :nth-child), and <strong>pseudo-elements</strong> (::before, ::after).
          Specificity determines which rules apply when multiple selectors target the same element.
        </p>
      </div>

      {/* Universal Selector */}
      <section>
        <h2 className="text-2xl font-semibold text-zinc-900 dark:text-zinc-100 mb-4">1. Universal Selector (*)</h2>
        <p className="text-zinc-700 dark:text-zinc-300 mb-4">
          Selects all elements on the page. Commonly used for CSS resets and applying global styles.
        </p>

        <CodeBlock
          title="Universal Selector Examples"
          code={`/* Reset all margins and paddings */
* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

/* Apply to all elements */
* {
  font-family: -apple-system, sans-serif;
}

/* Within a container */
.container * {
  /* Styles all elements inside .container */
  color: inherit;
}

/* Common reset pattern */
*,
*::before,
*::after {
  box-sizing: border-box;
  /* Include pseudo-elements */
}

/* ⚠️ Performance note: Use sparingly */
/* Affects every single element on the page */`}
        />

        <ExampleBox title="Universal Selector Demo">
          <div className="bg-zinc-100 dark:bg-zinc-800 p-6 rounded-lg" style={{ all: 'unset', display: 'block', padding: '24px', backgroundColor: 'var(--tw-colors-zinc-100)', borderRadius: '8px' }}>
            <style>{`
              .universal-demo * {
                margin: 4px 0;
                padding: 4px;
                border: 1px dashed #3b82f6;
              }
            `}</style>
            <div className="universal-demo">
              <p className="dark:text-zinc-300">All elements have dashed borders</p>
              <div className="dark:text-zinc-300">
                <span>Even nested elements</span>
              </div>
            </div>
          </div>
        </ExampleBox>
      </section>

      {/* Element Selector */}
      <section>
        <h2 className="text-2xl font-semibold text-zinc-900 dark:text-zinc-100 mb-4">2. Element Selector (Type Selector)</h2>
        <p className="text-zinc-700 dark:text-zinc-300 mb-4">
          Selects all elements of a specific type (tag name). Most common and fundamental selector.
        </p>

        <CodeBlock
          title="Element Selector Examples"
          code={`/* Select all paragraphs */
p {
  color: #333;
  line-height: 1.6;
  margin-bottom: 16px;
}

/* Select all headings */
h1 {
  font-size: 32px;
  font-weight: bold;
  color: #1a202c;
}

h2 {
  font-size: 24px;
  color: #2d3748;
}

/* Select all links */
a {
  color: #3b82f6;
  text-decoration: none;
}

/* Select all images */
img {
  max-width: 100%;
  height: auto;
  display: block;
}

/* Select all buttons */
button {
  background-color: #3b82f6;
  color: white;
  padding: 8px 16px;
  border: none;
  border-radius: 4px;
  cursor: pointer;
}

/* Select all divs */
div {
  display: block;
}

/* Most common elements to style */
/* body, h1-h6, p, a, img, ul, ol, li, table, form, input, button */`}
        />

        <ExampleBox title="Element Selector Demo">
          <div className="space-y-4">
            <style>{`
              .element-demo h3 {
                color: #1e40af;
                font-size: 20px;
                font-weight: bold;
              }
              .element-demo p {
                color: #374151;
                line-height: 1.6;
              }
              .element-demo a {
                color: #3b82f6;
                text-decoration: underline;
              }
              .element-demo button {
                background: #10b981;
                color: white;
                padding: 8px 16px;
                border: none;
                border-radius: 6px;
                cursor: pointer;
              }
              .dark .element-demo h3 { color: #93c5fd; }
              .dark .element-demo p { color: #d1d5db; }
              .dark .element-demo a { color: #60a5fa; }
            `}</style>
            <div className="element-demo">
              <h3>All h3 elements are blue</h3>
              <p>All paragraphs have this styling with line-height 1.6</p>
              <a href="#">All links are styled blue with underline</a>
              <div className="mt-3">
                <button>All buttons are green</button>
              </div>
            </div>
          </div>
        </ExampleBox>
      </section>

      {/* Class Selector */}
      <section>
        <h2 className="text-2xl font-semibold text-zinc-900 dark:text-zinc-100 mb-4">3. Class Selector (.className)</h2>
        <p className="text-zinc-700 dark:text-zinc-300 mb-4">
          Selects elements with a specific class attribute. Reusable and the most commonly used selector.
        </p>

        <CodeBlock
          title="Class Selector Examples"
          code={`/* Single class selector */
.button {
  padding: 10px 20px;
  background: #3b82f6;
  color: white;
  border-radius: 4px;
}

.card {
  background: white;
  padding: 20px;
  border-radius: 8px;
  box-shadow: 0 2px 4px rgba(0,0,0,0.1);
}

/* Multiple classes on same element */
.button.primary {
  background: #3b82f6;
}

.button.secondary {
  background: #6b7280;
}

.button.large {
  padding: 12px 24px;
  font-size: 18px;
}

/* HTML: <button class="button primary large">Click</button> */

/* Element with class */
p.highlight {
  /* Only <p class="highlight"> */
  background: yellow;
}

div.container {
  /* Only <div class="container"> */
  max-width: 1200px;
}

/* Common class naming patterns */
.btn { }              /* Component */
.btn-primary { }      /* Component variant */
.is-active { }        /* State */
.has-error { }        /* State */
.text-center { }      /* Utility */
.mt-4 { }             /* Utility (margin-top) */`}
        />

        <ExampleBox title="Class Selector Demo">
          <div className="space-y-4">
            <style>{`
              .demo-btn {
                padding: 10px 20px;
                border: none;
                border-radius: 6px;
                cursor: pointer;
                font-weight: 500;
              }
              .demo-btn-primary {
                background: #3b82f6;
                color: white;
              }
              .demo-btn-secondary {
                background: #6b7280;
                color: white;
              }
              .demo-btn-success {
                background: #10b981;
                color: white;
              }
              .demo-card {
                background: white;
                padding: 20px;
                border-radius: 8px;
                box-shadow: 0 2px 8px rgba(0,0,0,0.1);
                border-left: 4px solid #3b82f6;
              }
              .dark .demo-card {
                background: #1f2937;
                color: #e5e7eb;
              }
            `}</style>
            <div>
              <button className="demo-btn demo-btn-primary mr-2">Primary</button>
              <button className="demo-btn demo-btn-secondary mr-2">Secondary</button>
              <button className="demo-btn demo-btn-success">Success</button>
            </div>
            <div className="demo-card">
              <h4 className="font-semibold mb-2 dark:text-zinc-100">Card Component</h4>
              <p className="text-sm text-zinc-600 dark:text-zinc-400">This card uses the .demo-card class</p>
            </div>
          </div>
        </ExampleBox>
      </section>

      {/* ID Selector */}
      <section>
        <h2 className="text-2xl font-semibold text-zinc-900 dark:text-zinc-100 mb-4">4. ID Selector (#idName)</h2>
        <p className="text-zinc-700 dark:text-zinc-300 mb-4">
          Selects a single unique element by ID. Has highest specificity. Use sparingly - prefer classes for styling.
        </p>

        <CodeBlock
          title="ID Selector Examples"
          code={`/* Select unique element by ID */
#header {
  background: #1e40af;
  padding: 20px;
  color: white;
}

#main-content {
  max-width: 1200px;
  margin: 0 auto;
  padding: 40px 20px;
}

#footer {
  background: #374151;
  color: white;
  text-align: center;
  padding: 30px;
}

/* IDs should be unique per page */
/* HTML: <header id="header">...</header> */

/* Combined with element */
div#sidebar {
  /* Only <div id="sidebar"> */
  width: 250px;
}

/* ⚠️ High specificity warning */
#myElement {
  /* Specificity: 100 */
  color: red;
}

.myClass {
  /* Specificity: 10 */
  color: blue;  /* Won't override ID */
}

/* Best practice: Use IDs for JavaScript, classes for CSS */
/* JavaScript: document.getElementById('header') */
/* CSS: .header { } (prefer this) */

/* Common ID usage */
#navigation { }      /* Page sections */
#hero { }            /* Unique components */
#login-form { }      /* Forms */
#modal-overlay { }   /* Overlays */`}
        />

        <ExampleBox title="ID Selector Demo">
          <div className="space-y-4">
            <style>{`
              #demo-header {
                background: linear-gradient(to right, #3b82f6, #1e40af);
                color: white;
                padding: 20px;
                border-radius: 8px;
                text-align: center;
                font-weight: bold;
                font-size: 20px;
              }
              #demo-content {
                background: #f3f4f6;
                padding: 20px;
                border-radius: 8px;
                border: 2px solid #3b82f6;
              }
              .dark #demo-content {
                background: #1f2937;
                border-color: #60a5fa;
              }
            `}</style>
            <div id="demo-header">
              Unique Header (ID: demo-header)
            </div>
            <div id="demo-content">
              <p className="text-zinc-700 dark:text-zinc-300 mb-2">This element has ID "demo-content"</p>
              <p className="text-sm text-zinc-600 dark:text-zinc-400">IDs must be unique on the page</p>
            </div>
            <InfoBox type="warning" title="ID Specificity Warning">
              IDs have very high specificity (100) compared to classes (10) and elements (1). This makes them hard to override. Use classes for styling, IDs for JavaScript.
            </InfoBox>
          </div>
        </ExampleBox>
      </section>

      {/* Group Selector */}
      <section>
        <h2 className="text-2xl font-semibold text-zinc-900 dark:text-zinc-100 mb-4">5. Group Selector (,)</h2>
        <p className="text-zinc-700 dark:text-zinc-300 mb-4">
          Apply the same styles to multiple selectors. Reduces code duplication.
        </p>

        <CodeBlock
          title="Group Selector Examples"
          code={`/* Group multiple elements */
h1, h2, h3, h4, h5, h6 {
  font-family: 'Georgia', serif;
  font-weight: bold;
  color: #1a202c;
  line-height: 1.2;
}

/* Group different selector types */
.button,
#submit-btn,
input[type="submit"] {
  padding: 10px 20px;
  background: #3b82f6;
  color: white;
  border: none;
  border-radius: 4px;
  cursor: pointer;
}

/* Reset margins */
h1, h2, h3, p, ul, ol {
  margin: 0 0 16px 0;
}

/* Common text elements */
p, li, td, th {
  line-height: 1.6;
  color: #374151;
}

/* Form elements */
input,
textarea,
select {
  padding: 8px 12px;
  border: 1px solid #d1d5db;
  border-radius: 4px;
  font-size: 16px;
}

/* Links in different states */
a,
a:visited,
a:active {
  color: #3b82f6;
  text-decoration: none;
}

/* Media elements */
img,
video,
iframe {
  max-width: 100%;
  height: auto;
  display: block;
}

/* Best practice: Format for readability */
.header,
.footer,
.sidebar {
  /* Each selector on new line */
  padding: 20px;
}`}
        />

        <ExampleBox title="Group Selector Demo">
          <div className="space-y-4">
            <style>{`
              .group-demo h1,
              .group-demo h2,
              .group-demo h3 {
                color: #1e40af;
                font-weight: bold;
                margin-bottom: 8px;
              }
              .dark .group-demo h1,
              .dark .group-demo h2,
              .dark .group-demo h3 {
                color: #93c5fd;
              }
              .group-demo p,
              .group-demo li {
                color: #374151;
                line-height: 1.6;
              }
              .dark .group-demo p,
              .dark .group-demo li {
                color: #d1d5db;
              }
            `}</style>
            <div className="group-demo bg-white dark:bg-zinc-800 p-6 rounded-lg border border-zinc-200 dark:border-zinc-700">
              <h1 className="text-2xl">Heading 1</h1>
              <h2 className="text-xl">Heading 2</h2>
              <h3 className="text-lg">Heading 3</h3>
              <p>All headings share the same blue color and bold weight.</p>
              <ul className="list-disc list-inside">
                <li>Paragraphs and list items</li>
                <li>Share the same text color</li>
                <li>And line-height</li>
              </ul>
            </div>
          </div>
        </ExampleBox>
      </section>

      {/* Descendant Selector */}
      <section>
        <h2 className="text-2xl font-semibold text-zinc-900 dark:text-zinc-100 mb-4">6. Descendant Selector (space)</h2>
        <p className="text-zinc-700 dark:text-zinc-300 mb-4">
          Selects elements that are descendants (children, grandchildren, etc.) of another element. Any level deep.
        </p>

        <CodeBlock
          title="Descendant Selector Examples"
          code={`/* Select all <p> inside <div> (any level) */
div p {
  color: #374151;
  line-height: 1.6;
}

/* Select links inside navigation */
nav a {
  color: white;
  text-decoration: none;
  padding: 10px 15px;
}

/* Select list items inside article */
article li {
  margin-bottom: 8px;
  color: #1f2937;
}

/* Multiple levels */
.container .content p {
  /* <p> inside .content inside .container */
  font-size: 16px;
}

/* Any descendant at any depth */
.sidebar ul li a {
  /* Links in lists in sidebar */
  display: block;
  padding: 8px 12px;
}

/* Common patterns */
.card img {
  /* Images inside cards */
  width: 100%;
  border-radius: 8px;
}

header nav ul li {
  /* List items in nav in header */
  display: inline-block;
}

.article-content p {
  /* Paragraphs in article */
  margin-bottom: 20px;
}

/* Specificity example */
div p {        /* Specificity: 2 (0,0,2) */
  color: blue;
}

.content p {   /* Specificity: 11 (0,1,1) */
  color: red;  /* Wins! */
}`}
        />

        <ExampleBox title="Descendant Selector Demo">
          <div className="space-y-4">
            <style>{`
              .desc-demo p {
                color: #3b82f6;
                font-weight: 500;
              }
              .desc-demo .nested p {
                color: #10b981;
                font-style: italic;
              }
              .desc-demo ul li {
                color: #8b5cf6;
                margin-left: 20px;
              }
            `}</style>
            <div className="desc-demo bg-zinc-100 dark:bg-zinc-800 p-6 rounded-lg">
              <p className="mb-3">This paragraph is blue (direct child)</p>
              <div className="nested bg-white dark:bg-zinc-700 p-4 rounded mb-3">
                <p>This paragraph is green and italic (nested)</p>
                <p>All paragraphs inside .nested are styled</p>
              </div>
              <ul className="list-disc">
                <li>List items</li>
                <li>Are purple</li>
                <li>At any nesting level</li>
              </ul>
            </div>
            <p className="text-sm text-zinc-600 dark:text-zinc-400 mt-2">
              Descendant selector works at ANY depth - children, grandchildren, etc.
            </p>
          </div>
        </ExampleBox>
      </section>

      {/* Child Selector */}
      <section>
        <h2 className="text-2xl font-semibold text-zinc-900 dark:text-zinc-100 mb-4">7. Child Selector (&gt;)</h2>
        <p className="text-zinc-700 dark:text-zinc-300 mb-4">
          Selects elements that are direct children only. More specific than descendant selector.
        </p>

        <CodeBlock
          title="Child Selector Examples"
          code={`/* Select direct children only */
div > p {
  /* Only <p> that are direct children of <div> */
  color: #3b82f6;
}

/* vs descendant selector */
div p {
  /* Any <p> inside <div>, any level */
}

/* Navigation direct children */
nav > ul {
  /* Only <ul> directly inside <nav> */
  list-style: none;
  display: flex;
}

/* List direct children */
ul > li {
  /* Only direct <li> children */
  padding-left: 20px;
}

/* Card direct children */
.card > h2 {
  /* Only <h2> directly inside .card */
  margin-bottom: 16px;
}

.card > p {
  /* Only <p> directly inside .card */
  color: #6b7280;
}

/* Common use cases */
.menu > li {
  /* Top-level menu items only */
  display: inline-block;
}

.grid > div {
  /* Direct grid items */
  padding: 20px;
}

/* Flexbox children */
.flex-container > * {
  /* All direct children */
  flex: 1;
}

/* Difference example */
<div>
  <p>Selected by div > p ✓</p>
  <section>
    <p>NOT selected by div > p ✗</p>
    <p>But selected by div p ✓</p>
  </section>
</div>`}
        />

        <ExampleBox title="Child vs Descendant Selector">
          <div className="space-y-6">
            <style>{`
              .child-demo > p {
                background: #dbeafe;
                padding: 12px;
                border-left: 4px solid #3b82f6;
                margin-bottom: 8px;
              }
              .dark .child-demo > p {
                background: #1e3a5f;
                border-color: #60a5fa;
              }
              .child-demo p {
                color: #374151;
              }
              .dark .child-demo p {
                color: #d1d5db;
              }
            `}</style>
            <div className="child-demo bg-zinc-100 dark:bg-zinc-800 p-6 rounded-lg">
              <p>Direct child - has blue background (.child-demo &gt; p)</p>
              <p>Another direct child - also styled</p>
              <div className="bg-white dark:bg-zinc-700 p-4 rounded mt-4">
                <p>Nested paragraph - NO blue background (not direct child)</p>
                <p>These are grandchildren, not children</p>
              </div>
            </div>
            <div className="grid md:grid-cols-2 gap-4">
              <div className="bg-blue-50 dark:bg-blue-950/30 border border-blue-200 dark:border-blue-800 rounded-lg p-4">
                <h4 className="font-semibold text-blue-900 dark:text-blue-300 mb-2">div &gt; p (Child)</h4>
                <p className="text-sm text-zinc-700 dark:text-zinc-300">Only direct children</p>
              </div>
              <div className="bg-green-50 dark:bg-green-950/30 border border-green-200 dark:border-green-800 rounded-lg p-4">
                <h4 className="font-semibold text-green-900 dark:text-green-300 mb-2">div p (Descendant)</h4>
                <p className="text-sm text-zinc-700 dark:text-zinc-300">Any level deep</p>
              </div>
            </div>
          </div>
        </ExampleBox>
      </section>

      {/* Adjacent Sibling Selector */}
      <section>
        <h2 className="text-2xl font-semibold text-zinc-900 dark:text-zinc-100 mb-4">8. Adjacent Sibling Selector (+)</h2>
        <p className="text-zinc-700 dark:text-zinc-300 mb-4">
          Selects an element that immediately follows another element (same parent, next sibling).
        </p>

        <CodeBlock
          title="Adjacent Sibling Selector Examples"
          code={`/* Select <p> immediately after <h1> */
h1 + p {
  font-size: 18px;
  font-weight: 500;
  color: #6b7280;
  /* First paragraph after heading */
}

/* Add margin between consecutive elements */
p + p {
  margin-top: 16px;
  /* Paragraphs that follow paragraphs */
}

/* Image followed by caption */
img + figcaption {
  font-size: 14px;
  color: #6b7280;
  font-style: italic;
  margin-top: 8px;
}

/* Form labels followed by inputs */
label + input {
  margin-top: 4px;
  display: block;
}

/* Heading followed by specific element */
h2 + ul {
  margin-top: 12px;
}

/* Common patterns */
.button + .button {
  /* Buttons that follow buttons */
  margin-left: 8px;
}

.alert + .alert {
  /* Consecutive alerts */
  margin-top: 16px;
}

/* Only immediate next sibling */
<div>
  <h1>Title</h1>
  <p>Selected by h1 + p ✓</p>
  <p>NOT selected ✗</p>
</div>

/* Specificity */
h1 + p {        /* Specificity: 2 (0,0,2) */
  color: blue;
}

.intro {        /* Specificity: 10 (0,1,0) */
  color: red;   /* Wins! */
}`}
        />

        <ExampleBox title="Adjacent Sibling Selector Demo">
          <div className="space-y-4">
            <style>{`
              .adjacent-demo h2 + p {
                background: #fef3c7;
                border-left: 4px solid #f59e0b;
                padding: 12px;
                font-weight: 500;
                font-style: italic;
              }
              .dark .adjacent-demo h2 + p {
                background: #451a03;
                border-color: #fbbf24;
                color: #fef3c7;
              }
              .adjacent-demo p + p {
                margin-top: 16px;
              }
            `}</style>
            <div className="adjacent-demo bg-white dark:bg-zinc-800 p-6 rounded-lg border border-zinc-200 dark:border-zinc-700">
              <h2 className="text-xl font-bold mb-4 dark:text-zinc-100">Article Title</h2>
              <p>This paragraph immediately follows h2 - styled with yellow background!</p>
              <p className="text-zinc-700 dark:text-zinc-300">This paragraph follows another paragraph - has top margin</p>
              <p className="text-zinc-700 dark:text-zinc-300">Another paragraph - also has top margin from previous</p>
              <div className="mt-4 bg-zinc-100 dark:bg-zinc-700 p-4 rounded">
                <h3 className="font-semibold mb-2 dark:text-zinc-100">How it works:</h3>
                <ul className="text-sm space-y-1 text-zinc-600 dark:text-zinc-400 list-disc list-inside">
                  <li>h2 + p selects first paragraph ONLY</li>
                  <li>p + p adds margin between paragraphs</li>
                  <li>Only immediate next sibling is selected</li>
                </ul>
              </div>
            </div>
          </div>
        </ExampleBox>
      </section>

      {/* General Sibling Selector */}
      <section>
        <h2 className="text-2xl font-semibold text-zinc-900 dark:text-zinc-100 mb-4">9. General Sibling Selector (~)</h2>
        <p className="text-zinc-700 dark:text-zinc-300 mb-4">
          Selects all siblings that follow an element (same parent, any following sibling).
        </p>

        <CodeBlock
          title="General Sibling Selector Examples"
          code={`/* Select all <p> that follow <h1> */
h1 ~ p {
  color: #374151;
  /* All paragraphs after h1, not just first */
}

/* vs Adjacent sibling */
h1 + p {
  /* Only immediate next <p> */
}

h1 ~ p {
  /* ALL following <p> elements */
}

/* Checkbox hack for toggle */
input:checked ~ .content {
  display: block;
}

/* All siblings after specific element */
.active ~ li {
  opacity: 0.5;
  /* Dim items after active one */
}

/* Common patterns */
.separator ~ .item {
  /* All items after separator */
  padding-top: 20px;
}

/* Form validation */
input:invalid ~ .error-message {
  display: block;
  color: #ef4444;
}

input:valid ~ .error-message {
  display: none;
}

/* Tab system */
#tab1:checked ~ .tab-content-1,
#tab2:checked ~ .tab-content-2 {
  display: block;
}

/* Example structure */
<div>
  <h1>Title</h1>
  <p>Selected by h1 ~ p ✓</p>
  <div>Some div</div>
  <p>Also selected by h1 ~ p ✓</p>
  <p>This too ✓</p>
</div>

/* All three <p> are selected by h1 ~ p */`}
        />

        <ExampleBox title="General Sibling Selector Demo">
          <div className="space-y-4">
            <style>{`
              .sibling-demo h3 ~ p {
                background: #ddd6fe;
                padding: 12px;
                border-left: 4px solid #8b5cf6;
                margin-bottom: 8px;
              }
              .dark .sibling-demo h3 ~ p {
                background: #2e1065;
                border-color: #a78bfa;
                color: #e9d5ff;
              }
            `}</style>
            <div className="sibling-demo bg-white dark:bg-zinc-800 p-6 rounded-lg border border-zinc-200 dark:border-zinc-700">
              <h3 className="text-lg font-bold mb-4 dark:text-zinc-100">Section Heading</h3>
              <p>First paragraph after h3 - styled with purple</p>
              <div className="bg-zinc-100 dark:bg-zinc-700 p-3 rounded my-3">
                <span className="text-zinc-700 dark:text-zinc-300">Some other element in between</span>
              </div>
              <p>Second paragraph - also styled (general sibling!)</p>
              <p>Third paragraph - also styled!</p>
            </div>
            <div className="grid md:grid-cols-2 gap-4 mt-4">
              <div className="bg-blue-50 dark:bg-blue-950/30 border border-blue-200 dark:border-blue-800 rounded-lg p-4">
                <h4 className="font-semibold text-blue-900 dark:text-blue-300 mb-2">h1 + p</h4>
                <p className="text-sm text-zinc-700 dark:text-zinc-300">Only immediate next sibling</p>
              </div>
              <div className="bg-purple-50 dark:bg-purple-950/30 border border-purple-200 dark:border-purple-800 rounded-lg p-4">
                <h4 className="font-semibold text-purple-900 dark:text-purple-300 mb-2">h1 ~ p</h4>
                <p className="text-sm text-zinc-700 dark:text-zinc-300">ALL following siblings</p>
              </div>
            </div>
          </div>
        </ExampleBox>
      </section>

      {/* Attribute Selectors */}
      <section>
        <h2 className="text-2xl font-semibold text-zinc-900 dark:text-zinc-100 mb-4">10. Attribute Selectors</h2>
        <p className="text-zinc-700 dark:text-zinc-300 mb-4">
          Select elements based on attributes and their values. Very powerful for forms and links.
        </p>

        <CodeBlock
          title="Attribute Selector Examples"
          code={`/* Has attribute (any value) */
[disabled] {
  opacity: 0.5;
  cursor: not-allowed;
}

a[href] {
  color: #3b82f6;
  /* Only links with href attribute */
}

/* Exact value */
input[type="text"] {
  border: 1px solid #d1d5db;
  padding: 8px;
}

input[type="email"] {
  border-color: #3b82f6;
}

button[type="submit"] {
  background: #10b981;
  color: white;
}

/* Contains word (space-separated) */
[class~="button"] {
  /* class="primary button large" */
  padding: 10px 20px;
}

/* Starts with */
a[href^="https"] {
  /* Secure links */
  color: #10b981;
}

a[href^="mailto:"] {
  /* Email links */
  color: #f59e0b;
}

a[href^="tel:"] {
  /* Phone links */
  color: #8b5cf6;
}

/* Ends with */
a[href$=".pdf"] {
  /* PDF links */
  background: url('pdf-icon.png') no-repeat;
  padding-left: 20px;
}

a[href$=".zip"] {
  /* ZIP files */
  background: url('zip-icon.png') no-repeat;
}

img[src$=".jpg"],
img[src$=".png"] {
  border: 1px solid #e5e7eb;
}

/* Contains substring */
[class*="btn"] {
  /* class="btn-primary" or "my-btn" */
  cursor: pointer;
}

a[href*="youtube"] {
  /* YouTube links */
  color: #ef4444;
}

/* Starts with (exact or hyphen) */
[lang|="en"] {
  /* lang="en" or lang="en-US" */
  font-family: 'Arial', sans-serif;
}

/* Case-insensitive */
a[href*="youtube" i] {
  /* Matches YouTube, YOUTUBE, youtube */
  color: red;
}

/* Multiple attributes */
input[type="text"][required] {
  border-color: #ef4444;
}

/* Common patterns */
[data-active="true"] {
  background: #dbeafe;
}

[aria-hidden="true"] {
  display: none;
}

[role="button"] {
  cursor: pointer;
}`}
        />

        <ExampleBox title="Attribute Selector Demos">
          <div className="space-y-6">
            <style>{`
              .attr-demo input[type="text"] {
                border: 2px solid #3b82f6;
                padding: 8px 12px;
                border-radius: 4px;
                width: 100%;
              }
              .attr-demo input[type="email"] {
                border: 2px solid #10b981;
                padding: 8px 12px;
                border-radius: 4px;
                width: 100%;
              }
              .attr-demo input[required] {
                border-left-width: 4px;
              }
              .attr-demo a[href^="https"] {
                color: #10b981;
                font-weight: 500;
              }
              .attr-demo a[href^="mailto:"] {
                color: #f59e0b;
                font-weight: 500;
              }
              .attr-demo a[href$=".pdf"]::after {
                content: " 📄";
              }
              .attr-demo [data-status="active"] {
                background: #dcfce7;
                border: 2px solid #10b981;
                padding: 8px 12px;
                border-radius: 4px;
                font-weight: 500;
              }
              .dark .attr-demo [data-status="active"] {
                background: #14532d;
                border-color: #22c55e;
                color: #dcfce7;
              }
            `}</style>
            <div className="attr-demo bg-white dark:bg-zinc-800 p-6 rounded-lg border border-zinc-200 dark:border-zinc-700">
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-semibold mb-2 dark:text-zinc-300">Text Input (blue border)</label>
                  <input type="text" placeholder="input[type='text']" />
                </div>
                <div>
                  <label className="block text-sm font-semibold mb-2 dark:text-zinc-300">Email Input (green border, required has thick left border)</label>
                  <input type="email" placeholder="input[type='email'][required]" required />
                </div>
                <div>
                  <p className="text-sm font-semibold mb-2 dark:text-zinc-300">Link Attribute Selectors:</p>
                  <div className="space-y-2">
                    <div><a href="https://example.com">HTTPS link (green)</a></div>
                    <div><a href="mailto:test@example.com">Email link (orange)</a></div>
                    <div><a href="document.pdf">PDF link (has icon)</a></div>
                  </div>
                </div>
                <div>
                  <p className="text-sm font-semibold mb-2 dark:text-zinc-300">Data Attribute:</p>
                  <div data-status="active">
                    [data-status="active"] element
                  </div>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="bg-blue-50 dark:bg-blue-950/30 border border-blue-200 dark:border-blue-800 rounded-lg p-4">
                <h4 className="font-semibold text-blue-900 dark:text-blue-300 mb-3">Attribute Operators</h4>
                <ul className="text-sm space-y-1 text-zinc-700 dark:text-zinc-300">
                  <li><code className="bg-blue-100 dark:bg-blue-900 px-2 py-1 rounded">[attr]</code> - Has attribute</li>
                  <li><code className="bg-blue-100 dark:bg-blue-900 px-2 py-1 rounded">[attr="val"]</code> - Exact match</li>
                  <li><code className="bg-blue-100 dark:bg-blue-900 px-2 py-1 rounded">[attr^="val"]</code> - Starts with</li>
                  <li><code className="bg-blue-100 dark:bg-blue-900 px-2 py-1 rounded">[attr$="val"]</code> - Ends with</li>
                  <li><code className="bg-blue-100 dark:bg-blue-900 px-2 py-1 rounded">[attr*="val"]</code> - Contains</li>
                </ul>
              </div>
              <div className="bg-green-50 dark:bg-green-950/30 border border-green-200 dark:border-green-800 rounded-lg p-4">
                <h4 className="font-semibold text-green-900 dark:text-green-300 mb-3">Common Use Cases</h4>
                <ul className="text-sm space-y-1 text-zinc-700 dark:text-zinc-300">
                  <li>• Style form inputs by type</li>
                  <li>• Style external vs internal links</li>
                  <li>• Add icons to file types</li>
                  <li>• Style disabled/required inputs</li>
                  <li>• Custom data attributes</li>
                </ul>
              </div>
            </div>
          </div>
        </ExampleBox>
      </section>

      {/* Pseudo-class Selectors */}
      <section>
        <h2 className="text-2xl font-semibold text-zinc-900 dark:text-zinc-100 mb-4">11. Pseudo-class Selectors</h2>
        <p className="text-zinc-700 dark:text-zinc-300 mb-4">
          Select elements based on their state or position. Essential for interactive styles.
        </p>

        <CodeBlock
          title="Most Used Pseudo-class Selectors"
          code={`/* Interactive states */
a:hover {
  color: #1e40af;
  text-decoration: underline;
}

button:hover {
  background: #2563eb;
  transform: translateY(-1px);
}

input:focus {
  outline: 2px solid #3b82f6;
  border-color: #3b82f6;
}

button:active {
  transform: scale(0.98);
}

/* Link states (LVHA order!) */
a:link {
  color: #3b82f6;
}

a:visited {
  color: #8b5cf6;
}

a:hover {
  color: #1e40af;
}

a:active {
  color: #1e3a8a;
}

/* Form states */
input:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}

input:required {
  border-left: 3px solid #ef4444;
}

input:valid {
  border-color: #10b981;
}

input:invalid {
  border-color: #ef4444;
}

input:checked {
  background: #3b82f6;
}

/* Structural pseudo-classes */
li:first-child {
  border-top: none;
}

li:last-child {
  border-bottom: none;
}

p:nth-child(2) {
  /* Second child */
  color: #3b82f6;
}

tr:nth-child(odd) {
  background: #f3f4f6;
  /* Zebra stripes */
}

tr:nth-child(even) {
  background: white;
}

li:nth-child(3n) {
  /* Every 3rd item */
  font-weight: bold;
}

.item:nth-of-type(2) {
  /* Second .item element */
}

p:only-child {
  /* Only <p> child */
  margin: 0;
}

div:empty {
  /* Empty divs */
  display: none;
}

/* Negation */
button:not(.primary) {
  background: #6b7280;
}

li:not(:last-child) {
  margin-bottom: 8px;
}

/* Target */
:target {
  /* Element with ID matching URL hash */
  background: #fef3c7;
  border: 2px solid #f59e0b;
}

/* Root */
:root {
  /* HTML element (for variables) */
  --primary-color: #3b82f6;
}

/* Other useful pseudo-classes */
:enabled { }
:checked { }
:indeterminate { }
:default { }
:read-only { }
:read-write { }
:placeholder-shown { }
:in-range { }
:out-of-range { }`}
        />

        <ExampleBox title="Pseudo-class Demos">
          <div className="space-y-6">
            <style>{`
              .pseudo-demo .hover-demo {
                background: #3b82f6;
                color: white;
                padding: 12px 24px;
                border: none;
                border-radius: 6px;
                cursor: pointer;
                transition: all 0.2s;
              }
              .pseudo-demo .hover-demo:hover {
                background: #1e40af;
                transform: translateY(-2px);
                box-shadow: 0 4px 12px rgba(59, 130, 246, 0.4);
              }
              .pseudo-demo .hover-demo:active {
                transform: translateY(0);
              }
              .pseudo-demo .focus-demo {
                padding: 8px 12px;
                border: 2px solid #d1d5db;
                border-radius: 4px;
                width: 100%;
              }
              .pseudo-demo .focus-demo:focus {
                outline: none;
                border-color: #3b82f6;
                box-shadow: 0 0 0 3px rgba(59, 130, 246, 0.2);
              }
              .pseudo-demo ul li {
                padding: 12px;
                border-bottom: 1px solid #e5e7eb;
              }
              .dark .pseudo-demo ul li {
                border-color: #374151;
              }
              .pseudo-demo ul li:first-child {
                background: #dbeafe;
                font-weight: bold;
              }
              .dark .pseudo-demo ul li:first-child {
                background: #1e3a5f;
              }
              .pseudo-demo ul li:last-child {
                border-bottom: none;
                background: #dcfce7;
              }
              .dark .pseudo-demo ul li:last-child {
                background: #14532d;
              }
              .pseudo-demo ul li:nth-child(even) {
                background: #f3f4f6;
              }
              .dark .pseudo-demo ul li:nth-child(even) {
                background: #1f2937;
              }
            `}</style>
            <div className="pseudo-demo">
              {/* Hover Demo */}
              <div>
                <p className="text-sm font-semibold mb-3 dark:text-zinc-300">:hover and :active</p>
                <button className="hover-demo">Hover Over Me!</button>
                <p className="text-xs text-zinc-600 dark:text-zinc-400 mt-2">Hover changes color, click shows active state</p>
              </div>

              {/* Focus Demo */}
              <div>
                <p className="text-sm font-semibold mb-3 dark:text-zinc-300">:focus</p>
                <input type="text" className="focus-demo" placeholder="Click to focus - watch the blue outline" />
              </div>

              {/* Structural Pseudo-classes */}
              <div>
                <p className="text-sm font-semibold mb-3 dark:text-zinc-300">:first-child, :last-child, :nth-child</p>
                <ul className="bg-white dark:bg-zinc-800 rounded-lg overflow-hidden border border-zinc-200 dark:border-zinc-700">
                  <li className="dark:text-zinc-200">First item (blue background)</li>
                  <li className="dark:text-zinc-300">Second item (gray, even)</li>
                  <li className="dark:text-zinc-300">Third item (white, odd)</li>
                  <li className="dark:text-zinc-300">Fourth item (gray, even)</li>
                  <li className="dark:text-zinc-200">Last item (green background)</li>
                </ul>
              </div>

              {/* Form Pseudo-classes */}
              <div>
                <p className="text-sm font-semibold mb-3 dark:text-zinc-300">Form Pseudo-classes</p>
                <div className="space-y-3">
                  <style>{`
                    .pseudo-demo .valid-demo:valid {
                      border-color: #10b981;
                    }
                    .pseudo-demo .valid-demo:invalid {
                      border-color: #ef4444;
                    }
                  `}</style>
                  <input 
                    type="email" 
                    className="focus-demo valid-demo" 
                    placeholder="Email (green when valid, red when invalid)"
                  />
                  <input 
                    type="text" 
                    className="focus-demo" 
                    disabled 
                    placeholder="Disabled input"
                    style={{ opacity: 0.5, cursor: 'not-allowed' }}
                  />
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-4">
              <div className="bg-blue-50 dark:bg-blue-950/30 border border-blue-200 dark:border-blue-800 rounded-lg p-4">
                <h4 className="font-semibold text-blue-900 dark:text-blue-300 mb-2">Interactive</h4>
                <ul className="text-sm space-y-1 text-zinc-700 dark:text-zinc-300">
                  <li>:hover</li>
                  <li>:focus</li>
                  <li>:active</li>
                  <li>:visited</li>
                </ul>
              </div>
              <div className="bg-green-50 dark:bg-green-950/30 border border-green-200 dark:border-green-800 rounded-lg p-4">
                <h4 className="font-semibold text-green-900 dark:text-green-300 mb-2">Structural</h4>
                <ul className="text-sm space-y-1 text-zinc-700 dark:text-zinc-300">
                  <li>:first-child</li>
                  <li>:last-child</li>
                  <li>:nth-child(n)</li>
                  <li>:only-child</li>
                </ul>
              </div>
              <div className="bg-purple-50 dark:bg-purple-950/30 border border-purple-200 dark:border-purple-800 rounded-lg p-4">
                <h4 className="font-semibold text-purple-900 dark:text-purple-300 mb-2">Form States</h4>
                <ul className="text-sm space-y-1 text-zinc-700 dark:text-zinc-300">
                  <li>:disabled</li>
                  <li>:checked</li>
                  <li>:valid</li>
                  <li>:invalid</li>
                </ul>
              </div>
            </div>
          </div>
        </ExampleBox>
      </section>

      {/* Pseudo-element Selectors */}
      <section>
        <h2 className="text-2xl font-semibold text-zinc-900 dark:text-zinc-100 mb-4">12. Pseudo-element Selectors</h2>
        <p className="text-zinc-700 dark:text-zinc-300 mb-4">
          Style specific parts of an element or create virtual elements. Use :: (double colon) syntax.
        </p>

        <CodeBlock
          title="Most Used Pseudo-element Selectors"
          code={`/* ::before and ::after (most common) */
.button::before {
  content: "→ ";
  /* Must have content property! */
}

.quote::before {
  content: """;
  font-size: 48px;
  color: #3b82f6;
  line-height: 0;
}

.quote::after {
  content: """;
}

/* Decorative elements */
.card::before {
  content: "";
  position: absolute;
  top: 0;
  left: 0;
  width: 4px;
  height: 100%;
  background: #3b82f6;
}

/* Icons with Unicode */
.success::before {
  content: "✓ ";
  color: #10b981;
  font-weight: bold;
}

.link::after {
  content: " ↗";
  font-size: 12px;
}

/* ::first-line */
p::first-line {
  font-weight: bold;
  font-size: 1.2em;
  color: #1e40af;
  /* First line only */
}

/* ::first-letter (drop cap) */
p::first-letter {
  font-size: 3em;
  font-weight: bold;
  float: left;
  margin-right: 8px;
  line-height: 1;
  color: #3b82f6;
}

/* ::selection (text highlight) */
::selection {
  background: #3b82f6;
  color: white;
}

::-moz-selection {
  /* Firefox */
  background: #3b82f6;
  color: white;
}

/* ::placeholder */
input::placeholder {
  color: #9ca3af;
  font-style: italic;
}

/* ::marker (list markers) */
li::marker {
  color: #3b82f6;
  font-size: 1.2em;
}

/* Common patterns */

/* Clearfix */
.clearfix::after {
  content: "";
  display: table;
  clear: both;
}

/* Tooltips */
.tooltip::after {
  content: attr(data-tooltip);
  position: absolute;
  background: #1f2937;
  color: white;
  padding: 4px 8px;
  border-radius: 4px;
  font-size: 12px;
  white-space: nowrap;
}

/* Arrows */
.arrow-right::after {
  content: "";
  position: absolute;
  border: solid #3b82f6;
  border-width: 0 2px 2px 0;
  padding: 3px;
  transform: rotate(-45deg);
}

/* Overlays */
.overlay::before {
  content: "";
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0, 0, 0, 0.5);
}

/* Required marker */
.required::after {
  content: " *";
  color: #ef4444;
}

/* External link indicator */
a[href^="http"]::after {
  content: " ⤴";
  font-size: 0.8em;
}`}
        />

        <ExampleBox title="Pseudo-element Demos">
          <div className="space-y-6">
            <style>{`
              .pseudo-elem-demo .before-after-demo::before {
                content: "→ ";
                color: #3b82f6;
                font-weight: bold;
              }
              .pseudo-elem-demo .before-after-demo::after {
                content: " ✓";
                color: #10b981;
                font-weight: bold;
              }
              .pseudo-elem-demo .quote-demo {
                position: relative;
                padding: 20px;
                background: #f3f4f6;
                border-left: 4px solid #3b82f6;
                font-style: italic;
              }
              .dark .pseudo-elem-demo .quote-demo {
                background: #1f2937;
              }
              .pseudo-elem-demo .quote-demo::before {
                content: """;
                position: absolute;
                top: 10px;
                left: 10px;
                font-size: 48px;
                color: #3b82f6;
                line-height: 0;
              }
              .pseudo-elem-demo .first-letter-demo::first-letter {
                font-size: 3em;
                font-weight: bold;
                float: left;
                margin-right: 8px;
                line-height: 0.8;
                color: #3b82f6;
              }
              .pseudo-elem-demo .first-line-demo::first-line {
                font-weight: bold;
                color: #1e40af;
              }
              .dark .pseudo-elem-demo .first-line-demo::first-line {
                color: #93c5fd;
              }
              .pseudo-elem-demo .selection-demo::selection {
                background: #3b82f6;
                color: white;
              }
              .pseudo-elem-demo .marker-demo li::marker {
                color: #3b82f6;
                font-size: 1.5em;
              }
            `}</style>
            <div className="pseudo-elem-demo">
              {/* ::before and ::after */}
              <div>
                <p className="text-sm font-semibold mb-3 dark:text-zinc-300">::before and ::after</p>
                <div className="bg-white dark:bg-zinc-800 p-4 rounded-lg border border-zinc-200 dark:border-zinc-700">
                  <p className="before-after-demo dark:text-zinc-300">This text has an arrow before and checkmark after</p>
                </div>
              </div>

              {/* Quote */}
              <div>
                <p className="text-sm font-semibold mb-3 dark:text-zinc-300">Decorative Quote (::before)</p>
                <blockquote className="quote-demo dark:text-zinc-300">
                  Pseudo-elements allow you to style specific parts of an element and create decorative effects without extra HTML.
                </blockquote>
              </div>

              {/* First Letter */}
              <div>
                <p className="text-sm font-semibold mb-3 dark:text-zinc-300">::first-letter (Drop Cap)</p>
                <p className="first-letter-demo bg-white dark:bg-zinc-800 p-4 rounded-lg dark:text-zinc-300">
                  Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Notice how the first letter is much larger and styled differently.
                </p>
              </div>

              {/* First Line */}
              <div>
                <p className="text-sm font-semibold mb-3 dark:text-zinc-300">::first-line</p>
                <p className="first-line-demo bg-white dark:bg-zinc-800 p-4 rounded-lg dark:text-zinc-300">
                  The first line of this paragraph is bold and blue. The rest of the text maintains normal styling. This is useful for highlighting the opening line of articles or sections.
                </p>
              </div>

              {/* Selection */}
              <div>
                <p className="text-sm font-semibold mb-3 dark:text-zinc-300">::selection</p>
                <p className="selection-demo bg-white dark:bg-zinc-800 p-4 rounded-lg dark:text-zinc-300">
                  Try selecting this text! The selection highlight is customized to be blue with white text.
                </p>
              </div>

              {/* Marker */}
              <div>
                <p className="text-sm font-semibold mb-3 dark:text-zinc-300">::marker</p>
                <ul className="marker-demo list-disc list-inside bg-white dark:bg-zinc-800 p-4 rounded-lg">
                  <li className="dark:text-zinc-300">Custom blue markers</li>
                  <li className="dark:text-zinc-300">Larger than normal</li>
                  <li className="dark:text-zinc-300">Styled with ::marker</li>
                </ul>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
              <div className="bg-indigo-50 dark:bg-indigo-950/30 border border-indigo-200 dark:border-indigo-800 rounded-lg p-4">
                <h4 className="font-semibold text-indigo-900 dark:text-indigo-300 mb-3">Content Pseudo-elements</h4>
                <ul className="text-sm space-y-1 text-zinc-700 dark:text-zinc-300">
                  <li><code className="bg-indigo-100 dark:bg-indigo-900 px-2 py-1 rounded">::before</code> - Insert before content</li>
                  <li><code className="bg-indigo-100 dark:bg-indigo-900 px-2 py-1 rounded">::after</code> - Insert after content</li>
                  <li><code className="bg-indigo-100 dark:bg-indigo-900 px-2 py-1 rounded">::first-letter</code> - Style first letter</li>
                  <li><code className="bg-indigo-100 dark:bg-indigo-900 px-2 py-1 rounded">::first-line</code> - Style first line</li>
                </ul>
              </div>
              <div className="bg-blue-50 dark:bg-blue-950/30 border border-blue-200 dark:border-blue-800 rounded-lg p-4">
                <h4 className="font-semibold text-blue-900 dark:text-blue-300 mb-3">Other Pseudo-elements</h4>
                <ul className="text-sm space-y-1 text-zinc-700 dark:text-zinc-300">
                  <li><code className="bg-blue-100 dark:bg-blue-900 px-2 py-1 rounded">::selection</code> - Text selection style</li>
                  <li><code className="bg-blue-100 dark:bg-blue-900 px-2 py-1 rounded">::placeholder</code> - Input placeholder</li>
                  <li><code className="bg-blue-100 dark:bg-blue-900 px-2 py-1 rounded">::marker</code> - List item markers</li>
                  <li><code className="bg-blue-100 dark:bg-blue-900 px-2 py-1 rounded">::backdrop</code> - Dialog backdrop</li>
                </ul>
              </div>
            </div>
          </div>
        </ExampleBox>
      </section>

      {/* Specificity */}
      <section>
        <h2 className="text-2xl font-semibold text-zinc-900 dark:text-zinc-100 mb-4">Selector Specificity</h2>
        <p className="text-zinc-700 dark:text-zinc-300 mb-4">
          When multiple selectors target the same element, specificity determines which styles apply.
        </p>

        <CodeBlock
          title="Specificity Calculation"
          code={`/* Specificity: (inline, IDs, classes, elements) */

/* 0,0,0,1 - Element */
p {
  color: black;
}

/* 0,0,1,0 - Class */
.text {
  color: blue;  /* Wins over element */
}

/* 0,1,0,0 - ID */
#heading {
  color: red;  /* Wins over class */
}

/* Inline style (highest specificity) */
<p style="color: green;">  /* Wins over everything */

/* Combining selectors adds specificity */
div p {            /* 0,0,0,2 */
  color: gray;
}

.container p {     /* 0,0,1,1 */
  color: blue;     /* Wins! */
}

#main p {          /* 0,1,0,1 */
  color: red;      /* Wins! */
}

/* Complex example */
div.container p.text {     /* 0,0,2,2 */
  color: blue;
}

#main div p {              /* 0,1,0,2 */
  color: red;              /* Wins! ID beats classes */
}

/* !important (override everything - use sparingly!) */
p {
  color: purple !important;  /* Highest priority */
}

/* Specificity ranking */
/* 1. !important */
/* 2. Inline styles */
/* 3. ID selectors */
/* 4. Class selectors, attributes, pseudo-classes */
/* 5. Element selectors, pseudo-elements */
/* 6. Universal selector (*) */

/* Best practices */
/* - Keep specificity low for maintainability */
/* - Avoid !important */
/* - Use classes over IDs for styling */
/* - Don't use inline styles */`}
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-gradient-to-br from-red-50 to-orange-50 dark:from-red-950/30 dark:to-orange-950/30 border border-red-200 dark:border-red-800 rounded-lg p-6">
            <h4 className="font-semibold text-red-900 dark:text-red-300 mb-4">Specificity Hierarchy</h4>
            <div className="space-y-3 text-sm">
              <div className="flex items-center gap-3">
                <span className="bg-red-600 text-white px-3 py-1 rounded font-bold">1000</span>
                <span className="dark:text-zinc-300">Inline styles</span>
              </div>
              <div className="flex items-center gap-3">
                <span className="bg-orange-600 text-white px-3 py-1 rounded font-bold">100</span>
                <span className="dark:text-zinc-300">ID selectors</span>
              </div>
              <div className="flex items-center gap-3">
                <span className="bg-yellow-600 text-white px-3 py-1 rounded font-bold">10</span>
                <span className="dark:text-zinc-300">Classes, attributes, pseudo-classes</span>
              </div>
              <div className="flex items-center gap-3">
                <span className="bg-green-600 text-white px-3 py-1 rounded font-bold">1</span>
                <span className="dark:text-zinc-300">Elements, pseudo-elements</span>
              </div>
              <div className="flex items-center gap-3">
                <span className="bg-gray-600 text-white px-3 py-1 rounded font-bold">0</span>
                <span className="dark:text-zinc-300">Universal (*)</span>
              </div>
            </div>
          </div>

          <div className="bg-blue-50 dark:bg-blue-950/30 border border-blue-200 dark:border-blue-800 rounded-lg p-6">
            <h4 className="font-semibold text-blue-900 dark:text-blue-300 mb-4">Specificity Examples</h4>
            <div className="space-y-2 text-sm font-mono text-zinc-700 dark:text-zinc-300">
              <div>p → <span className="text-blue-600 dark:text-blue-400">0,0,0,1</span></div>
              <div>.class → <span className="text-blue-600 dark:text-blue-400">0,0,1,0</span></div>
              <div>#id → <span className="text-blue-600 dark:text-blue-400">0,1,0,0</span></div>
              <div>div p → <span className="text-blue-600 dark:text-blue-400">0,0,0,2</span></div>
              <div>.class p → <span className="text-blue-600 dark:text-blue-400">0,0,1,1</span></div>
              <div>#id p → <span className="text-blue-600 dark:text-blue-400">0,1,0,1</span></div>
              <div>div.class p → <span className="text-blue-600 dark:text-blue-400">0,0,1,2</span></div>
              <div>#id .class p → <span className="text-blue-600 dark:text-blue-400">0,1,1,1</span></div>
            </div>
          </div>
        </div>
      </section>

      <InfoBox type="success" title="Selector Best Practices">
        <ul className="space-y-2">
          <li>✓ <strong>Use classes for styling</strong> - Most flexible and reusable</li>
          <li>✓ <strong>Keep specificity low</strong> - Easier to override and maintain</li>
          <li>✓ <strong>Avoid IDs for styling</strong> - Too specific, use for JavaScript</li>
          <li>✓ <strong>Don't use !important</strong> - Makes CSS hard to maintain</li>
          <li>✓ <strong>Use descendant selectors carefully</strong> - Can be slow on large DOMs</li>
          <li>✓ <strong>Prefer child &gt; over descendant</strong> - More specific, better performance</li>
          <li>✓ <strong>Name classes semantically</strong> - .button not .blue-bg</li>
          <li>✓ <strong>Group related selectors</strong> - Reduces repetition</li>
          <li>✓ <strong>Use attribute selectors for forms</strong> - Clean and specific</li>
          <li>✓ <strong>Remember LVHA order</strong> - :link :visited :hover :active for links</li>
        </ul>
      </InfoBox>
    </div>
  );
}
