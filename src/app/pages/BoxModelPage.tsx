import { CodeBlock } from '../components/CodeBlock';
import { ExampleBox } from '../components/ExampleBox';
import { InfoBox } from '../components/InfoBox';

export function BoxModelPage() {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-4xl font-bold text-zinc-900 dark:text-zinc-100 mb-4">CSS Box Model</h1>
        <p className="text-lg text-zinc-600 dark:text-zinc-400">
          Every element in CSS is a rectangular box consisting of content, padding, border, and margin. Understanding the box model is fundamental to CSS layout.
        </p>
      </div>

      <InfoBox type="info" title="What is the Box Model?">
        The CSS box model describes how every HTML element is rendered as a rectangular box. It consists of four layers: content (innermost), padding, border, and margin (outermost). This model determines the total space an element occupies on a page.
      </InfoBox>

      <section>
        <h2 className="text-2xl font-semibold text-zinc-900 dark:text-zinc-100 mb-4">Understanding the Box Model</h2>
        
        <div className="bg-gradient-to-r from-indigo-50 to-purple-50 dark:from-indigo-950/30 dark:to-purple-950/30 border border-indigo-200 dark:border-indigo-800 rounded-xl p-6 mb-6">
          <h3 className="text-xl font-semibold text-indigo-900 dark:text-indigo-300 mb-4">The Four Layers</h3>
          <div className="grid md:grid-cols-2 gap-4">
            <div className="bg-white dark:bg-zinc-800 rounded-lg p-4 border-l-4 border-blue-500">
              <h4 className="font-semibold text-blue-600 dark:text-blue-400 mb-2">1. Content</h4>
              <p className="text-sm text-zinc-700 dark:text-zinc-300">The actual content of the element (text, images, etc.). Width and height properties control this area.</p>
            </div>
            <div className="bg-white dark:bg-zinc-800 rounded-lg p-4 border-l-4 border-green-500">
              <h4 className="font-semibold text-green-600 dark:text-green-400 mb-2">2. Padding</h4>
              <p className="text-sm text-zinc-700 dark:text-zinc-300">Transparent space between content and border. Increases the element's size.</p>
            </div>
            <div className="bg-white dark:bg-zinc-800 rounded-lg p-4 border-l-4 border-yellow-500">
              <h4 className="font-semibold text-yellow-600 dark:text-yellow-400 mb-2">3. Border</h4>
              <p className="text-sm text-zinc-700 dark:text-zinc-300">A line surrounding the padding (if any) and content. Can be styled with color, width, and style.</p>
            </div>
            <div className="bg-white dark:bg-zinc-800 rounded-lg p-4 border-l-4 border-orange-500">
              <h4 className="font-semibold text-orange-600 dark:text-orange-400 mb-2">4. Margin</h4>
              <p className="text-sm text-zinc-700 dark:text-zinc-300">Transparent space outside the border. Creates distance between elements but doesn't add to element size.</p>
            </div>
          </div>
        </div>

        <ExampleBox title="Interactive Box Model Visualization">
          <div className="bg-orange-100 dark:bg-orange-900/30 p-8 rounded-lg border-2 border-orange-300 dark:border-orange-700">
            <div className="text-center mb-2 font-semibold text-orange-700 dark:text-orange-400 text-sm">← Margin (transparent, outside) →</div>
            <div className="bg-yellow-100 dark:bg-yellow-900/40 p-6 border-4 border-yellow-400 dark:border-yellow-600 rounded">
              <div className="text-center mb-2 font-semibold text-yellow-700 dark:text-yellow-400 text-sm">← Border (visible line) →</div>
              <div className="bg-green-100 dark:bg-green-900/40 p-6 border-4 border-green-400 dark:border-green-600 rounded">
                <div className="text-center mb-2 font-semibold text-green-700 dark:text-green-400 text-sm">← Padding (transparent, inside) →</div>
                <div className="bg-blue-600 dark:bg-blue-700 text-white p-8 text-center font-semibold rounded shadow-lg">
                  Content Area
                  <div className="text-xs mt-2 opacity-80">This is where your text, images, or other content lives</div>
                </div>
              </div>
            </div>
          </div>
          <div className="mt-4 text-sm text-zinc-600 dark:text-zinc-400 text-center">
            <strong>Remember:</strong> Content (blue) → Padding (green) → Border (yellow) → Margin (orange)
          </div>
        </ExampleBox>

        <CodeBlock
          title="Box Model Anatomy"
          code={`/* Box model example */
.box {
  /* Content dimensions */
  width: 300px;           
  height: 200px;          
  
  /* Padding - space inside border */
  padding: 20px;          
  
  /* Border - visible outline */
  border: 5px solid #333; 
  
  /* Margin - space outside border */
  margin: 15px;           
}

/* How size is calculated:
   Total width = width + padding-left + padding-right + border-left + border-right
   Total width = 300px + 20px + 20px + 5px + 5px = 350px
   
   Total height = height + padding-top + padding-bottom + border-top + border-bottom  
   Total height = 200px + 20px + 20px + 5px + 5px = 250px
*/`}
        />

        <InfoBox type="warning" title="Common Mistake">
          Many beginners forget that padding and border add to the element's total size. An element with width: 300px and padding: 20px will actually be 340px wide (300 + 20 + 20) unless you use box-sizing: border-box!
        </InfoBox>
      </section>

      <section>
        <h2 className="text-2xl font-semibold text-zinc-900 dark:text-zinc-100 mb-4">Box Sizing Property</h2>
        
        <div className="bg-gradient-to-r from-emerald-50 to-teal-50 dark:from-emerald-950/30 dark:to-teal-950/30 border border-emerald-200 dark:border-emerald-800 rounded-xl p-6 mb-6">
          <h3 className="text-xl font-semibold text-emerald-900 dark:text-emerald-300 mb-3">Definition</h3>
          <p className="text-zinc-700 dark:text-zinc-300 leading-relaxed">
            The <code className="bg-emerald-100 dark:bg-emerald-900 px-2 py-1 rounded font-mono">box-sizing</code> property controls 
            how the total width and height of an element is calculated. It fundamentally changes how the box model works.
          </p>
        </div>

        <CodeBlock
          title="Box Sizing Options"
          code={`/* content-box (default - NOT recommended) */
.content-box {
  box-sizing: content-box;
  width: 300px;
  padding: 20px;
  border: 5px solid black;
  /* Total width = 300 + 20 + 20 + 5 + 5 = 350px */
  /* Width ONLY applies to content area */
}

/* border-box (RECOMMENDED) */
.border-box {
  box-sizing: border-box;
  width: 300px;
  padding: 20px;
  border: 5px solid black;
  /* Total width = 300px (includes everything!) */
  /* Width includes content + padding + border */
}

/* ✅ BEST PRACTICE: Apply to all elements */
*,
*::before,
*::after {
  box-sizing: border-box;
}`}
        />

        <ExampleBox title="Box Sizing Comparison - See the Difference!">
          <div className="space-y-8">
            <div>
              <h4 className="font-semibold mb-3 text-zinc-900 dark:text-zinc-100 flex items-center gap-2">
                <span className="w-6 h-6 bg-red-500 rounded-full flex items-center justify-center text-white text-xs">✗</span>
                box-sizing: content-box (Default - Harder to work with)
              </h4>
              <div className="bg-blue-500 text-white p-5 border-4 border-blue-700 inline-block rounded-lg shadow-lg" style={{ width: '300px', boxSizing: 'content-box' }}>
                <div className="font-mono text-sm">width: 300px</div>
                <div className="text-xs mt-1 opacity-90">+ padding: 20px (both sides)</div>
                <div className="text-xs opacity-90">+ border: 4px (both sides)</div>
                <div className="font-semibold mt-2 text-yellow-300">= 348px total width</div>
              </div>
              <p className="text-sm text-zinc-600 dark:text-zinc-400 mt-2 italic">⚠️ The element is wider than specified!</p>
            </div>
            
            <div>
              <h4 className="font-semibold mb-3 text-zinc-900 dark:text-zinc-100 flex items-center gap-2">
                <span className="w-6 h-6 bg-green-500 rounded-full flex items-center justify-center text-white text-xs">✓</span>
                box-sizing: border-box (Recommended - Intuitive)
              </h4>
              <div className="bg-green-500 text-white p-5 border-4 border-green-700 inline-block rounded-lg shadow-lg" style={{ width: '300px', boxSizing: 'border-box' }}>
                <div className="font-mono text-sm">width: 300px</div>
                <div className="text-xs mt-1 opacity-90">(includes padding & border)</div>
                <div className="font-semibold mt-2 text-green-200">= 300px total width ✓</div>
              </div>
              <p className="text-sm text-zinc-600 dark:text-zinc-400 mt-2 italic">✓ The element is exactly the width you specified!</p>
            </div>

            <div className="bg-gradient-to-r from-blue-50 to-indigo-50 dark:from-blue-950/30 dark:to-indigo-950/30 border border-blue-200 dark:border-blue-700 rounded-lg p-4">
              <p className="text-sm text-zinc-700 dark:text-zinc-300">
                <strong className="text-blue-700 dark:text-blue-400">Visual proof:</strong> Notice how the green box 
                (border-box) is narrower than the blue box (content-box), even though both have width: 300px. 
                The green box's padding and border are included in those 300px, making it much easier to predict sizes!
              </p>
            </div>
          </div>
        </ExampleBox>
      </section>

      <InfoBox type="success" title="💡 Box Model Best Practices">
        <ul className="space-y-2">
          <li>✓ <strong>Always use box-sizing: border-box</strong> - Makes sizing predictable and intuitive</li>
          <li>✓ <strong>Use browser DevTools</strong> - Inspect any element to see its box model visually</li>
          <li>✓ <strong>Remember margin behavior</strong> - Margin doesn't add to element size, just creates space</li>
          <li>✓ <strong>Watch for margin collapse</strong> - Vertical margins between elements can merge</li>
          <li>✓ <strong>Use padding for internal spacing</strong> - Padding affects the element's clickable area</li>
        </ul>
      </InfoBox>
    </div>
  );
}