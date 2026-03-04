import { CodeBlock } from '../components/CodeBlock';
import { ExampleBox } from '../components/ExampleBox';
import { InfoBox } from '../components/InfoBox';

export function BordersPage() {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-4xl font-bold text-zinc-900 dark:text-zinc-100 mb-4">CSS Borders</h1>
        <p className="text-lg text-zinc-600 dark:text-zinc-400">
          Learn how to create and style borders around elements with width, style, color, and radius properties.
        </p>
      </div>

      <InfoBox type="info" title="Border Properties Overview">
        CSS borders allow you to create outlines around elements. You can control the width, style, color, and roundness of borders on all sides or individual sides. Borders are essential for defining element boundaries and creating visual hierarchy.
      </InfoBox>

      <div className="bg-gradient-to-r from-orange-50 to-red-50 dark:from-orange-950/30 dark:to-red-950/30 border border-orange-200 dark:border-orange-800 rounded-xl p-6">
        <h3 className="text-xl font-semibold text-orange-900 dark:text-orange-300 mb-3">Definition</h3>
        <p className="text-zinc-700 dark:text-zinc-300 leading-relaxed">
          <strong className="text-orange-700 dark:text-orange-400">CSS Borders</strong> are lines drawn around the edges of elements, sitting between the padding and margin in the box model. 
          Borders can be styled with different widths, styles (solid, dashed, dotted, etc.), colors, and can have rounded corners using border-radius. 
          Unlike outlines, borders <strong>affect the element's total dimensions</strong>.
        </p>
      </div>

      {/* Border Width */}
      <section>
        <h2 className="text-2xl font-semibold text-zinc-900 dark:text-zinc-100 mb-4">Border Width</h2>
        <p className="text-zinc-700 dark:text-zinc-300 mb-4">
          The <code className="bg-zinc-200 dark:bg-zinc-700 px-2 py-1 rounded">border-width</code> property specifies the thickness of borders. 
          It accepts values in pixels, em, rem, or keywords (thin, medium, thick). You can set different widths for each side.
        </p>

        <CodeBlock
          title="Border Width Examples"
          code={`/* Single value - all sides */
.thin { 
  border-width: 1px; 
}

.medium { 
  border-width: 3px; 
}

.thick { 
  border-width: 5px; 
}

/* Multiple values */
.all-sides { 
  border-width: 2px;                    /* All sides */
}

.vertical-horizontal { 
  border-width: 2px 4px;                /* Vertical | Horizontal */
}

.top-horizontal-bottom { 
  border-width: 2px 4px 6px;            /* Top | Horizontal | Bottom */
}

.custom { 
  border-width: 2px 4px 6px 8px;        /* Top | Right | Bottom | Left */
}

/* Individual sides */
.individual {
  border-top-width: 1px;
  border-right-width: 2px;
  border-bottom-width: 3px;
  border-left-width: 4px;
}`}
        />

        <ExampleBox title="Border Width Demonstrations">
          <div className="space-y-6">
            <div>
              <h4 className="font-semibold mb-3 text-zinc-700 dark:text-zinc-300">Uniform Widths</h4>
              <div className="grid md:grid-cols-4 gap-4">
                <div className="p-4 text-center border-solid border-zinc-900 dark:border-zinc-300 rounded bg-white dark:bg-zinc-800 dark:text-zinc-100" style={{ borderWidth: '1px' }}>
                  <div className="font-semibold">1px</div>
                  <div className="text-xs text-zinc-500 dark:text-zinc-400">Thin</div>
                </div>
                <div className="p-4 text-center border-solid border-zinc-900 dark:border-zinc-300 rounded bg-white dark:bg-zinc-800 dark:text-zinc-100" style={{ borderWidth: '3px' }}>
                  <div className="font-semibold">3px</div>
                  <div className="text-xs text-zinc-500 dark:text-zinc-400">Medium</div>
                </div>
                <div className="p-4 text-center border-solid border-zinc-900 dark:border-zinc-300 rounded bg-white dark:bg-zinc-800 dark:text-zinc-100" style={{ borderWidth: '5px' }}>
                  <div className="font-semibold">5px</div>
                  <div className="text-xs text-zinc-500 dark:text-zinc-400">Thick</div>
                </div>
                <div className="p-4 text-center border-solid border-zinc-900 dark:border-zinc-300 rounded bg-white dark:bg-zinc-800 dark:text-zinc-100" style={{ borderWidth: '8px' }}>
                  <div className="font-semibold">8px</div>
                  <div className="text-xs text-zinc-500 dark:text-zinc-400">Extra Thick</div>
                </div>
              </div>
            </div>

            <div>
              <h4 className="font-semibold mb-3 text-zinc-700 dark:text-zinc-300">Different Sides</h4>
              <div className="grid md:grid-cols-2 gap-4">
                <div className="p-6 text-center border-solid border-blue-500 bg-white dark:bg-zinc-800 rounded dark:text-zinc-100" style={{ borderWidth: '2px 4px' }}>
                  <div className="font-semibold mb-1">2px 4px</div>
                  <div className="text-xs text-zinc-500 dark:text-zinc-400">Vertical | Horizontal</div>
                </div>
                <div className="p-6 text-center border-solid border-green-500 bg-white dark:bg-zinc-800 rounded dark:text-zinc-100" style={{ borderWidth: '2px 4px 6px 8px' }}>
                  <div className="font-semibold mb-1">2px 4px 6px 8px</div>
                  <div className="text-xs text-zinc-500 dark:text-zinc-400">Top | Right | Bottom | Left</div>
                </div>
              </div>
            </div>
          </div>
        </ExampleBox>
      </section>

      {/* Border Style */}
      <section>
        <h2 className="text-2xl font-semibold text-zinc-900 dark:text-zinc-100 mb-4">Border Style</h2>
        <p className="text-zinc-700 dark:text-zinc-300 mb-4">
          The <code className="bg-zinc-200 dark:bg-zinc-700 px-2 py-1 rounded">border-style</code> property defines the line style of borders. 
          This property is <strong>required</strong> for borders to be visible - without a border-style, no border will appear.
        </p>

        <CodeBlock
          title="Border Style Options"
          code={`/* Border styles */
.solid { 
  border-style: solid;      /* Solid continuous line */
}

.dashed { 
  border-style: dashed;     /* Dashed line */
}

.dotted { 
  border-style: dotted;     /* Dotted line */
}

.double { 
  border-style: double;     /* Two parallel lines */
}

.groove { 
  border-style: groove;     /* 3D grooved effect */
}

.ridge { 
  border-style: ridge;      /* 3D ridged effect */
}

.inset { 
  border-style: inset;      /* 3D inset effect */
}

.outset { 
  border-style: outset;     /* 3D outset effect */
}

.none { 
  border-style: none;       /* No border */
}

.hidden { 
  border-style: hidden;     /* Same as none, but for table conflicts */
}

/* Mixed styles */
.mixed {
  border-style: solid dashed dotted double;  /* Top | Right | Bottom | Left */
}`}
        />

        <ExampleBox title="Border Style Gallery">
          <div className="grid md:grid-cols-4 gap-4">
            {[
              { name: 'solid', desc: 'Continuous line' },
              { name: 'dashed', desc: 'Dashed pattern' },
              { name: 'dotted', desc: 'Dotted pattern' },
              { name: 'double', desc: 'Two parallel lines' },
              { name: 'groove', desc: '3D grooved' },
              { name: 'ridge', desc: '3D ridged' },
              { name: 'inset', desc: '3D inset' },
              { name: 'outset', desc: '3D outset' }
            ].map(({ name, desc }) => (
              <div key={name} className="p-4 text-center border-zinc-900 dark:border-zinc-300 bg-white dark:bg-zinc-800 rounded" style={{ borderWidth: '4px', borderStyle: name as any }}>
                <div className="font-semibold dark:text-zinc-100">{name}</div>
                <div className="text-xs text-zinc-500 dark:text-zinc-400 mt-1">{desc}</div>
              </div>
            ))}
          </div>
        </ExampleBox>

        <InfoBox type="warning" title="Border Style is Required!">
          The border-style property must be set for a border to be visible. Even if you specify border-width and border-color, the border won't appear without a border-style value other than "none".
        </InfoBox>
      </section>

      {/* Border Color */}
      <section>
        <h2 className="text-2xl font-semibold text-zinc-900 dark:text-zinc-100 mb-4">Border Color</h2>
        <p className="text-zinc-700 dark:text-zinc-300 mb-4">
          The <code className="bg-zinc-200 dark:bg-zinc-700 px-2 py-1 rounded">border-color</code> property sets the color of borders. 
          It accepts any valid CSS color value: names, hex, RGB, RGBA, HSL, and HSLA. You can set different colors for each side.
        </p>

        <CodeBlock
          title="Border Color Examples"
          code={`/* Single color */
.red-border { 
  border-color: red; 
}

.hex-color { 
  border-color: #3498db; 
}

.rgba-color { 
  border-color: rgba(52, 152, 219, 0.5); 
}

/* Different colors per side */
.rainbow { 
  border-color: red blue green yellow;  /* Top | Right | Bottom | Left */
}

/* Individual sides */
.individual {
  border-top-color: #e74c3c;
  border-right-color: #3498db;
  border-bottom-color: #2ecc71;
  border-left-color: #f39c12;
}

/* Using currentColor */
.inherits-text-color {
  color: #3498db;
  border-color: currentColor;  /* Uses the text color */
}`}
        />

        <ExampleBox title="Border Color Demonstrations">
          <div className="space-y-6">
            <div>
              <h4 className="font-semibold mb-3 text-zinc-700 dark:text-zinc-300">Single Colors</h4>
              <div className="grid md:grid-cols-4 gap-4">
                <div className="p-4 text-center border-4 border-solid border-red-500 bg-white dark:bg-zinc-800 rounded dark:text-zinc-100">
                  <div className="font-semibold">Red</div>
                  <div className="text-xs text-zinc-500 dark:text-zinc-400">#ef4444</div>
                </div>
                <div className="p-4 text-center border-4 border-solid border-blue-500 bg-white dark:bg-zinc-800 rounded dark:text-zinc-100">
                  <div className="font-semibold">Blue</div>
                  <div className="text-xs text-zinc-500 dark:text-zinc-400">#3b82f6</div>
                </div>
                <div className="p-4 text-center border-4 border-solid border-green-500 bg-white dark:bg-zinc-800 rounded dark:text-zinc-100">
                  <div className="font-semibold">Green</div>
                  <div className="text-xs text-zinc-500 dark:text-zinc-400">#22c55e</div>
                </div>
                <div className="p-4 text-center border-4 border-solid border-purple-500 bg-white dark:bg-zinc-800 rounded dark:text-zinc-100">
                  <div className="font-semibold">Purple</div>
                  <div className="text-xs text-zinc-500 dark:text-zinc-400">#a855f7</div>
                </div>
              </div>
            </div>

            <div>
              <h4 className="font-semibold mb-3 text-zinc-700 dark:text-zinc-300">Multi-Color Borders</h4>
              <div className="grid md:grid-cols-2 gap-4">
                <div className="p-6 text-center border-4 border-solid bg-white dark:bg-zinc-800 rounded dark:text-zinc-100" style={{ borderColor: 'red blue green yellow' }}>
                  <div className="font-semibold mb-1">Rainbow Border</div>
                  <div className="text-xs text-zinc-500 dark:text-zinc-400">Different color per side</div>
                </div>
                <div className="p-6 text-center border-4 border-solid bg-white dark:bg-zinc-800 rounded dark:text-zinc-100" style={{ borderTopColor: '#e74c3c', borderRightColor: '#3498db', borderBottomColor: '#2ecc71', borderLeftColor: '#f39c12' }}>
                  <div className="font-semibold mb-1">Custom Colors</div>
                  <div className="text-xs text-zinc-500 dark:text-zinc-400">Individual side colors</div>
                </div>
              </div>
            </div>

            <div>
              <h4 className="font-semibold mb-3 text-zinc-700 dark:text-zinc-300">Transparent & Semi-Transparent</h4>
              <div className="grid md:grid-cols-3 gap-4">
                <div className="p-4 text-center border-4 border-solid bg-gradient-to-br from-blue-100 to-purple-100 dark:from-blue-900/20 dark:to-purple-900/20 rounded dark:text-zinc-100" style={{ borderColor: 'rgba(59, 130, 246, 0.3)' }}>
                  <div className="font-semibold">30% Opacity</div>
                </div>
                <div className="p-4 text-center border-4 border-solid bg-gradient-to-br from-blue-100 to-purple-100 dark:from-blue-900/20 dark:to-purple-900/20 rounded dark:text-zinc-100" style={{ borderColor: 'rgba(59, 130, 246, 0.6)' }}>
                  <div className="font-semibold">60% Opacity</div>
                </div>
                <div className="p-4 text-center border-4 border-solid bg-gradient-to-br from-blue-100 to-purple-100 dark:from-blue-900/20 dark:to-purple-900/20 rounded dark:text-zinc-100" style={{ borderColor: 'rgba(59, 130, 246, 1)' }}>
                  <div className="font-semibold">100% Opacity</div>
                </div>
              </div>
            </div>
          </div>
        </ExampleBox>
      </section>

      {/* Border Shorthand */}
      <section>
        <h2 className="text-2xl font-semibold text-zinc-900 dark:text-zinc-100 mb-4">Border Shorthand Property</h2>
        <p className="text-zinc-700 dark:text-zinc-300 mb-4">
          The <code className="bg-zinc-200 dark:bg-zinc-700 px-2 py-1 rounded">border</code> property is a shorthand that combines width, style, and color in one declaration. 
          The order is: width, style, color (though any order works).
        </p>

        <CodeBlock
          title="Border Shorthand Examples"
          code={`/* Shorthand: width style color */
.simple {
  border: 2px solid #3498db;
}

/* Individual sides with shorthand */
.sides {
  border-top: 3px solid red;
  border-right: 2px dashed blue;
  border-bottom: 1px dotted green;
  border-left: 4px double orange;
}

/* Remove specific border */
.no-top {
  border: 1px solid #ccc;
  border-top: none;
}

/* Partial values (missing values use defaults) */
.minimal {
  border: solid;              /* Uses default width and color */
  border: 2px;                /* Won't work - style is required! */
}

/* Full control */
.complete {
  border-width: 2px;
  border-style: solid;
  border-color: #3498db;
  /* Same as: border: 2px solid #3498db; */
}`}
        />

        <ExampleBox title="Border Shorthand Demonstrations">
          <div className="space-y-4">
            <div className="p-6 text-center border-2 border-solid border-blue-500 bg-white dark:bg-zinc-800 rounded dark:text-zinc-100">
              <div className="font-semibold mb-1">border: 2px solid #3498db</div>
              <div className="text-xs text-zinc-500 dark:text-zinc-400">All sides with one declaration</div>
            </div>
            <div className="p-6 text-center bg-white dark:bg-zinc-800 rounded dark:text-zinc-100" style={{ borderTop: '3px solid red', borderRight: '2px dashed blue', borderBottom: '1px dotted green', borderLeft: '4px double orange' }}>
              <div className="font-semibold mb-1">Different Borders Per Side</div>
              <div className="text-xs text-zinc-500 dark:text-zinc-400">Top: solid | Right: dashed | Bottom: dotted | Left: double</div>
            </div>
            <div className="grid md:grid-cols-2 gap-4">
              <div className="p-4 text-center border-2 border-solid border-zinc-400 dark:border-zinc-500 bg-white dark:bg-zinc-800 rounded dark:text-zinc-100" style={{ borderTop: 'none' }}>
                <div className="font-semibold text-sm">No Top Border</div>
              </div>
              <div className="p-4 text-center border-4 border-dashed border-purple-500 bg-white dark:bg-zinc-800 rounded dark:text-zinc-100">
                <div className="font-semibold text-sm">Dashed Border</div>
              </div>
            </div>
          </div>
        </ExampleBox>
      </section>

      {/* Border Radius */}
      <section>
        <h2 className="text-2xl font-semibold text-zinc-900 dark:text-zinc-100 mb-4">Border Radius (Rounded Corners)</h2>
        <p className="text-zinc-700 dark:text-zinc-300 mb-4">
          The <code className="bg-zinc-200 dark:bg-zinc-700 px-2 py-1 rounded">border-radius</code> property creates rounded corners on elements. 
          It works even without visible borders! You can control each corner individually or create perfect circles.
        </p>

        <CodeBlock
          title="Border Radius Examples"
          code={`/* Single value - all corners */
.rounded { 
  border-radius: 8px; 
}

.very-rounded { 
  border-radius: 20px; 
}

/* Circle (use 50% on square elements) */
.circle { 
  border-radius: 50%;
  width: 100px;
  height: 100px;
}

/* Pill shape */
.pill { 
  border-radius: 50px;     /* Large value for pill effect */
}

/* Different corners */
.custom { 
  border-radius: 10px 20px 30px 40px;  
  /* top-left | top-right | bottom-right | bottom-left */
}

/* Two values */
.asymmetric {
  border-radius: 20px 50px;  /* top-left & bottom-right | top-right & bottom-left */
}

/* Individual corners */
.individual {
  border-top-left-radius: 20px;
  border-top-right-radius: 0;
  border-bottom-right-radius: 20px;
  border-bottom-left-radius: 0;
}

/* Elliptical corners */
.ellipse {
  border-radius: 50px / 25px;  /* horizontal radius / vertical radius */
}

/* Percentage values */
.percentage {
  border-radius: 10%;  /* 10% of element's size */
}`}
        />

        <ExampleBox title="Border Radius Gallery">
          <div className="space-y-6">
            <div>
              <h4 className="font-semibold mb-3 text-zinc-700 dark:text-zinc-300">Standard Radius Values</h4>
              <div className="grid md:grid-cols-4 gap-4">
                <div className="h-24 bg-blue-500 text-white flex items-center justify-center font-semibold shadow-lg" style={{ borderRadius: '4px' }}>
                  <div className="text-center">
                    <div>4px</div>
                    <div className="text-xs opacity-80">Small</div>
                  </div>
                </div>
                <div className="h-24 bg-green-500 text-white flex items-center justify-center font-semibold shadow-lg" style={{ borderRadius: '12px' }}>
                  <div className="text-center">
                    <div>12px</div>
                    <div className="text-xs opacity-80">Medium</div>
                  </div>
                </div>
                <div className="h-24 bg-purple-500 text-white flex items-center justify-center font-semibold shadow-lg" style={{ borderRadius: '24px' }}>
                  <div className="text-center">
                    <div>24px</div>
                    <div className="text-xs opacity-80">Large</div>
                  </div>
                </div>
                <div className="h-24 w-24 mx-auto bg-orange-500 text-white flex items-center justify-center font-semibold shadow-lg" style={{ borderRadius: '50%' }}>
                  <div className="text-center">
                    <div>50%</div>
                    <div className="text-xs opacity-80">Circle</div>
                  </div>
                </div>
              </div>
            </div>

            <div>
              <h4 className="font-semibold mb-3 text-zinc-700 dark:text-zinc-300">Custom Corner Combinations</h4>
              <div className="grid md:grid-cols-3 gap-4">
                <div className="h-32 bg-gradient-to-br from-pink-500 to-rose-500 text-white flex items-center justify-center font-semibold shadow-lg" style={{ borderRadius: '10px 30px' }}>
                  <div className="text-center">
                    <div className="text-sm">10px 30px</div>
                    <div className="text-xs opacity-80">Asymmetric</div>
                  </div>
                </div>
                <div className="h-32 bg-gradient-to-br from-cyan-500 to-blue-500 text-white flex items-center justify-center font-semibold shadow-lg" style={{ borderRadius: '10px 20px 30px 40px' }}>
                  <div className="text-center">
                    <div className="text-sm">All Different</div>
                    <div className="text-xs opacity-80">10, 20, 30, 40px</div>
                  </div>
                </div>
                <div className="h-32 bg-gradient-to-br from-indigo-500 to-purple-500 text-white flex items-center justify-center font-semibold shadow-lg" style={{ borderTopLeftRadius: '40px', borderTopRightRadius: '0', borderBottomRightRadius: '40px', borderBottomLeftRadius: '0' }}>
                  <div className="text-center">
                    <div className="text-sm">Alternating</div>
                    <div className="text-xs opacity-80">40, 0, 40, 0px</div>
                  </div>
                </div>
              </div>
            </div>

            <div>
              <h4 className="font-semibold mb-3 text-zinc-700 dark:text-zinc-300">Practical Shapes</h4>
              <div className="grid md:grid-cols-4 gap-4">
                <div className="p-4 bg-blue-500 text-white flex items-center justify-center font-semibold shadow-lg" style={{ borderRadius: '100px' }}>
                  Pill Button
                </div>
                <div className="h-24 bg-green-500 text-white flex items-center justify-center font-semibold shadow-lg" style={{ borderRadius: '12px' }}>
                  Card
                </div>
                <div className="h-24 w-24 mx-auto bg-purple-500 text-white flex items-center justify-center font-semibold shadow-lg text-sm" style={{ borderRadius: '50%' }}>
                  Avatar
                </div>
                <div className="h-24 bg-orange-500 text-white flex items-center justify-center font-semibold shadow-lg text-sm" style={{ borderTopLeftRadius: '12px', borderTopRightRadius: '12px', borderBottomLeftRadius: '0', borderBottomRightRadius: '0' }}>
                  Tab Top
                </div>
              </div>
            </div>
          </div>
        </ExampleBox>

        <InfoBox type="tip" title="Border Radius Tips">
          <ul className="space-y-1">
            <li>• Use 50% to create perfect circles (on square elements)</li>
            <li>• Large pixel values (like 100px) create pill shapes on rectangular elements</li>
            <li>• Border radius works even without visible borders</li>
            <li>• Use percentages for responsive, proportional rounding</li>
            <li>• Elliptical corners use two values separated by a slash: 50px / 25px</li>
          </ul>
        </InfoBox>
      </section>

      {/* Border Images */}
      <section>
        <h2 className="text-2xl font-semibold text-zinc-900 dark:text-zinc-100 mb-4">Border Images (Advanced)</h2>
        <p className="text-zinc-700 dark:text-zinc-300 mb-4">
          The <code className="bg-zinc-200 dark:bg-zinc-700 px-2 py-1 rounded">border-image</code> property allows you to use images as borders. 
          It's an advanced feature that can create decorative borders, gradients, and patterns.
        </p>

        <CodeBlock
          title="Border Image Examples"
          code={`/* Gradient border */
.gradient-border {
  border: 4px solid;
  border-image: linear-gradient(45deg, #3498db, #2ecc71) 1;
}

/* Image border */
.image-border {
  border: 20px solid;
  border-image: url('border-pattern.png') 30 round;
}

/* Advanced gradient border with radius (workaround) */
.modern-gradient {
  border: 3px solid transparent;
  background: 
    linear-gradient(white, white) padding-box,
    linear-gradient(45deg, #667eea, #764ba2) border-box;
  border-radius: 12px;
}`}
        />

        <ExampleBox title="Border Image Examples">
          <div className="grid md:grid-cols-2 gap-6">
            <div 
              className="p-8 text-center font-semibold bg-white dark:bg-zinc-800 dark:text-zinc-100"
              style={{
                border: '4px solid',
                borderImage: 'linear-gradient(45deg, #3498db, #2ecc71) 1'
              }}
            >
              <div>Gradient Border</div>
              <div className="text-xs text-zinc-500 dark:text-zinc-400 mt-2 font-normal">Using border-image with gradient</div>
            </div>
            <div 
              className="p-8 text-center font-semibold text-white"
              style={{
                border: '4px solid transparent',
                background: 'linear-gradient(#1f2937, #1f2937) padding-box, linear-gradient(135deg, #667eea, #764ba2) border-box',
                borderRadius: '12px'
              }}
            >
              <div>Gradient + Radius</div>
              <div className="text-xs opacity-80 mt-2 font-normal">Advanced technique</div>
            </div>
          </div>
        </ExampleBox>
      </section>

      {/* Practical Examples */}
      <section>
        <h2 className="text-2xl font-semibold text-zinc-900 dark:text-zinc-100 mb-4">Practical Border Examples</h2>

        <CodeBlock
          title="Real-World Border Use Cases"
          code={`/* Modern Card */
.card {
  border: 1px solid #e5e7eb;
  border-radius: 12px;
  padding: 24px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
  transition: border-color 0.3s, box-shadow 0.3s;
}

.card:hover {
  border-color: #3498db;
  box-shadow: 0 4px 12px rgba(52, 152, 219, 0.2);
}

/* Outlined Button */
.btn-outlined {
  border: 2px solid #3498db;
  border-radius: 8px;
  color: #3498db;
  background: transparent;
  padding: 12px 24px;
  transition: all 0.3s;
}

.btn-outlined:hover {
  background: #3498db;
  color: white;
  transform: translateY(-2px);
}

/* Alert Box */
.alert {
  border-left: 4px solid #3498db;
  border-radius: 4px;
  background: #ebf5fb;
  padding: 16px;
}

.alert.success {
  border-left-color: #2ecc71;
  background: #d5f4e6;
}

/* Badge */
.badge {
  border: 1px solid #3498db;
  border-radius: 12px;
  padding: 4px 12px;
  font-size: 12px;
  display: inline-block;
}

/* Image with border */
.avatar {
  border: 3px solid white;
  border-radius: 50%;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.15);
}`}
        />

        <ExampleBox title="Real-World Border Components">
          <div className="space-y-6">
            {/* Cards */}
            <div>
              <h4 className="font-semibold mb-3 text-zinc-700 dark:text-zinc-300">Cards</h4>
              <div className="grid md:grid-cols-2 gap-4">
                <div className="border border-zinc-300 dark:border-zinc-600 rounded-xl p-6 shadow-sm hover:border-blue-500 hover:shadow-md transition-all bg-white dark:bg-zinc-800">
                  <h3 className="font-semibold text-lg mb-2 dark:text-zinc-100">Card Component</h3>
                  <p className="text-zinc-600 dark:text-zinc-400 text-sm">Hover to see border color change</p>
                </div>
                <div className="border-2 border-purple-500 rounded-xl p-6 shadow-lg bg-white dark:bg-zinc-800">
                  <h3 className="font-semibold text-lg mb-2 dark:text-zinc-100">Highlighted Card</h3>
                  <p className="text-zinc-600 dark:text-zinc-400 text-sm">With colored border</p>
                </div>
              </div>
            </div>

            {/* Buttons */}
            <div>
              <h4 className="font-semibold mb-3 text-zinc-700 dark:text-zinc-300">Buttons</h4>
              <div className="flex flex-wrap gap-3">
                <button className="border-2 border-blue-500 text-blue-500 dark:text-blue-400 dark:border-blue-400 px-6 py-2 rounded-lg hover:bg-blue-500 hover:text-white transition-all font-medium">
                  Primary Outline
                </button>
                <button className="border-2 border-green-500 text-green-500 dark:text-green-400 dark:border-green-400 px-6 py-2 rounded-full hover:bg-green-500 hover:text-white transition-all font-medium">
                  Success Pill
                </button>
                <button className="border-2 border-purple-500 text-purple-500 dark:text-purple-400 dark:border-purple-400 px-6 py-2 rounded hover:bg-purple-500 hover:text-white transition-all font-medium">
                  Action
                </button>
              </div>
            </div>

            {/* Alerts */}
            <div>
              <h4 className="font-semibold mb-3 text-zinc-700 dark:text-zinc-300">Alerts</h4>
              <div className="space-y-3">
                <div className="border-l-4 border-blue-500 bg-blue-50 dark:bg-blue-950/30 p-4 rounded-r">
                  <div className="font-semibold text-blue-700 dark:text-blue-400 mb-1">Information</div>
                  <div className="text-sm text-blue-600 dark:text-blue-300">This is an informational alert with a left border accent.</div>
                </div>
                <div className="border-l-4 border-green-500 bg-green-50 dark:bg-green-950/30 p-4 rounded-r">
                  <div className="font-semibold text-green-700 dark:text-green-400 mb-1">Success</div>
                  <div className="text-sm text-green-600 dark:text-green-300">Operation completed successfully!</div>
                </div>
                <div className="border-l-4 border-orange-500 bg-orange-50 dark:bg-orange-950/30 p-4 rounded-r">
                  <div className="font-semibold text-orange-700 dark:text-orange-400 mb-1">Warning</div>
                  <div className="text-sm text-orange-600 dark:text-orange-300">Please review this carefully.</div>
                </div>
              </div>
            </div>

            {/* Badges */}
            <div>
              <h4 className="font-semibold mb-3 text-zinc-700 dark:text-zinc-300">Badges & Tags</h4>
              <div className="flex flex-wrap gap-2">
                <span className="border border-blue-500 text-blue-600 dark:text-blue-400 dark:border-blue-400 rounded-full px-3 py-1 text-xs font-medium">New</span>
                <span className="border border-green-500 text-green-600 dark:text-green-400 dark:border-green-400 rounded-full px-3 py-1 text-xs font-medium">Active</span>
                <span className="border border-purple-500 text-purple-600 dark:text-purple-400 dark:border-purple-400 rounded-full px-3 py-1 text-xs font-medium">Premium</span>
                <span className="border border-orange-500 text-orange-600 dark:text-orange-400 dark:border-orange-400 rounded-lg px-3 py-1 text-xs font-medium">Hot</span>
                <span className="border border-red-500 text-red-600 dark:text-red-400 dark:border-red-400 rounded px-3 py-1 text-xs font-medium">Sale</span>
              </div>
            </div>
          </div>
        </ExampleBox>
      </section>

      <InfoBox type="success" title="Border Best Practices">
        <ul className="space-y-2">
          <li>✓ <strong>Use border-style</strong> - Required for borders to be visible</li>
          <li>✓ <strong>Combine with box-shadow</strong> - Creates depth and modern aesthetics</li>
          <li>✓ <strong>Use border-radius consistently</strong> - Maintain consistent rounding across your design</li>
          <li>✓ <strong>Consider box-sizing: border-box</strong> - Borders won't increase element size</li>
          <li>✓ <strong>Use subtle borders</strong> - 1px borders with light colors work well for separators</li>
          <li>✓ <strong>Accent borders</strong> - Thick left/top borders make great visual accents</li>
          <li>✓ <strong>Hover effects</strong> - Animate border-color for interactive feedback</li>
          <li>✓ <strong>Combine properties</strong> - Border + border-radius + box-shadow = modern design</li>
        </ul>
      </InfoBox>
    </div>
  );
}