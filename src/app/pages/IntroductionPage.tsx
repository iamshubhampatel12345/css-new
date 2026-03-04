import { CodeBlock } from '../components/CodeBlock';
import { ExampleBox } from '../components/ExampleBox';
import { InfoBox } from '../components/InfoBox';

export function IntroductionPage() {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-4xl font-bold text-zinc-900 dark:text-zinc-100 mb-4">Introduction to CSS</h1>
        <p className="text-lg text-zinc-600 dark:text-zinc-400">
          Learn the fundamentals of Cascading Style Sheets and how they make the web beautiful.
        </p>
      </div>

      <InfoBox type="info" title="What You'll Learn">
        In this introduction, you'll discover what CSS is, why it's essential for web development, its history, and the basic syntax that powers modern web design.
      </InfoBox>

      {/* What is CSS */}
      <section>
        <h2 className="text-2xl font-semibold text-zinc-900 dark:text-zinc-100 mb-4">What is CSS?</h2>
        
        <div className="bg-gradient-to-r from-blue-50 to-indigo-50 dark:from-blue-950/30 dark:to-indigo-950/30 border border-blue-200 dark:border-blue-800 rounded-xl p-6 mb-6">
          <h3 className="text-xl font-semibold text-blue-900 dark:text-blue-300 mb-3">Definition</h3>
          <p className="text-zinc-700 dark:text-zinc-300 text-lg leading-relaxed">
            <strong className="text-blue-700 dark:text-blue-400">CSS (Cascading Style Sheets)</strong> is a stylesheet language that describes the 
            <span className="font-semibold text-indigo-700 dark:text-indigo-400"> presentation</span> and 
            <span className="font-semibold text-indigo-700 dark:text-indigo-400"> visual formatting</span> of documents written in HTML or XML. 
            It separates content from design, allowing you to control layout, colors, fonts, spacing, and animations across your entire website.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-4 mb-6">
          <div className="bg-white dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 rounded-lg p-5">
            <div className="text-3xl mb-3">🎨</div>
            <h3 className="font-semibold mb-2 dark:text-zinc-100">Style & Design</h3>
            <p className="text-sm text-zinc-600 dark:text-zinc-400">Control colors, fonts, layouts, and visual appearance</p>
          </div>
          <div className="bg-white dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 rounded-lg p-5">
            <div className="text-3xl mb-3">🔄</div>
            <h3 className="font-semibold mb-2 dark:text-zinc-100">Separation of Concerns</h3>
            <p className="text-sm text-zinc-600 dark:text-zinc-400">Keep content (HTML) separate from presentation (CSS)</p>
          </div>
          <div className="bg-white dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 rounded-lg p-5">
            <div className="text-3xl mb-3">📱</div>
            <h3 className="font-semibold mb-2 dark:text-zinc-100">Responsive Control</h3>
            <p className="text-sm text-zinc-600 dark:text-zinc-400">Adapt designs to different screens and devices</p>
          </div>
        </div>

        <ExampleBox title="The Power of CSS: Before and After">
          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <div className="flex items-center gap-2 mb-3">
                <span className="text-red-500 text-xl">✗</span>
                <p className="font-semibold text-zinc-700 dark:text-zinc-300">Without CSS (Plain HTML)</p>
              </div>
              <div className="border-2 border-zinc-300 dark:border-zinc-600 p-6 bg-white dark:bg-zinc-900 rounded-lg">
                <h1 className="dark:text-zinc-100 mb-2" style={{ fontSize: '2em', fontWeight: 'bold' }}>Welcome to My Website</h1>
                <p className="dark:text-zinc-300 mb-2">This is plain HTML without any styling. Everything looks basic and unstyled.</p>
                <button className="dark:text-zinc-100 border border-black dark:border-white px-2 py-1">Click Me</button>
              </div>
              <p className="text-xs text-zinc-500 dark:text-zinc-500 mt-2 italic">Plain, unstyled HTML elements</p>
            </div>
            <div>
              <div className="flex items-center gap-2 mb-3">
                <span className="text-green-500 text-xl">✓</span>
                <p className="font-semibold text-zinc-700 dark:text-zinc-300">With CSS Applied</p>
              </div>
              <div className="border-2 border-blue-300 dark:border-blue-700 p-6 bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 dark:from-blue-950/40 dark:via-indigo-950/40 dark:to-purple-950/40 rounded-lg shadow-xl">
                <h1 className="text-4xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 dark:from-blue-400 dark:to-purple-400 bg-clip-text text-transparent mb-3">
                  Welcome to My Website
                </h1>
                <p className="text-zinc-700 dark:text-zinc-300 mb-4 leading-relaxed">
                  This is styled with CSS to look modern, professional, and attractive with colors, spacing, and effects.
                </p>
                <button className="px-6 py-3 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-lg hover:from-blue-700 hover:to-purple-700 transition-all shadow-lg hover:shadow-xl transform hover:-translate-y-0.5">
                  Click Me
                </button>
              </div>
              <p className="text-xs text-zinc-500 dark:text-zinc-500 mt-2 italic">Beautiful design with gradients, shadows, and animations</p>
            </div>
          </div>
        </ExampleBox>
      </section>

      {/* Why CSS Matters */}
      <section>
        <h2 className="text-2xl font-semibold text-zinc-900 dark:text-zinc-100 mb-4">Why CSS Matters</h2>
        <div className="grid md:grid-cols-2 gap-6">
          <div className="bg-gradient-to-br from-emerald-50 to-teal-50 dark:from-emerald-950/30 dark:to-teal-950/30 border border-emerald-200 dark:border-emerald-800 rounded-lg p-6">
            <div className="flex items-center gap-3 mb-3">
              <div className="w-10 h-10 bg-emerald-500 rounded-full flex items-center justify-center text-white text-xl">⚡</div>
              <h3 className="font-semibold text-lg dark:text-zinc-100">Performance</h3>
            </div>
            <p className="text-zinc-700 dark:text-zinc-300 text-sm">
              CSS reduces code repetition and file sizes. One CSS file can style thousands of pages, resulting in faster loading times and better performance.
            </p>
          </div>

          <div className="bg-gradient-to-br from-blue-50 to-cyan-50 dark:from-blue-950/30 dark:to-cyan-950/30 border border-blue-200 dark:border-blue-800 rounded-lg p-6">
            <div className="flex items-center gap-3 mb-3">
              <div className="w-10 h-10 bg-blue-500 rounded-full flex items-center justify-center text-white text-xl">🎨</div>
              <h3 className="font-semibold text-lg dark:text-zinc-100">Maintainability</h3>
            </div>
            <p className="text-zinc-700 dark:text-zinc-300 text-sm">
              Change the entire look of your website by modifying just one CSS file. No need to edit hundreds of HTML pages individually.
            </p>
          </div>

          <div className="bg-gradient-to-br from-purple-50 to-pink-50 dark:from-purple-950/30 dark:to-pink-950/30 border border-purple-200 dark:border-purple-800 rounded-lg p-6">
            <div className="flex items-center gap-3 mb-3">
              <div className="w-10 h-10 bg-purple-500 rounded-full flex items-center justify-center text-white text-xl">📱</div>
              <h3 className="font-semibold text-lg dark:text-zinc-100">Responsive Design</h3>
            </div>
            <p className="text-zinc-700 dark:text-zinc-300 text-sm">
              Create layouts that automatically adapt to different screen sizes - from smartphones to large desktop monitors using media queries.
            </p>
          </div>

          <div className="bg-gradient-to-br from-orange-50 to-amber-50 dark:from-orange-950/30 dark:to-amber-950/30 border border-orange-200 dark:border-orange-800 rounded-lg p-6">
            <div className="flex items-center gap-3 mb-3">
              <div className="w-10 h-10 bg-orange-500 rounded-full flex items-center justify-center text-white text-xl">♿</div>
              <h3 className="font-semibold text-lg dark:text-zinc-100">Accessibility</h3>
            </div>
            <p className="text-zinc-700 dark:text-zinc-300 text-sm">
              Separating content from presentation improves screen reader support and makes your website accessible to users with disabilities.
            </p>
          </div>
        </div>
      </section>

      {/* History of CSS */}
      <section>
        <h2 className="text-2xl font-semibold text-zinc-900 dark:text-zinc-100 mb-4">History of CSS</h2>
        <div className="space-y-4">
          <div className="flex gap-4">
            <div className="flex-shrink-0 w-24 font-semibold text-blue-600">1996</div>
            <div>
              <strong>CSS1</strong> - First CSS specification released. Included basic properties like fonts, colors, and spacing.
            </div>
          </div>
          <div className="flex gap-4">
            <div className="flex-shrink-0 w-24 font-semibold text-blue-600">1998</div>
            <div>
              <strong>CSS2</strong> - Added positioning, z-index, media types, and more advanced selectors.
            </div>
          </div>
          <div className="flex gap-4">
            <div className="flex-shrink-0 w-24 font-semibold text-blue-600">1999-2011</div>
            <div>
              <strong>CSS3</strong> - Introduced modules system, animations, transitions, flexbox, grid, and many more features.
            </div>
          </div>
          <div className="flex gap-4">
            <div className="flex-shrink-0 w-24 font-semibold text-blue-600">Present</div>
            <div>
              CSS continues to evolve with new features being added regularly through the CSS Working Group.
            </div>
          </div>
        </div>
      </section>

      {/* CSS Versions */}
      <section>
        <h2 className="text-2xl font-semibold text-zinc-900 dark:text-zinc-100 mb-4">CSS Versions</h2>
        <div className="grid md:grid-cols-3 gap-4">
          <div className="p-4 bg-blue-50 rounded-lg border border-blue-200">
            <h3 className="font-semibold text-lg mb-2">CSS1</h3>
            <ul className="text-sm space-y-1 text-zinc-700">
              <li>• Font properties</li>
              <li>• Color properties</li>
              <li>• Text properties</li>
              <li>• Box model</li>
              <li>• Basic selectors</li>
            </ul>
          </div>
          <div className="p-4 bg-green-50 rounded-lg border border-green-200">
            <h3 className="font-semibold text-lg mb-2">CSS2/2.1</h3>
            <ul className="text-sm space-y-1 text-zinc-700">
              <li>• Positioning</li>
              <li>• Z-index</li>
              <li>• Media types</li>
              <li>• Pseudo-elements</li>
              <li>• Advanced selectors</li>
            </ul>
          </div>
          <div className="p-4 bg-purple-50 rounded-lg border border-purple-200">
            <h3 className="font-semibold text-lg mb-2">CSS3</h3>
            <ul className="text-sm space-y-1 text-zinc-700">
              <li>• Animations</li>
              <li>• Flexbox</li>
              <li>• Grid</li>
              <li>• Transforms</li>
              <li>• Variables</li>
            </ul>
          </div>
        </div>
      </section>

      {/* Advantages of CSS */}
      <section>
        <h2 className="text-2xl font-semibold text-zinc-900 dark:text-zinc-100 mb-4">Advantages of CSS</h2>
        <div className="grid md:grid-cols-2 gap-4">
          <div className="flex gap-3">
            <div className="text-2xl">⚡</div>
            <div>
              <h3 className="font-semibold mb-1">Faster Page Loading</h3>
              <p className="text-sm text-zinc-600">CSS reduces code repetition, resulting in smaller file sizes and faster loading times.</p>
            </div>
          </div>
          <div className="flex gap-3">
            <div className="text-2xl">🎨</div>
            <div>
              <h3 className="font-semibold mb-1">Easy Maintenance</h3>
              <p className="text-sm text-zinc-600">Change styles across entire website by modifying one CSS file.</p>
            </div>
          </div>
          <div className="flex gap-3">
            <div className="text-2xl">📱</div>
            <div>
              <h3 className="font-semibold mb-1">Responsive Design</h3>
              <p className="text-sm text-zinc-600">Create layouts that adapt to different screen sizes and devices.</p>
            </div>
          </div>
          <div className="flex gap-3">
            <div className="text-2xl">♿</div>
            <div>
              <h3 className="font-semibold mb-1">Better Accessibility</h3>
              <p className="text-sm text-zinc-600">Separate content from presentation for better screen reader support.</p>
            </div>
          </div>
        </div>
      </section>

      {/* CSS Syntax */}
      <section>
        <h2 className="text-2xl font-semibold text-zinc-900 dark:text-zinc-100 mb-4">CSS Syntax</h2>
        <p className="text-zinc-700 dark:text-zinc-300 mb-4">
          A CSS rule consists of a selector and a declaration block. The selector points to the HTML element you want to style.
          The declaration block contains one or more declarations separated by semicolons.
        </p>

        <CodeBlock
          code={`selector {
  property: value;
  property: value;
}`}
        />

        <ExampleBox title="CSS Syntax Example">
          <div className="space-y-4">
            <CodeBlock
              code={`h1 {
  color: blue;
  font-size: 24px;
  text-align: center;
}

p {
  color: #333;
  line-height: 1.6;
}`}
            />
            <div className="border-t pt-4">
              <h1 className="text-blue-600 text-2xl text-center">This is a styled heading</h1>
              <p className="text-zinc-700 leading-relaxed mt-2">
                This is a styled paragraph with custom color and line height.
              </p>
            </div>
          </div>
        </ExampleBox>
      </section>

      {/* CSS Comments */}
      <section>
        <h2 className="text-2xl font-semibold text-zinc-900 dark:text-zinc-100 mb-4">CSS Comments</h2>
        <p className="text-zinc-700 dark:text-zinc-300 mb-4">
          Comments are used to explain your code and are ignored by browsers. CSS comments start with /* and end with */.
        </p>

        <CodeBlock
          code={`/* This is a single-line comment */

/*
This is a
multi-line comment
*/

h1 {
  color: blue; /* This sets the heading color to blue */
}

/* Navigation styles */
.navbar {
  background-color: #333;
  padding: 10px;
}`}
        />
      </section>

      {/* CSS Rules and Structure */}
      <section>
        <h2 className="text-2xl font-semibold text-zinc-900 dark:text-zinc-100 mb-4">CSS Rules and Structure</h2>
        <p className="text-zinc-700 dark:text-zinc-300 mb-4">
          CSS rules follow a specific structure that makes them easy to read and maintain.
        </p>

        <div className="bg-zinc-50 border border-zinc-200 rounded-lg p-6 mb-4">
          <pre className="text-sm">
{`┌─────────────────────────────────────┐
│  selector {                         │  ← Selector
│    property: value;                 │  ← Declaration
│    property: value;                 │  ← Declaration
│  }                                  │
└─────────────────────────────────────┘`}
          </pre>
        </div>

        <CodeBlock
          title="Well-Structured CSS"
          code={`/* Header Styles */
.header {
  background-color: #2c3e50;
  color: white;
  padding: 20px;
  text-align: center;
}

/* Button Styles */
.button {
  background-color: #3498db;
  color: white;
  padding: 10px 20px;
  border: none;
  border-radius: 5px;
  cursor: pointer;
  transition: background-color 0.3s;
}

.button:hover {
  background-color: #2980b9;
}

/* Card Styles */
.card {
  background-color: white;
  border-radius: 8px;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
  padding: 20px;
  margin: 10px;
}`}
        />

        <ExampleBox title="Structured CSS in Action">
          <div className="space-y-4">
            <div className="bg-slate-700 text-white p-5 text-center rounded-lg">
              <h2 className="text-xl font-semibold">Header Section</h2>
            </div>
            <button className="bg-blue-500 text-white px-5 py-2 rounded-lg hover:bg-blue-600 transition-colors cursor-pointer">
              Styled Button
            </button>
            <div className="bg-white rounded-lg shadow p-5 border border-zinc-200">
              <h3 className="font-semibold mb-2">Card Component</h3>
              <p className="text-sm text-zinc-600">This is a card with proper structure and styling.</p>
            </div>
          </div>
        </ExampleBox>
      </section>

      <InfoBox type="tip" title="Pro Tip">
        CSS is case-insensitive for property names and values (except for class and ID names in HTML). However, it's a best practice to use lowercase for consistency and readability.
      </InfoBox>

      {/* Best Practices Preview */}
      <InfoBox type="success" title="Quick Tips for Writing CSS">
        <ul className="space-y-2">
          <li>✓ Use meaningful class names that describe the purpose</li>
          <li>✓ Keep selectors simple and avoid over-specificity</li>
          <li>✓ Group related styles together</li>
          <li>✓ Use comments to organize and explain your code</li>
          <li>✓ Follow a consistent naming convention</li>
          <li>✓ Avoid using !important unless absolutely necessary</li>
        </ul>
      </InfoBox>
    </div>
  );
}