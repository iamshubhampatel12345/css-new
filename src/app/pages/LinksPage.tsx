import { CodeBlock } from '../components/CodeBlock';
import { ExampleBox } from '../components/ExampleBox';
import { InfoBox } from '../components/InfoBox';
import { ExternalLink, ArrowRight, Download } from 'lucide-react';

export function LinksPage() {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-4xl font-bold text-zinc-900 dark:text-zinc-100 mb-4">CSS Links</h1>
        <p className="text-lg text-zinc-600 dark:text-zinc-400">
          Style hyperlinks with pseudo-classes, hover effects, and modern link patterns for better user experience.
        </p>
      </div>

      <InfoBox type="info" title="Links Overview">
        Links are fundamental to web navigation. CSS provides pseudo-classes to style different link states: :link (unvisited), :visited, :hover, :active, and :focus. Modern link design balances visibility, accessibility, and aesthetics while maintaining clear interactive feedback.
      </InfoBox>

      <div className="bg-gradient-to-r from-sky-50 to-cyan-50 dark:from-sky-950/30 dark:to-cyan-950/30 border border-sky-200 dark:border-sky-800 rounded-xl p-6">
        <h3 className="text-xl font-semibold text-sky-900 dark:text-sky-300 mb-3">Definition</h3>
        <p className="text-zinc-700 dark:text-zinc-300 leading-relaxed">
          <strong className="text-sky-700 dark:text-sky-400">CSS Link Styling</strong> controls the appearance of anchor (<code>&lt;a&gt;</code>) elements in various states.
          The four main pseudo-classes are: <strong>:link</strong> (unvisited), <strong>:visited</strong> (previously visited),
          <strong>:hover</strong> (mouse over), and <strong>:active</strong> (being clicked). These must be declared in LVHA order (Link, Visited, Hover, Active)
          for proper cascading. Modern patterns include underline animations, button-style links, and accessible focus states.
        </p>
      </div>

      <section>
        <h2 className="text-2xl font-semibold text-zinc-900 dark:text-zinc-100 mb-4">Link Pseudo-Classes</h2>
        <p className="text-zinc-700 dark:text-zinc-300 mb-4">
          Links have special pseudo-classes for different states. Remember the order: <strong>LVHA</strong> (Link, Visited, Hover, Active).
        </p>

        <CodeBlock
          title="Link State Pseudo-Classes"
          code={`/* IMPORTANT: Order matters! Use LVHA */

/* 1. :link - Unvisited links */
a:link {
  color: #3498db;
  text-decoration: underline;
}

/* 2. :visited - Previously visited links */
a:visited {
  color: #9b59b6;
}

/* 3. :hover - Mouse over link */
a:hover {
  color: #e74c3c;
  text-decoration: none;
}

/* 4. :active - Link being clicked */
a:active {
  color: #f39c12;
}

/* :focus - Keyboard focus (accessibility!) */
a:focus {
  outline: 2px solid #3498db;
  outline-offset: 2px;
}

/* Modern pattern: target all states */
a {
  color: #3498db;
  text-decoration: underline;
  transition: color 0.2s ease;
}

a:hover,
a:focus {
  color: #2980b9;
}`}
        />

        <ExampleBox title="Link States Demonstration">
          <div className="space-y-6 bg-zinc-100 dark:bg-zinc-800 p-6 rounded-lg">
            <div>
              <p className="text-sm font-semibold mb-3 text-zinc-700 dark:text-zinc-300">Hover over each link to see states</p>
              <div className="space-y-3">
                <a 
                  href="#link1" 
                  className="block text-blue-600 dark:text-blue-400 underline hover:text-red-500 dark:hover:text-red-400 hover:no-underline transition-all"
                >
                  Default link (blue → red on hover)
                </a>
                <a 
                  href="#link2" 
                  className="block text-purple-600 dark:text-purple-400 underline hover:text-purple-800 dark:hover:text-purple-300 transition-all"
                >
                  Visited-style link (purple)
                </a>
                <a 
                  href="#link3" 
                  className="block text-green-600 dark:text-green-400 underline decoration-2 hover:decoration-4 transition-all"
                >
                  Link with thicker underline on hover
                </a>
              </div>
            </div>

            <div className="border-t border-zinc-300 dark:border-zinc-600 pt-4">
              <p className="text-xs text-zinc-600 dark:text-zinc-400">
                💡 <strong>LVHA Order:</strong> Link → Visited → Hover → Active. This order ensures proper cascading.
              </p>
            </div>
          </div>
        </ExampleBox>

        <InfoBox type="warning" title="LVHA Order is Critical">
          CSS specificity means link pseudo-classes must be in this order:
          <strong> :link, :visited, :hover, :active</strong>. Wrong order causes some states to not work.
          Use the mnemonic: <strong>"LoVe HAte"</strong> or <strong>"Lord Vader's Handle"</strong>.
        </InfoBox>
      </section>

      <section>
        <h2 className="text-2xl font-semibold text-zinc-900 dark:text-zinc-100 mb-4">Text Decoration</h2>
        <p className="text-zinc-700 dark:text-zinc-300 mb-4">
          Control underlines and other text decorations on links.
        </p>

        <CodeBlock
          title="Link Decoration Styles"
          code={`/* Remove underline */
a {
  text-decoration: none;
}

/* Add underline on hover only */
a {
  text-decoration: none;
}

a:hover {
  text-decoration: underline;
}

/* Styled underline */
a {
  text-decoration: underline;
  text-decoration-color: #3498db;
  text-decoration-thickness: 2px;
  text-underline-offset: 4px;
}

/* Animated underline from center */
a {
  position: relative;
  text-decoration: none;
}

a::after {
  content: '';
  position: absolute;
  bottom: 0;
  left: 50%;
  width: 0;
  height: 2px;
  background: currentColor;
  transition: all 0.3s ease;
  transform: translateX(-50%);
}

a:hover::after {
  width: 100%;
}

/* Dashed underline */
a {
  text-decoration: underline dashed;
}

/* Wavy underline */
a {
  text-decoration: underline wavy;
}`}
        />

        <ExampleBox title="Underline Variations">
          <div className="space-y-4 bg-zinc-100 dark:bg-zinc-800 p-6 rounded-lg">
            <a href="#" className="block text-blue-600 dark:text-blue-400 no-underline hover:underline">
              No underline → Underline on hover
            </a>
            <a href="#" className="block text-green-600 dark:text-green-400 underline hover:no-underline">
              Underline → No underline on hover
            </a>
            <a href="#" className="block text-purple-600 dark:text-purple-400 underline" style={{ textDecorationThickness: '3px', textUnderlineOffset: '4px' }}>
              Thick underline with offset
            </a>
            <a href="#" className="block text-orange-600 dark:text-orange-400 underline decoration-dashed">
              Dashed underline
            </a>
            <a href="#" className="block text-pink-600 dark:text-pink-400 underline decoration-wavy">
              Wavy underline
            </a>
            <a 
              href="#" 
              className="block text-cyan-600 dark:text-cyan-400 relative no-underline
                        after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-0 after:h-0.5 
                        after:bg-current after:transition-all hover:after:w-full"
            >
              Animated underline (left to right)
            </a>
          </div>
        </ExampleBox>
      </section>

      <section>
        <h2 className="text-2xl font-semibold text-zinc-900 dark:text-zinc-100 mb-4">Button-Style Links</h2>
        <p className="text-zinc-700 dark:text-zinc-300 mb-4">
          Style links to look like buttons for call-to-action elements.
        </p>

        <CodeBlock
          title="Button Link Patterns"
          code={`/* Basic button link */
.btn-link {
  display: inline-block;
  padding: 12px 24px;
  background-color: #3498db;
  color: white;
  text-decoration: none;
  border-radius: 6px;
  font-weight: 500;
  transition: all 0.3s ease;
}

.btn-link:hover {
  background-color: #2980b9;
  transform: translateY(-2px);
  box-shadow: 0 4px 12px rgba(52, 152, 219, 0.4);
}

/* Outlined button */
.btn-outline {
  display: inline-block;
  padding: 12px 24px;
  border: 2px solid #3498db;
  color: #3498db;
  text-decoration: none;
  border-radius: 6px;
  transition: all 0.3s ease;
}

.btn-outline:hover {
  background-color: #3498db;
  color: white;
}

/* Ghost button */
.btn-ghost {
  display: inline-block;
  padding: 12px 24px;
  color: #3498db;
  text-decoration: none;
  border-radius: 6px;
  transition: all 0.3s ease;
}

.btn-ghost:hover {
  background-color: rgba(52, 152, 219, 0.1);
}

/* Gradient button */
.btn-gradient {
  display: inline-block;
  padding: 12px 24px;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  text-decoration: none;
  border-radius: 6px;
  transition: all 0.3s ease;
}

.btn-gradient:hover {
  transform: scale(1.05);
  box-shadow: 0 8px 20px rgba(102, 126, 234, 0.4);
}`}
        />

        <ExampleBox title="Button Link Styles">
          <div className="space-y-6">
            <div>
              <p className="text-sm font-semibold mb-4 text-zinc-700 dark:text-zinc-300">Solid Button Links</p>
              <div className="flex gap-3 flex-wrap">
                <a href="#" className="inline-block px-6 py-3 bg-blue-500 text-white no-underline rounded-lg hover:bg-blue-600 hover:-translate-y-0.5 hover:shadow-lg transition-all">
                  Primary Button
                </a>
                <a href="#" className="inline-block px-6 py-3 bg-green-500 text-white no-underline rounded-lg hover:bg-green-600 hover:scale-105 transition-all">
                  Success Button
                </a>
                <a href="#" className="inline-block px-6 py-3 bg-red-500 text-white no-underline rounded-lg hover:bg-red-600 transition-all">
                  Danger Button
                </a>
              </div>
            </div>

            <div>
              <p className="text-sm font-semibold mb-4 text-zinc-700 dark:text-zinc-300">Outlined Button Links</p>
              <div className="flex gap-3 flex-wrap">
                <a href="#" className="inline-block px-6 py-3 border-2 border-blue-500 text-blue-500 dark:text-blue-400 no-underline rounded-lg hover:bg-blue-500 hover:text-white transition-all">
                  Outlined Primary
                </a>
                <a href="#" className="inline-block px-6 py-3 border-2 border-purple-500 text-purple-500 dark:text-purple-400 no-underline rounded-lg hover:bg-purple-500 hover:text-white transition-all">
                  Outlined Purple
                </a>
              </div>
            </div>

            <div>
              <p className="text-sm font-semibold mb-4 text-zinc-700 dark:text-zinc-300">Special Effects</p>
              <div className="flex gap-3 flex-wrap">
                <a href="#" className="inline-block px-6 py-3 bg-gradient-to-r from-purple-500 to-pink-500 text-white no-underline rounded-lg hover:from-purple-600 hover:to-pink-600 hover:shadow-xl transition-all">
                  Gradient Button
                </a>
                <a href="#" className="inline-block px-6 py-3 bg-zinc-800 dark:bg-zinc-700 text-white no-underline rounded-lg hover:bg-zinc-900 dark:hover:bg-zinc-600 hover:scale-110 transition-all">
                  Scale on Hover
                </a>
                <a href="#" className="inline-block px-6 py-3 text-blue-600 dark:text-blue-400 no-underline rounded-lg hover:bg-blue-50 dark:hover:bg-blue-950/30 transition-all">
                  Ghost Button
                </a>
              </div>
            </div>
          </div>
        </ExampleBox>
      </section>

      <section>
        <h2 className="text-2xl font-semibold text-zinc-900 dark:text-zinc-100 mb-4">Icon Links</h2>
        <p className="text-zinc-700 dark:text-zinc-300 mb-4">
          Combine icons with links for better visual communication.
        </p>

        <CodeBlock
          title="Icon Link Patterns"
          code={`/* Link with icon */
.link-with-icon {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  color: #3498db;
  text-decoration: none;
  transition: all 0.2s ease;
}

.link-with-icon:hover {
  color: #2980b9;
  gap: 12px; /* Icon moves on hover */
}

/* External link indicator */
.external-link::after {
  content: '↗';
  margin-left: 4px;
  font-size: 0.85em;
}

/* Download link */
.download-link::before {
  content: '⬇';
  margin-right: 6px;
}`}
        />

        <ExampleBox title="Links with Icons">
          <div className="space-y-6 bg-zinc-100 dark:bg-zinc-800 p-6 rounded-lg">
            <div>
              <p className="text-sm font-semibold mb-4 text-zinc-700 dark:text-zinc-300">Icon + Text Links</p>
              <div className="space-y-3">
                <a href="#" className="flex items-center gap-2 text-blue-600 dark:text-blue-400 no-underline hover:gap-3 transition-all w-fit">
                  Learn More
                  <ArrowRight className="w-4 h-4" />
                </a>
                <a href="#" className="flex items-center gap-2 text-green-600 dark:text-green-400 no-underline hover:gap-3 transition-all w-fit">
                  <Download className="w-4 h-4" />
                  Download PDF
                </a>
                <a href="#" className="flex items-center gap-2 text-purple-600 dark:text-purple-400 no-underline hover:gap-3 transition-all w-fit">
                  Visit Website
                  <ExternalLink className="w-4 h-4" />
                </a>
              </div>
            </div>

            <div>
              <p className="text-sm font-semibold mb-4 text-zinc-700 dark:text-zinc-300">Icon Buttons</p>
              <div className="flex gap-3 flex-wrap">
                <a href="#" className="inline-flex items-center gap-2 px-6 py-3 bg-blue-500 text-white no-underline rounded-lg hover:bg-blue-600 transition-all">
                  <Download className="w-5 h-5" />
                  Download
                </a>
                <a href="#" className="inline-flex items-center gap-2 px-6 py-3 border-2 border-green-500 text-green-500 dark:text-green-400 no-underline rounded-lg hover:bg-green-500 hover:text-white transition-all">
                  Continue
                  <ArrowRight className="w-5 h-5" />
                </a>
              </div>
            </div>
          </div>
        </ExampleBox>
      </section>

      <section>
        <h2 className="text-2xl font-semibold text-zinc-900 dark:text-zinc-100 mb-4">Navigation Links</h2>
        <p className="text-zinc-700 dark:text-zinc-300 mb-4">
          Style navigation menus with active and hover states.
        </p>

        <CodeBlock
          title="Navigation Link Styling"
          code={`/* Navigation links */
.nav-link {
  display: inline-block;
  padding: 12px 20px;
  color: #555;
  text-decoration: none;
  font-weight: 500;
  border-bottom: 2px solid transparent;
  transition: all 0.2s ease;
}

.nav-link:hover {
  color: #3498db;
  border-bottom-color: #3498db;
}

.nav-link.active {
  color: #3498db;
  border-bottom-color: #3498db;
}

/* Tab-style navigation */
.tab-link {
  padding: 12px 24px;
  background: transparent;
  border-bottom: 3px solid transparent;
  color: #666;
  text-decoration: none;
  transition: all 0.2s ease;
}

.tab-link:hover {
  background: rgba(52, 152, 219, 0.1);
}

.tab-link.active {
  color: #3498db;
  border-bottom-color: #3498db;
  background: rgba(52, 152, 219, 0.05);
}`}
        />

        <ExampleBox title="Navigation Patterns">
          <div className="space-y-6">
            <div>
              <p className="text-sm font-semibold mb-4 text-zinc-700 dark:text-zinc-300">Underline Navigation</p>
              <nav className="flex gap-1 border-b border-zinc-200 dark:border-zinc-700">
                <a href="#" className="px-6 py-3 text-blue-600 dark:text-blue-400 no-underline border-b-2 border-blue-600 dark:border-blue-400 font-medium">
                  Home
                </a>
                <a href="#" className="px-6 py-3 text-zinc-600 dark:text-zinc-400 no-underline border-b-2 border-transparent hover:text-blue-600 dark:hover:text-blue-400 hover:border-blue-600 dark:hover:border-blue-400 transition-all">
                  About
                </a>
                <a href="#" className="px-6 py-3 text-zinc-600 dark:text-zinc-400 no-underline border-b-2 border-transparent hover:text-blue-600 dark:hover:text-blue-400 hover:border-blue-600 dark:hover:border-blue-400 transition-all">
                  Services
                </a>
                <a href="#" className="px-6 py-3 text-zinc-600 dark:text-zinc-400 no-underline border-b-2 border-transparent hover:text-blue-600 dark:hover:text-blue-400 hover:border-blue-600 dark:hover:border-blue-400 transition-all">
                  Contact
                </a>
              </nav>
            </div>

            <div>
              <p className="text-sm font-semibold mb-4 text-zinc-700 dark:text-zinc-300">Pill Navigation</p>
              <nav className="flex gap-2 p-2 bg-zinc-100 dark:bg-zinc-800 rounded-lg">
                <a href="#" className="px-6 py-2 bg-white dark:bg-zinc-700 text-zinc-900 dark:text-zinc-100 no-underline rounded-md shadow-sm font-medium">
                  Active
                </a>
                <a href="#" className="px-6 py-2 text-zinc-600 dark:text-zinc-400 no-underline rounded-md hover:bg-white dark:hover:bg-zinc-700 transition-all">
                  Link
                </a>
                <a href="#" className="px-6 py-2 text-zinc-600 dark:text-zinc-400 no-underline rounded-md hover:bg-white dark:hover:bg-zinc-700 transition-all">
                  Link
                </a>
                <a href="#" className="px-6 py-2 text-zinc-600 dark:text-zinc-400 no-underline rounded-md hover:bg-white dark:hover:bg-zinc-700 transition-all">
                  Link
                </a>
              </nav>
            </div>
          </div>
        </ExampleBox>
      </section>

      <section>
        <h2 className="text-2xl font-semibold text-zinc-900 dark:text-zinc-100 mb-4">Accessibility</h2>
        <p className="text-zinc-700 dark:text-zinc-300 mb-4">
          Ensure links are accessible to all users, including keyboard users and screen readers.
        </p>

        <CodeBlock
          title="Accessible Link Styling"
          code={`/* Visible focus state (keyboard navigation) */
a:focus {
  outline: 2px solid #3498db;
  outline-offset: 2px;
}

/* Better focus indicator */
a:focus-visible {
  outline: 3px solid #3498db;
  outline-offset: 3px;
  border-radius: 2px;
}

/* Skip to content link (hidden until focused) */
.skip-link {
  position: absolute;
  top: -40px;
  left: 0;
  background: #3498db;
  color: white;
  padding: 8px 16px;
  text-decoration: none;
  z-index: 100;
}

.skip-link:focus {
  top: 0;
}

/* Ensure sufficient color contrast */
a {
  color: #0066cc; /* WCAG AA compliant */
}

/* Don't rely on color alone */
a:hover {
  text-decoration: underline; /* Visual indicator */
}

/* External link indicator for screen readers */
.external-link::after {
  content: ' (opens in new window)';
  position: absolute;
  clip: rect(1px, 1px, 1px, 1px);
  /* Visible only to screen readers */
}`}
        />

        <InfoBox type="success" title="Accessible Link Checklist">
          <ul className="space-y-1">
            <li>✓ <strong>Color contrast:</strong> Minimum 4.5:1 ratio for text links</li>
            <li>✓ <strong>Focus indicator:</strong> Visible outline for keyboard users</li>
            <li>✓ <strong>Descriptive text:</strong> Avoid "click here" - use meaningful text</li>
            <li>✓ <strong>Visual distinction:</strong> Links should look different from text</li>
            <li>✓ <strong>External link indicator:</strong> Show when link opens new window</li>
            <li>✓ <strong>Hover state:</strong> Provide visual feedback on hover</li>
          </ul>
        </InfoBox>
      </section>

      <InfoBox type="success" title="Link Styling Best Practices">
        <ul className="space-y-2">
          <li>✓ <strong>Follow LVHA order</strong> - Link, Visited, Hover, Active for proper cascading</li>
          <li>✓ <strong>Make links visible</strong> - Use color, underline, or both to distinguish from text</li>
          <li>✓ <strong>Add focus states</strong> - Essential for keyboard navigation and accessibility</li>
          <li>✓ <strong>Use transitions</strong> - Smooth hover effects improve UX (200-300ms duration)</li>
          <li>✓ <strong>Button links for CTAs</strong> - Style important links as buttons</li>
          <li>✓ <strong>External link indicators</strong> - Show when links open new tabs/windows</li>
          <li>✓ <strong>Adequate click targets</strong> - Minimum 44×44px for touch devices</li>
          <li>✓ <strong>Test accessibility</strong> - Ensure keyboard navigation and screen reader support</li>
        </ul>
      </InfoBox>
    </div>
  );
}
