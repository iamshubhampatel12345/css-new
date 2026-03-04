import { CodeBlock } from '../components/CodeBlock';
import { ExampleBox } from '../components/ExampleBox';
import { InfoBox } from '../components/InfoBox';

export function TransitionsPage() {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-4xl font-bold text-zinc-900 dark:text-zinc-100 mb-4">CSS Transitions</h1>
        <p className="text-lg text-zinc-600 dark:text-zinc-400">
          Create smooth, professional animations between property changes without JavaScript using CSS transitions.
        </p>
      </div>

      <InfoBox type="info" title="Transitions Overview">
        CSS transitions enable smooth animations when CSS properties change. Instead of instant changes, transitions gradually interpolate values over time. They're perfect for hover effects, state changes, and subtle UI enhancements that improve user experience.
      </InfoBox>

      <div className="bg-gradient-to-r from-cyan-50 to-sky-50 dark:from-cyan-950/30 dark:to-sky-950/30 border border-cyan-200 dark:border-cyan-800 rounded-xl p-6">
        <h3 className="text-xl font-semibold text-cyan-900 dark:text-cyan-300 mb-3">Definition</h3>
        <p className="text-zinc-700 dark:text-zinc-300 leading-relaxed">
          <strong className="text-cyan-700 dark:text-cyan-400">CSS Transitions</strong> smoothly animate CSS property changes over a specified duration.
          Four properties control transitions: <strong>transition-property</strong> (what to animate), <strong>transition-duration</strong> (how long),
          <strong>transition-timing-function</strong> (easing curve), and <strong>transition-delay</strong> (when to start).
          Transitions require a trigger (like :hover) to change from one state to another. They're simpler than animations but perfect for interactive UI elements.
        </p>
      </div>

      <section>
        <h2 className="text-2xl font-semibold text-zinc-900 dark:text-zinc-100 mb-4">Transition Properties</h2>
        <p className="text-zinc-700 dark:text-zinc-300 mb-4">
          Four individual properties control transitions, or use the shorthand to set them all at once.
        </p>

        <CodeBlock
          title="Transition Property Syntax"
          code={`/* Individual properties */
.element {
  transition-property: background-color;  /* Which property to animate */
  transition-duration: 0.3s;              /* How long (seconds or ms) */
  transition-timing-function: ease;       /* Speed curve */
  transition-delay: 0s;                   /* Delay before starting */
}

/* Shorthand: property duration timing-function delay */
.element {
  transition: background-color 0.3s ease 0s;
}

/* Animate all properties */
.all-properties {
  transition: all 0.3s ease;
}

/* Multiple properties */
.multi {
  transition: 
    background-color 0.3s ease,
    transform 0.5s ease-out,
    opacity 0.2s linear;
}

/* No transition */
.instant {
  transition: none;
}`}
        />

        <ExampleBox title="Basic Transition Demo">
          <div className="space-y-4 bg-zinc-100 dark:bg-zinc-800 p-6 rounded-lg">
            <p className="text-sm font-semibold text-zinc-700 dark:text-zinc-300">Hover over boxes to see transitions</p>
            
            <div className="bg-blue-500 text-white p-6 rounded-lg cursor-pointer transition-all hover:bg-blue-700">
              transition: all 0.3s ease (color changes smoothly)
            </div>

            <div className="bg-green-500 text-white p-6 rounded-lg w-48 cursor-pointer transition-all duration-500 hover:w-full">
              Width transition (hover to expand)
            </div>

            <div className="bg-purple-500 text-white p-6 rounded-lg cursor-pointer transition-all hover:scale-110 hover:rotate-3">
              Transform transition (hover to scale & rotate)
            </div>
          </div>
        </ExampleBox>
      </section>

      <section>
        <h2 className="text-2xl font-semibold text-zinc-900 dark:text-zinc-100 mb-4">Transition Duration</h2>
        <p className="text-zinc-700 dark:text-zinc-300 mb-4">
          Duration controls how long the transition takes. Use seconds (s) or milliseconds (ms). Typical durations: fast (100-200ms), medium (300-500ms), slow (1s+).
        </p>

        <CodeBlock
          title="Duration Examples"
          code={`/* Duration in seconds */
.fast {
  transition-duration: 0.1s;   /* 100 milliseconds */
}

.medium {
  transition-duration: 0.5s;   /* 500 milliseconds */
}

.slow {
  transition-duration: 2s;     /* 2 seconds */
}

/* Duration in milliseconds */
.milliseconds {
  transition-duration: 300ms;  /* Same as 0.3s */
}

/* Different durations for different properties */
.multi-duration {
  transition: 
    color 0.2s,
    background 0.5s,
    transform 1s;
}`}
        />

        <ExampleBox title="Duration Comparison (Hover to Animate)">
          <div className="space-y-4 bg-zinc-100 dark:bg-zinc-800 p-6 rounded-lg">
            {[
              { label: '0.1s - Very Fast', duration: '0.1s', color: 'blue' },
              { label: '0.3s - Fast (Recommended for UI)', duration: '0.3s', color: 'green' },
              { label: '0.5s - Medium', duration: '0.5s', color: 'purple' },
              { label: '1s - Slow', duration: '1s', color: 'orange' },
              { label: '2s - Very Slow', duration: '2s', color: 'pink' },
            ].map(({ label, duration, color }) => (
              <div 
                key={label}
                className={`bg-${color}-500 text-white p-4 rounded-lg w-48 hover:w-full cursor-pointer`}
                style={{ transition: `width ${duration}` }}
              >
                {label}
              </div>
            ))}
          </div>
          <p className="text-xs text-zinc-600 dark:text-zinc-400 mt-2">
            Notice: Faster transitions feel snappier, slower ones are more dramatic
          </p>
        </ExampleBox>
      </section>

      <section>
        <h2 className="text-2xl font-semibold text-zinc-900 dark:text-zinc-100 mb-4">Transition Timing Functions</h2>
        <p className="text-zinc-700 dark:text-zinc-300 mb-4">
          Timing functions (easing curves) control the acceleration of the transition. They make animations feel more natural.
        </p>

        <CodeBlock
          title="Timing Function Options"
          code={`/* Built-in timing functions */
.linear {
  transition-timing-function: linear;
  /* Constant speed from start to end */
}

.ease {
  transition-timing-function: ease;  /* Default */
  /* Slow start, fast middle, slow end */
}

.ease-in {
  transition-timing-function: ease-in;
  /* Slow start, then accelerate */
}

.ease-out {
  transition-timing-function: ease-out;
  /* Fast start, then decelerate (best for UI) */
}

.ease-in-out {
  transition-timing-function: ease-in-out;
  /* Slow start and end, fast middle */
}

/* Custom cubic-bezier curves */
.custom {
  transition-timing-function: cubic-bezier(0.68, -0.55, 0.265, 1.55);
  /* Create custom easing at cubic-bezier.com */
}

/* Step functions */
.steps {
  transition-timing-function: steps(4, end);
  /* Jump in discrete steps instead of smooth */
}`}
        />

        <ExampleBox title="Timing Functions Comparison (Hover Each Box)">
          <div className="space-y-3 bg-zinc-100 dark:bg-zinc-800 p-6 rounded-lg">
            {[
              { name: 'linear', value: 'linear', desc: 'Constant speed' },
              { name: 'ease', value: 'ease', desc: 'Slow-Fast-Slow (default)' },
              { name: 'ease-in', value: 'ease-in', desc: 'Slow start' },
              { name: 'ease-out', value: 'ease-out', desc: 'Slow end (best for UI)' },
              { name: 'ease-in-out', value: 'ease-in-out', desc: 'Slow start & end' },
            ].map(({ name, value, desc }) => (
              <div key={name} className="space-y-1">
                <div className="flex justify-between text-sm dark:text-zinc-300">
                  <span className="font-semibold">{name}</span>
                  <span className="text-zinc-600 dark:text-zinc-400">{desc}</span>
                </div>
                <div 
                  className="bg-purple-500 text-white p-3 rounded w-32 hover:w-full cursor-pointer text-center"
                  style={{ transition: `width 1s ${value}` }}
                >
                  Hover me
                </div>
              </div>
            ))}
          </div>
          <p className="text-xs text-zinc-600 dark:text-zinc-400 mt-2">
            👆 Hover each box and notice the different acceleration patterns
          </p>
        </ExampleBox>

        <InfoBox type="tip" title="Choosing Timing Functions">
          <ul className="space-y-1">
            <li>• <strong>ease-out</strong> - Best for UI interactions (feels most natural)</li>
            <li>• <strong>ease-in-out</strong> - Good for looping/reversing animations</li>
            <li>• <strong>ease-in</strong> - Use sparingly (can feel sluggish)</li>
            <li>• <strong>linear</strong> - For progress bars, loading indicators</li>
            <li>• <strong>Custom cubic-bezier</strong> - Create unique brand animations</li>
          </ul>
        </InfoBox>
      </section>

      <section>
        <h2 className="text-2xl font-semibold text-zinc-900 dark:text-zinc-100 mb-4">Transition Delay</h2>
        <p className="text-zinc-700 dark:text-zinc-300 mb-4">
          Delay determines how long to wait before starting the transition. Perfect for creating staggered or sequential animations.
        </p>

        <CodeBlock
          title="Transition Delay Syntax"
          code={`/* Delay in seconds */
.delayed {
  transition: all 0.3s ease 1s;  /* Wait 1 second before starting */
}

/* Different delays for different properties */
.staggered {
  transition: 
    opacity 0.3s ease 0s,
    transform 0.3s ease 0.1s,
    background 0.3s ease 0.2s;
}

/* Delay multiple elements */
.item:nth-child(1) { transition-delay: 0s; }
.item:nth-child(2) { transition-delay: 0.1s; }
.item:nth-child(3) { transition-delay: 0.2s; }
.item:nth-child(4) { transition-delay: 0.3s; }`}
        />

        <ExampleBox title="Staggered Animation (Hover Container)">
          <div 
            className="bg-zinc-100 dark:bg-zinc-800 p-6 rounded-lg group cursor-pointer"
          >
            <p className="text-sm font-semibold mb-4 dark:text-zinc-300">Hover to see staggered effect ↓</p>
            <div className="flex gap-2">
              {[0, 0.1, 0.2, 0.3, 0.4].map((delay, i) => (
                <div 
                  key={i}
                  className="flex-1 bg-blue-500 text-white p-4 rounded text-center group-hover:bg-green-500 group-hover:scale-110"
                  style={{ 
                    transition: `all 0.3s ease ${delay}s`,
                  }}
                >
                  {i + 1}
                </div>
              ))}
            </div>
            <p className="text-xs text-zinc-600 dark:text-zinc-400 mt-3">
              Each box has an increasing delay: 0s, 0.1s, 0.2s, 0.3s, 0.4s
            </p>
          </div>
        </ExampleBox>
      </section>

      <section>
        <h2 className="text-2xl font-semibold text-zinc-900 dark:text-zinc-100 mb-4">Multiple Transitions</h2>
        <p className="text-zinc-700 dark:text-zinc-300 mb-4">
          Animate multiple properties simultaneously with different durations, timing functions, and delays.
        </p>

        <CodeBlock
          title="Multiple Property Transitions"
          code={`/* Transition multiple properties */
.card {
  transition: 
    background-color 0.3s ease,
    transform 0.5s ease-out,
    box-shadow 0.3s ease,
    opacity 0.2s linear;
}

.card:hover {
  background-color: #2ecc71;
  transform: scale(1.05) rotate(2deg);
  box-shadow: 0 10px 30px rgba(0,0,0,0.3);
  opacity: 0.9;
}

/* Or use 'all' for simplicity */
.simple {
  transition: all 0.3s ease;
}

/* Exclude specific properties */
.most {
  transition: all 0.3s ease;
  /* Then override specific ones */
  color: red;
  transition-property: transform, opacity;
  /* Only transform and opacity will transition */
}`}
        />

        <ExampleBox title="Multi-Property Transitions (Hover)">
          <div className="space-y-6">
            <div 
              className="bg-blue-500 text-white p-8 inline-block rounded-lg cursor-pointer shadow-md"
              style={{ 
                transition: 'background-color 0.3s ease, transform 0.5s ease-out, box-shadow 0.3s ease'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.backgroundColor = '#10b981';
                e.currentTarget.style.transform = 'scale(1.1) rotate(3deg)';
                e.currentTarget.style.boxShadow = '0 20px 40px rgba(0,0,0,0.3)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.backgroundColor = '#3b82f6';
                e.currentTarget.style.transform = 'scale(1) rotate(0deg)';
                e.currentTarget.style.boxShadow = '0 4px 6px rgba(0,0,0,0.1)';
              }}
            >
              <strong className="text-xl">Hover Me!</strong>
              <p className="text-sm mt-2 opacity-90">Color + Transform + Shadow</p>
            </div>
          </div>
        </ExampleBox>
      </section>

      <section>
        <h2 className="text-2xl font-semibold text-zinc-900 dark:text-zinc-100 mb-4">Practical Transition Examples</h2>

        <ExampleBox title="Real-World Transition Patterns">
          <div className="space-y-8">
            {/* Buttons */}
            <div>
              <h4 className="font-semibold mb-4 text-zinc-700 dark:text-zinc-300">Button Effects</h4>
              <div className="flex gap-4 flex-wrap">
                <button className="bg-blue-500 text-white px-6 py-3 rounded-lg transition-all duration-300 hover:bg-blue-600 hover:-translate-y-1 hover:shadow-lg">
                  Lift Effect
                </button>
                <button className="bg-green-500 text-white px-6 py-3 rounded-lg transition-all duration-300 hover:scale-110 hover:shadow-xl">
                  Scale Up
                </button>
                <button className="border-2 border-purple-500 text-purple-500 dark:text-purple-400 px-6 py-3 rounded-lg transition-all duration-300 hover:bg-purple-500 hover:text-white">
                  Fill In
                </button>
                <button className="bg-orange-500 text-white px-6 py-3 rounded-lg transition-all duration-300 hover:rounded-full hover:px-8">
                  Morph Shape
                </button>
              </div>
            </div>

            {/* Cards */}
            <div>
              <h4 className="font-semibold mb-4 text-zinc-700 dark:text-zinc-300">Card Hover States</h4>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {[1, 2, 3].map(n => (
                  <div 
                    key={n}
                    className="bg-white dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 rounded-lg p-6 transition-all duration-300 hover:shadow-2xl hover:-translate-y-2 cursor-pointer"
                  >
                    <div className="w-12 h-12 bg-blue-500 rounded-lg mb-4 transition-transform duration-300 hover:rotate-12"></div>
                    <h3 className="font-semibold text-lg mb-2 dark:text-zinc-100">Card {n}</h3>
                    <p className="text-zinc-600 dark:text-zinc-400 text-sm">Hover to see smooth elevation change</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Input Focus */}
            <div>
              <h4 className="font-semibold mb-4 text-zinc-700 dark:text-zinc-300">Input Focus States</h4>
              <input 
                type="text" 
                placeholder="Click to focus"
                className="w-full max-w-md px-4 py-3 border-2 border-zinc-300 dark:border-zinc-600 rounded-lg transition-all duration-300 focus:border-blue-500 focus:ring-4 focus:ring-blue-500/20 focus:outline-none dark:bg-zinc-800 dark:text-zinc-100"
              />
            </div>

            {/* Navigation Links */}
            <div>
              <h4 className="font-semibold mb-4 text-zinc-700 dark:text-zinc-300">Navigation Links</h4>
              <nav className="flex gap-6">
                {['Home', 'About', 'Services', 'Contact'].map(item => (
                  <a 
                    key={item}
                    href="#"
                    className="text-zinc-700 dark:text-zinc-300 font-medium relative transition-colors duration-300 hover:text-blue-500 dark:hover:text-blue-400
                             after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-0 after:h-0.5 after:bg-blue-500 
                             after:transition-all after:duration-300 hover:after:w-full"
                  >
                    {item}
                  </a>
                ))}
              </nav>
            </div>
          </div>
        </ExampleBox>
      </section>

      <section>
        <h2 className="text-2xl font-semibold text-zinc-900 dark:text-zinc-100 mb-4">Transitionable Properties</h2>
        <p className="text-zinc-700 dark:text-zinc-300 mb-4">
          Not all CSS properties can be transitioned. Only properties with interpolatable values (numbers, colors, lengths) work.
        </p>

        <CodeBlock
          title="Common Transitionable Properties"
          code={`/* ✅ CAN be transitioned */
.transitionable {
  /* Colors */
  color: blue;
  background-color: red;
  border-color: green;
  
  /* Dimensions */
  width: 100px;
  height: 100px;
  padding: 20px;
  margin: 10px;
  
  /* Transforms */
  transform: rotate(45deg);
  transform: scale(1.5);
  transform: translate(50px, 100px);
  
  /* Visual */
  opacity: 0.5;
  box-shadow: 0 5px 15px rgba(0,0,0,0.3);
  filter: blur(5px);
  
  /* Position */
  top: 50px;
  left: 100px;
}

/* ❌ CANNOT be transitioned */
.not-transitionable {
  display: none;        /* No interpolation between none/block */
  font-family: Arial;   /* Text values can't interpolate */
  position: absolute;   /* Keywords can't interpolate */
  visibility: hidden;   /* No interpolation */
}`}
        />

        <div className="bg-blue-50 dark:bg-blue-950/30 border border-blue-200 dark:border-blue-800 rounded-lg p-6">
          <h4 className="font-semibold mb-3 text-blue-900 dark:text-blue-300">Common Transitionable Properties</h4>
          <div className="grid md:grid-cols-2 gap-4 text-sm text-zinc-700 dark:text-zinc-300">
            <div>
              <strong className="text-blue-700 dark:text-blue-400">✅ Always work:</strong>
              <ul className="mt-2 space-y-1 ml-4">
                <li>• opacity</li>
                <li>• transform</li>
                <li>• colors (color, background-color)</li>
                <li>• dimensions (width, height, padding)</li>
              </ul>
            </div>
            <div>
              <strong className="text-red-700 dark:text-red-400">❌ Never work:</strong>
              <ul className="mt-2 space-y-1 ml-4">
                <li>• display</li>
                <li>• position</li>
                <li>• font-family</li>
                <li>• visibility (use opacity instead)</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      <InfoBox type="success" title="Transition Best Practices">
        <ul className="space-y-2">
          <li>✓ <strong>Use 200-400ms for most UI transitions</strong> - Fast enough to feel instant, slow enough to be smooth</li>
          <li>✓ <strong>Prefer ease-out for UI interactions</strong> - Feels most natural and responsive</li>
          <li>✓ <strong>Use transform over position properties</strong> - Better performance (GPU accelerated)</li>
          <li>✓ <strong>Transition specific properties, not 'all'</strong> - Better performance, fewer surprises</li>
          <li>✓ <strong>Test transitions on slower devices</strong> - Ensure they're not janky</li>
          <li>✓ <strong>Respect prefers-reduced-motion</strong> - Disable for accessibility</li>
          <li>✓ <strong>Use delays for staggered effects</strong> - Creates visual interest</li>
          <li>✓ <strong>Keep it subtle</strong> - Transitions enhance, don't distract</li>
        </ul>
      </InfoBox>
    </div>
  );
}
