import { CodeBlock } from '../components/CodeBlock';
import { ExampleBox } from '../components/ExampleBox';
import { InfoBox } from '../components/InfoBox';
import { useState } from 'react';

export function ColorsPage() {
  const [selectedColor, setSelectedColor] = useState('#3498db');

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-4xl font-bold text-zinc-900 dark:text-zinc-100 mb-4">CSS Colors</h1>
        <p className="text-lg text-zinc-600 dark:text-zinc-400">
          Learn all the different ways to define and use colors in CSS, from basic names to advanced transparency.
        </p>
      </div>

      <InfoBox type="info" title="Understanding Color in CSS">
        CSS provides multiple ways to specify colors: named colors, hexadecimal, RGB, RGBA, HSL, and HSLA. Each method has its own advantages depending on your use case and desired level of control.
      </InfoBox>

      {/* Color Names */}
      <section>
        <h2 className="text-2xl font-semibold text-zinc-900 dark:text-zinc-100 mb-4">Named Colors</h2>
        
        <div className="bg-gradient-to-r from-purple-50 to-pink-50 dark:from-purple-950/30 dark:to-pink-950/30 border border-purple-200 dark:border-purple-800 rounded-xl p-6 mb-6">
          <h3 className="text-xl font-semibold text-purple-900 dark:text-purple-300 mb-3">Definition</h3>
          <p className="text-zinc-700 dark:text-zinc-300 leading-relaxed">
            CSS supports <strong className="text-purple-700 dark:text-purple-400">140 standard named colors</strong> - predefined keywords 
            you can use directly without codes or values. While convenient and readable, they offer limited color choices compared to other methods.
          </p>
        </div>

        <CodeBlock
          title="Using Named Colors"
          code={`.red-text { 
  color: red; 
}

.blue-background { 
  background-color: blue; 
}

.green-border { 
  border: 2px solid green; 
}

.coral-heading {
  color: coral;
  background-color: lightcyan;
}`}
        />

        <ExampleBox title="Popular Named Colors">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            {[
              { name: 'red', color: 'red' },
              { name: 'blue', color: 'blue' },
              { name: 'green', color: 'green' },
              { name: 'yellow', color: 'yellow' },
              { name: 'purple', color: 'purple' },
              { name: 'orange', color: 'orange' },
              { name: 'pink', color: 'pink' },
              { name: 'teal', color: 'teal' },
              { name: 'navy', color: 'navy' },
              { name: 'maroon', color: 'maroon' },
              { name: 'olive', color: 'olive' },
              { name: 'coral', color: 'coral' },
              { name: 'crimson', color: 'crimson' },
              { name: 'gold', color: 'gold' },
              { name: 'indigo', color: 'indigo' },
              { name: 'tomato', color: 'tomato' },
            ].map(({ name, color }) => (
              <div key={name} className="text-center group">
                <div
                  className="h-20 rounded-lg border-2 border-zinc-300 dark:border-zinc-600 mb-2 shadow-md group-hover:scale-105 transition-transform cursor-pointer"
                  style={{ backgroundColor: color }}
                  title={color}
                />
                <p className="text-sm font-mono text-zinc-700 dark:text-zinc-300">{name}</p>
              </div>
            ))}
          </div>
        </ExampleBox>

        <InfoBox type="tip" title="When to Use Named Colors">
          Named colors are great for quick prototypes, learning, and when you need basic, universally recognized colors. For production designs with specific brand colors, use hex or RGB values instead.
        </InfoBox>
      </section>

      {/* HEX Colors */}
      <section>
        <h2 className="text-2xl font-semibold text-zinc-900 dark:text-zinc-100 mb-4">HEX Colors (Hexadecimal)</h2>
        
        <div className="bg-gradient-to-r from-blue-50 to-cyan-50 dark:from-blue-950/30 dark:to-cyan-950/30 border border-blue-200 dark:border-blue-800 rounded-xl p-6 mb-6">
          <h3 className="text-xl font-semibold text-blue-900 dark:text-blue-300 mb-3">Definition</h3>
          <p className="text-zinc-700 dark:text-zinc-300 leading-relaxed mb-4">
            <strong className="text-blue-700 dark:text-blue-400">HEX (hexadecimal)</strong> colors use a 6-digit code representing 
            Red, Green, and Blue values. Format: <code className="bg-blue-100 dark:bg-blue-900 px-2 py-1 rounded">#RRGGBB</code>
          </p>
          <div className="bg-white dark:bg-zinc-800 rounded-lg p-4 border border-blue-200 dark:border-blue-700">
            <p className="font-mono text-sm mb-2 dark:text-zinc-100">
              <span className="text-red-500">#FF</span>
              <span className="text-green-500">00</span>
              <span className="text-blue-500">00</span>
              <span className="ml-4 text-zinc-600 dark:text-zinc-400">= Red</span>
            </p>
            <p className="font-mono text-sm mb-2 dark:text-zinc-100">
              <span className="text-red-500">#00</span>
              <span className="text-green-500">FF</span>
              <span className="text-blue-500">00</span>
              <span className="ml-4 text-zinc-600 dark:text-zinc-400">= Green</span>
            </p>
            <p className="font-mono text-sm dark:text-zinc-100">
              <span className="text-red-500">#00</span>
              <span className="text-green-500">00</span>
              <span className="text-blue-500">FF</span>
              <span className="ml-4 text-zinc-600 dark:text-zinc-400">= Blue</span>
            </p>
          </div>
        </div>

        <CodeBlock
          title="HEX Color Examples"
          code={`/* Full hex format (6 digits) */
.primary { 
  color: #3498db;  /* Blue */
}

.success { 
  background-color: #2ecc71;  /* Green */
}

.danger { 
  border-color: #e74c3c;  /* Red */
}

/* Shorthand hex (3 digits - when pairs are identical) */
.white { color: #fff; }    /* Same as #ffffff */
.black { color: #000; }    /* Same as #000000 */
.red { color: #f00; }      /* Same as #ff0000 */
.gray { color: #888; }     /* Same as #888888 */

/* With transparency (8 digits - #RRGGBBAA) */
.semi-transparent {
  background-color: #3498db80;  /* 50% opacity */
}`}
        />

        <ExampleBox title="HEX Colors Palette">
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
            {[
              { name: '#3498db', color: '#3498db', label: 'Modern Blue' },
              { name: '#2ecc71', color: '#2ecc71', label: 'Success Green' },
              { name: '#e74c3c', color: '#e74c3c', label: 'Alert Red' },
              { name: '#f39c12', color: '#f39c12', label: 'Warning Orange' },
              { name: '#9b59b6', color: '#9b59b6', label: 'Royal Purple' },
              { name: '#1abc9c', color: '#1abc9c', label: 'Turquoise' },
            ].map(({ name, color, label }) => (
              <div key={name} className="bg-white dark:bg-zinc-800 rounded-lg p-4 border border-zinc-200 dark:border-zinc-700 hover:shadow-lg transition-shadow">
                <div
                  className="h-24 rounded-lg mb-3 shadow-inner"
                  style={{ backgroundColor: color }}
                />
                <p className="font-mono text-sm font-semibold text-zinc-700 dark:text-zinc-300">{name}</p>
                <p className="text-xs text-zinc-500 dark:text-zinc-500">{label}</p>
              </div>
            ))}
          </div>
        </ExampleBox>
      </section>
    </div>
  );
}