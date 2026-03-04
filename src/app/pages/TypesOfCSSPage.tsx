import { CodeBlock } from '../components/CodeBlock';
import { ExampleBox } from '../components/ExampleBox';
import { InfoBox } from '../components/InfoBox';

export function TypesOfCSSPage() {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-4xl font-bold text-zinc-900 dark:text-zinc-100 mb-4">Types of CSS</h1>
        <p className="text-lg text-zinc-600 dark:text-zinc-400">
          Learn about the three ways to apply CSS to your HTML documents and when to use each method.
        </p>
      </div>

      <InfoBox type="info" title="Three Ways to Apply CSS">
        CSS can be applied to HTML documents in three ways: Inline CSS (directly on elements), Internal CSS (in the &lt;style&gt; tag), and External CSS (separate .css file). Each method has specific use cases and advantages.
      </InfoBox>

      {/* Overview */}
      <div className="bg-gradient-to-r from-blue-50 to-indigo-50 dark:from-blue-950/30 dark:to-indigo-950/30 border border-blue-200 dark:border-blue-800 rounded-xl p-6">
        <h3 className="text-xl font-semibold text-blue-900 dark:text-blue-300 mb-3">Definition</h3>
        <p className="text-zinc-700 dark:text-zinc-300 leading-relaxed">
          There are <strong className="text-blue-700 dark:text-blue-400">three methods</strong> to insert CSS into your HTML documents: 
          <span className="font-semibold"> Inline CSS</span>, <span className="font-semibold">Internal CSS</span>, and 
          <span className="font-semibold"> External CSS</span>. Each method has its own use cases, advantages, and priority levels.
        </p>
      </div>

      {/* Inline CSS */}
      <section>
        <h2 className="text-2xl font-semibold text-zinc-900 dark:text-zinc-100 mb-4">1. Inline CSS</h2>
        
        <div className="bg-gradient-to-r from-red-50 to-orange-50 dark:from-red-950/30 dark:to-orange-950/30 border border-red-200 dark:border-red-800 rounded-xl p-6 mb-6">
          <h3 className="text-xl font-semibold text-red-900 dark:text-red-300 mb-3">Definition</h3>
          <p className="text-zinc-700 dark:text-zinc-300 leading-relaxed">
            <strong className="text-red-700 dark:text-red-400">Inline CSS</strong> applies styles directly to HTML elements using the 
            <code className="bg-red-100 dark:bg-red-900 px-2 py-1 rounded mx-1">style</code> attribute. 
            This method has the <strong>highest specificity</strong> and overrides other styles but is hardest to maintain.
          </p>
        </div>
        
        <CodeBlock
          title="Inline CSS Example"
          language="html"
          code={`<!DOCTYPE html>
<html>
<head>
  <title>Inline CSS</title>
</head>
<body>
  <h1 style="color: blue; text-align: center;">This is a heading</h1>
  <p style="color: red; font-size: 18px;">This is a paragraph</p>
  <div style="background-color: #f0f0f0; padding: 20px; border-radius: 8px;">
    This is a div with inline styles
  </div>
</body>
</html>`}
        />

        <ExampleBox title="Inline CSS Demo">
          <div className="space-y-3">
            <h2 style={{ color: 'blue', textAlign: 'center' }} className="dark:text-blue-400">This is a heading</h2>
            <p style={{ color: 'red', fontSize: '18px' }} className="dark:text-red-400">This is a paragraph</p>
            <div style={{ backgroundColor: '#f0f0f0', padding: '20px', borderRadius: '8px' }} className="dark:bg-zinc-700 dark:text-zinc-100">
              This is a div with inline styles
            </div>
          </div>
        </ExampleBox>

        <InfoBox type="warning" title="When to Use Inline CSS">
          <ul className="space-y-1">
            <li>✓ Quick testing and prototyping</li>
            <li>✓ One-time specific styling needed</li>
            <li>✗ <strong>Not recommended for production</strong> (hard to maintain)</li>
            <li>✗ Cannot use pseudo-classes or media queries</li>
            <li>✗ Mixes content with presentation</li>
          </ul>
        </InfoBox>
      </section>

      {/* Internal CSS */}
      <section>
        <h2 className="text-2xl font-semibold text-zinc-900 dark:text-zinc-100 mb-4">2. Internal CSS (Embedded CSS)</h2>
        
        <div className="bg-gradient-to-r from-green-50 to-emerald-50 dark:from-green-950/30 dark:to-emerald-950/30 border border-green-200 dark:border-green-800 rounded-xl p-6 mb-6">
          <h3 className="text-xl font-semibold text-green-900 dark:text-green-300 mb-3">Definition</h3>
          <p className="text-zinc-700 dark:text-zinc-300 leading-relaxed">
            <strong className="text-green-700 dark:text-green-400">Internal CSS</strong> is defined within a 
            <code className="bg-green-100 dark:bg-green-900 px-2 py-1 rounded mx-1">&lt;style&gt;</code> tag in the 
            <code className="bg-green-100 dark:bg-green-900 px-2 py-1 rounded mx-1">&lt;head&gt;</code> section. 
            It affects <strong>only the current page</strong>, making it suitable for single-page websites or page-specific styles.
          </p>
        </div>
        
        <CodeBlock
          title="Internal CSS Example"
          language="html"
          code={`<!DOCTYPE html>
<html>
<head>
  <title>Internal CSS</title>
  <style>
    body {
      background-color: #f5f5f5;
      font-family: Arial, sans-serif;
    }

    h1 {
      color: #2c3e50;
      text-align: center;
      font-size: 32px;
    }

    .container {
      max-width: 800px;
      margin: 0 auto;
      padding: 20px;
    }

    .card {
      background-color: white;
      border-radius: 8px;
      padding: 20px;
      box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
    }

    .button {
      background-color: #3498db;
      color: white;
      padding: 10px 20px;
      border: none;
      border-radius: 5px;
      cursor: pointer;
    }

    .button:hover {
      background-color: #2980b9;
    }
  </style>
</head>
<body>
  <div class="container">
    <h1>Welcome to My Website</h1>
    <div class="card">
      <p>This page uses internal CSS.</p>
      <button class="button">Click Me</button>
    </div>
  </div>
</body>
</html>`}
        />

        <ExampleBox title="Internal CSS Demo">
          <div className="bg-zinc-50 p-4 rounded">
            <div className="max-w-2xl mx-auto">
              <h1 className="text-slate-700 text-center text-3xl mb-4">Welcome to My Website</h1>
              <div className="bg-white rounded-lg p-5 shadow">
                <p className="mb-4">This page uses internal CSS.</p>
                <button className="bg-blue-500 text-white px-5 py-2 rounded hover:bg-blue-600 cursor-pointer transition-colors">
                  Click Me
                </button>
              </div>
            </div>
          </div>
        </ExampleBox>

        <InfoBox type="success" title="When to Use Internal CSS">
          <ul className="space-y-1">
            <li>✓ Single-page websites</li>
            <li>✓ Page-specific styles</li>
            <li>✓ Email templates</li>
            <li>✗ Not ideal for multi-page websites (code duplication)</li>
          </ul>
        </InfoBox>
      </section>

      {/* External CSS */}
      <section>
        <h2 className="text-2xl font-semibold text-zinc-900 dark:text-zinc-100 mb-4">3. External CSS</h2>
        
        <div className="bg-gradient-to-r from-blue-50 to-indigo-50 dark:from-blue-950/30 dark:to-indigo-950/30 border border-blue-200 dark:border-blue-800 rounded-xl p-6 mb-6">
          <h3 className="text-xl font-semibold text-blue-900 dark:text-blue-300 mb-3">Definition</h3>
          <p className="text-zinc-700 dark:text-zinc-300 leading-relaxed">
            <strong className="text-blue-700 dark:text-blue-400">External CSS</strong> is defined in a separate .css file and linked to HTML documents using the{' '}
            <code className="bg-blue-100 dark:bg-blue-900 px-2 py-1 rounded mx-1">&lt;link&gt;</code> tag. This is the most common and recommended method.
          </p>
        </div>
        
        <CodeBlock
          title="HTML File (index.html)"
          language="html"
          code={`<!DOCTYPE html>
<html>
<head>
  <title>External CSS</title>
  <link rel="stylesheet" href="styles.css">
</head>
<body>
  <header class="header">
    <h1>My Website</h1>
    <nav class="navbar">
      <a href="#home">Home</a>
      <a href="#about">About</a>
      <a href="#contact">Contact</a>
    </nav>
  </header>

  <main class="main-content">
    <article class="card">
      <h2>Article Title</h2>
      <p>This website uses external CSS for styling.</p>
      <button class="btn btn-primary">Read More</button>
    </article>
  </main>

  <footer class="footer">
    <p>&copy; 2026 My Website</p>
  </footer>
</body>
</html>`}
        />

        <CodeBlock
          title="CSS File (styles.css)"
          code={`/* Reset and Global Styles */
* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

body {
  font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
  line-height: 1.6;
  color: #333;
}

/* Header Styles */
.header {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  padding: 20px;
  text-align: center;
}

.header h1 {
  font-size: 28px;
  margin-bottom: 10px;
}

/* Navigation */
.navbar {
  display: flex;
  gap: 20px;
  justify-content: center;
  margin-top: 15px;
}

.navbar a {
  color: white;
  text-decoration: none;
  padding: 8px 16px;
  border-radius: 4px;
  transition: background-color 0.3s;
}

.navbar a:hover {
  background-color: rgba(255, 255, 255, 0.2);
}

/* Main Content */
.main-content {
  max-width: 1200px;
  margin: 40px auto;
  padding: 0 20px;
}

/* Card Styles */
.card {
  background-color: white;
  border-radius: 8px;
  padding: 30px;
  box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
}

.card h2 {
  color: #2c3e50;
  margin-bottom: 15px;
}

.card p {
  margin-bottom: 20px;
  color: #666;
}

/* Button Styles */
.btn {
  padding: 12px 24px;
  border: none;
  border-radius: 6px;
  cursor: pointer;
  font-size: 16px;
  transition: all 0.3s;
}

.btn-primary {
  background-color: #3498db;
  color: white;
}

.btn-primary:hover {
  background-color: #2980b9;
  transform: translateY(-2px);
  box-shadow: 0 4px 8px rgba(0, 0, 0, 0.2);
}

/* Footer */
.footer {
  background-color: #2c3e50;
  color: white;
  text-align: center;
  padding: 20px;
  margin-top: 40px;
}`}
        />

        <ExampleBox title="External CSS Demo">
          <div className="space-y-4">
            <header className="bg-gradient-to-r from-indigo-500 to-purple-600 text-white p-5 text-center rounded-lg">
              <h1 className="text-2xl mb-3">My Website</h1>
              <nav className="flex gap-5 justify-center">
                <a href="#" className="text-white px-4 py-2 rounded hover:bg-white/20 transition-colors">Home</a>
                <a href="#" className="text-white px-4 py-2 rounded hover:bg-white/20 transition-colors">About</a>
                <a href="#" className="text-white px-4 py-2 rounded hover:bg-white/20 transition-colors">Contact</a>
              </nav>
            </header>

            <article className="bg-white rounded-lg p-8 shadow-md">
              <h2 className="text-slate-700 text-xl mb-4">Article Title</h2>
              <p className="text-zinc-600 mb-5">This website uses external CSS for styling.</p>
              <button className="bg-blue-500 text-white px-6 py-3 rounded-lg hover:bg-blue-600 hover:-translate-y-0.5 hover:shadow-lg transition-all cursor-pointer">
                Read More
              </button>
            </article>

            <footer className="bg-slate-700 text-white text-center p-5 rounded-lg">
              <p>&copy; 2026 My Website</p>
            </footer>
          </div>
        </ExampleBox>

        <InfoBox type="success" title="Advantages of External CSS">
          <ul className="space-y-1">
            <li>✓ Reusable across multiple pages</li>
            <li>✓ Easier to maintain and update</li>
            <li>✓ Faster page loading (CSS file is cached)</li>
            <li>✓ Cleaner HTML code</li>
            <li>✓ Better organization and structure</li>
          </ul>
        </InfoBox>
      </section>

      {/* CSS Linking Methods */}
      <section>
        <h2 className="text-2xl font-semibold text-zinc-900 dark:text-zinc-100 mb-4">CSS Linking Methods</h2>
        <p className="text-zinc-700 dark:text-zinc-300 mb-4">
          There are multiple ways to link external CSS files to your HTML documents.
        </p>

        <div className="space-y-4">
          <div>
            <h3 className="font-semibold text-lg mb-2">Method 1: Link Tag (Most Common)</h3>
            <CodeBlock
              language="html"
              code={`<link rel="stylesheet" href="styles.css">`}
            />
          </div>

          <div>
            <h3 className="font-semibold text-lg mb-2">Method 2: Link with Type Attribute</h3>
            <CodeBlock
              language="html"
              code={`<link rel="stylesheet" type="text/css" href="styles.css">`}
            />
            <p className="text-sm text-zinc-600 dark:text-zinc-400 mt-2">Note: The type attribute is optional in HTML5.</p>
          </div>

          <div>
            <h3 className="font-semibold text-lg mb-2">Method 3: Multiple CSS Files</h3>
            <CodeBlock
              language="html"
              code={`<link rel="stylesheet" href="reset.css">
<link rel="stylesheet" href="layout.css">
<link rel="stylesheet" href="components.css">
<link rel="stylesheet" href="theme.css">`}
            />
          </div>

          <div>
            <h3 className="font-semibold text-lg mb-2">Method 4: @import Rule</h3>
            <CodeBlock
              language="html"
              code={`<style>
  @import url('styles.css');
  @import url('components.css');
</style>`}
            />
            <p className="text-sm text-zinc-600 dark:text-zinc-400 mt-2">
              Note: @import is slower than &lt;link&gt; as it blocks parallel downloads.
            </p>
          </div>

          <div>
            <h3 className="font-semibold text-lg mb-2">Method 5: Media-Specific CSS</h3>
            <CodeBlock
              language="html"
              code={`<link rel="stylesheet" href="screen.css" media="screen">
<link rel="stylesheet" href="print.css" media="print">
<link rel="stylesheet" href="mobile.css" media="screen and (max-width: 768px)">`}
            />
          </div>
        </div>
      </section>

      {/* Comparison Table */}
      <section>
        <h2 className="text-2xl font-semibold text-zinc-900 dark:text-zinc-100 mb-4">Comparison of CSS Types</h2>
        <div className="overflow-x-auto">
          <table className="w-full border-collapse border border-zinc-300">
            <thead>
              <tr className="bg-zinc-100">
                <th className="border border-zinc-300 p-3 text-left">Feature</th>
                <th className="border border-zinc-300 p-3 text-left">Inline CSS</th>
                <th className="border border-zinc-300 p-3 text-left">Internal CSS</th>
                <th className="border border-zinc-300 p-3 text-left">External CSS</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td className="border border-zinc-300 p-3 font-medium">Location</td>
                <td className="border border-zinc-300 p-3">HTML element</td>
                <td className="border border-zinc-300 p-3">&lt;head&gt; section</td>
                <td className="border border-zinc-300 p-3">Separate .css file</td>
              </tr>
              <tr className="bg-zinc-50">
                <td className="border border-zinc-300 p-3 font-medium">Reusability</td>
                <td className="border border-zinc-300 p-3">❌ No</td>
                <td className="border border-zinc-300 p-3">⚠️ Same page only</td>
                <td className="border border-zinc-300 p-3">✅ Multiple pages</td>
              </tr>
              <tr>
                <td className="border border-zinc-300 p-3 font-medium">Maintainability</td>
                <td className="border border-zinc-300 p-3">❌ Difficult</td>
                <td className="border border-zinc-300 p-3">⚠️ Moderate</td>
                <td className="border border-zinc-300 p-3">✅ Easy</td>
              </tr>
              <tr className="bg-zinc-50">
                <td className="border border-zinc-300 p-3 font-medium">Caching</td>
                <td className="border border-zinc-300 p-3">❌ No</td>
                <td className="border border-zinc-300 p-3">❌ No</td>
                <td className="border border-zinc-300 p-3">✅ Yes</td>
              </tr>
              <tr>
                <td className="border border-zinc-300 p-3 font-medium">Priority</td>
                <td className="border border-zinc-300 p-3">Highest</td>
                <td className="border border-zinc-300 p-3">Medium</td>
                <td className="border border-zinc-300 p-3">Lowest</td>
              </tr>
              <tr className="bg-zinc-50">
                <td className="border border-zinc-300 p-3 font-medium">Best For</td>
                <td className="border border-zinc-300 p-3">Quick tests</td>
                <td className="border border-zinc-300 p-3">Single pages</td>
                <td className="border border-zinc-300 p-3">Production sites</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      {/* Best Practice */}
      <section className="bg-green-50 border border-green-200 rounded-lg p-6">
        <h3 className="font-semibold text-lg mb-3">💡 Best Practice Recommendation</h3>
        <p className="text-zinc-700 dark:text-zinc-300 mb-4">
          For most projects, <strong>External CSS</strong> is the recommended approach. It provides the best
          maintainability, reusability, and performance. Use inline CSS sparingly for quick overrides,
          and internal CSS for single-page applications or email templates.
        </p>
        <CodeBlock
          title="Recommended Project Structure"
          language="plaintext"
          code={`project/
├── index.html
├── about.html
├── contact.html
└── css/
    ├── reset.css
    ├── main.css
    ├── components.css
    └── responsive.css`}
        />
      </section>
    </div>
  );
}