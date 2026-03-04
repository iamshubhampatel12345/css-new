import { CodeBlock } from '../components/CodeBlock';
import { ExampleBox } from '../components/ExampleBox';
import { InfoBox } from '../components/InfoBox';

export function PositionPage() {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-4xl font-bold text-zinc-900 dark:text-zinc-100 mb-4">CSS Position</h1>
        <p className="text-lg text-zinc-600 dark:text-zinc-400">
          Control element positioning with static, relative, absolute, fixed, and sticky values for precise layout control.
        </p>
      </div>

      <InfoBox type="info" title="Positioning Overview">
        The position property determines how elements are positioned in the document. It works with offset properties (top, right, bottom, left) to precisely place elements. Understanding positioning is essential for overlays, tooltips, sticky headers, and complex layouts.
      </InfoBox>

      <div className="bg-gradient-to-r from-yellow-50 to-amber-50 dark:from-yellow-950/30 dark:to-amber-950/30 border border-yellow-200 dark:border-yellow-800 rounded-xl p-6">
        <h3 className="text-xl font-semibold text-yellow-900 dark:text-yellow-300 mb-3">Definition</h3>
        <p className="text-zinc-700 dark:text-zinc-300 leading-relaxed">
          <strong className="text-yellow-700 dark:text-yellow-400">The position property</strong> specifies the positioning method for an element.
          Five values exist: <strong>static</strong> (default flow), <strong>relative</strong> (offset from normal position), 
          <strong>absolute</strong> (positioned relative to nearest positioned ancestor), <strong>fixed</strong> (relative to viewport), 
          and <strong>sticky</strong> (hybrid of relative and fixed). Positioned elements (non-static) can use z-index for layering.
        </p>
      </div>

      <section>
        <h2 className="text-2xl font-semibold text-zinc-900 dark:text-zinc-100 mb-4">Position: Static (Default)</h2>
        <p className="text-zinc-700 dark:text-zinc-300 mb-4">
          Static is the default positioning. Elements follow normal document flow and offset properties (top, left, etc.) have no effect.
        </p>

        <CodeBlock
          title="Static Positioning"
          code={`/* Default positioning */
.element {
  position: static;  /* Default value */
  /* top, right, bottom, left have NO effect */
  /* z-index has NO effect */
  /* Follows normal document flow */
}`}
        />

        <ExampleBox title="Static Positioning Demo">
          <div className="bg-zinc-100 dark:bg-zinc-800 p-4 rounded space-y-2">
            <div className="bg-blue-500 text-white p-4 rounded">Element 1 (static)</div>
            <div className="bg-green-500 text-white p-4 rounded">Element 2 (static)</div>
            <div className="bg-purple-500 text-white p-4 rounded">Element 3 (static)</div>
          </div>
          <p className="text-sm text-zinc-600 dark:text-zinc-400 mt-2">Elements stack naturally in normal flow</p>
        </ExampleBox>
      </section>

      <section>
        <h2 className="text-2xl font-semibold text-zinc-900 dark:text-zinc-100 mb-4">Position: Relative</h2>
        <p className="text-zinc-700 dark:text-zinc-300 mb-4">
          Relative positioning moves an element from its normal position, but the <strong>original space is preserved</strong>. 
          Other elements don't move to fill the gap.
        </p>

        <CodeBlock
          title="Relative Positioning"
          code={`/* Offset from normal position */
.relative {
  position: relative;
  top: 20px;     /* Move 20px down from original position */
  left: 30px;    /* Move 30px right from original position */
  /* Original space is still reserved */
  /* Becomes positioning context for absolute children */
}

/* Common use: Positioning context for children */
.parent {
  position: relative;  /* Doesn't move, just sets context */
}

.child {
  position: absolute;  /* Positioned relative to .parent */
  top: 0;
  right: 0;
}`}
        />

        <ExampleBox title="Relative Positioning Demonstrations">
          <div className="space-y-6">
            <div>
              <p className="text-sm font-semibold mb-3 text-zinc-700 dark:text-zinc-300">Element moved with relative positioning</p>
              <div className="bg-zinc-100 dark:bg-zinc-800 p-4 rounded">
                <div className="inline-block bg-blue-500 text-white p-4 rounded m-2">Normal</div>
                <div className="inline-block bg-green-500 text-white p-4 rounded m-2 relative" style={{ top: '20px', left: '40px' }}>
                  Relative (top: 20px, left: 40px)
                </div>
                <div className="inline-block bg-purple-500 text-white p-4 rounded m-2">Normal</div>
              </div>
              <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-2">
                Notice: Original space of green box is still reserved (gap remains)
              </p>
            </div>

            <div>
              <p className="text-sm font-semibold mb-3 text-zinc-700 dark:text-zinc-300">Relative as positioning context</p>
              <div className="relative bg-zinc-100 dark:bg-zinc-800 p-8 rounded h-48">
                <p className="text-zinc-700 dark:text-zinc-300">Parent (position: relative)</p>
                <div className="absolute top-2 right-2 bg-blue-500 text-white px-3 py-1 rounded text-sm">
                  Badge (absolute)
                </div>
              </div>
            </div>
          </div>
        </ExampleBox>
      </section>

      <section>
        <h2 className="text-2xl font-semibold text-zinc-900 dark:text-zinc-100 mb-4">Position: Absolute</h2>
        <p className="text-zinc-700 dark:text-zinc-300 mb-4">
          Absolute positioning removes an element from normal flow and positions it relative to its nearest <strong>positioned ancestor</strong> 
          (any ancestor with position other than static).
        </p>

        <CodeBlock
          title="Absolute Positioning"
          code={`/* Positioned relative to nearest positioned ancestor */
.absolute {
  position: absolute;
  top: 0;      /* Distance from top of positioned ancestor */
  right: 0;    /* Distance from right */
  bottom: 0;   /* Distance from bottom */
  left: 0;     /* Distance from left */
  /* Removed from normal flow */
  /* Other elements ignore it */
}

/* Common patterns */
.top-right {
  position: absolute;
  top: 10px;
  right: 10px;
}

.centered {
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
}

.fill-parent {
  position: absolute;
  top: 0;
  right: 0;
  bottom: 0;
  left: 0;
  /* Or use: inset: 0; */
}`}
        />

        <ExampleBox title="Absolute Positioning Gallery">
          <div className="space-y-6">
            <div>
              <p className="text-sm font-semibold mb-3 text-zinc-700 dark:text-zinc-300">Corners positioning</p>
              <div className="relative bg-zinc-100 dark:bg-zinc-800 p-4 rounded h-64">
                <div className="absolute top-2 left-2 bg-blue-500 text-white px-4 py-2 rounded">
                  Top Left
                </div>
                <div className="absolute top-2 right-2 bg-green-500 text-white px-4 py-2 rounded">
                  Top Right
                </div>
                <div className="absolute bottom-2 left-2 bg-purple-500 text-white px-4 py-2 rounded">
                  Bottom Left
                </div>
                <div className="absolute bottom-2 right-2 bg-orange-500 text-white px-4 py-2 rounded">
                  Bottom Right
                </div>
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-pink-500 text-white px-4 py-2 rounded">
                  Centered
                </div>
              </div>
            </div>

            <div>
              <p className="text-sm font-semibold mb-3 text-zinc-700 dark:text-zinc-300">Card with absolute badge</p>
              <div className="relative bg-white dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 rounded-lg p-6 max-w-sm">
                <div className="absolute -top-3 -right-3 bg-red-500 text-white text-xs font-bold px-3 py-1 rounded-full">
                  NEW
                </div>
                <h3 className="font-semibold text-lg mb-2 dark:text-zinc-100">Product Card</h3>
                <p className="text-zinc-600 dark:text-zinc-400">This card has an absolutely positioned badge in the top-right corner.</p>
              </div>
            </div>
          </div>
        </ExampleBox>

        <InfoBox type="tip" title="Absolute Positioning Context">
          An absolutely positioned element is positioned relative to its nearest positioned ancestor. 
          If no positioned ancestor exists, it's positioned relative to the document body. Always set <code className="bg-blue-100 dark:bg-blue-900 px-2 py-1 rounded text-xs">position: relative</code> on the parent to create a positioning context.
        </InfoBox>
      </section>

      <section>
        <h2 className="text-2xl font-semibold text-zinc-900 dark:text-zinc-100 mb-4">Position: Fixed</h2>
        <p className="text-zinc-700 dark:text-zinc-300 mb-4">
          Fixed positioning positions an element relative to the <strong>viewport</strong>. It stays in the same place even when scrolling.
        </p>

        <CodeBlock
          title="Fixed Positioning"
          code={`/* Positioned relative to viewport */
.fixed {
  position: fixed;
  top: 20px;      /* 20px from top of viewport */
  right: 20px;    /* 20px from right of viewport */
  /* Removed from normal flow */
  /* Stays in place when scrolling */
}

/* Common use cases */
.fixed-header {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  /* Full-width fixed header */
}

.floating-button {
  position: fixed;
  bottom: 20px;
  right: 20px;
  /* Floating action button */
}

.modal-overlay {
  position: fixed;
  top: 0;
  right: 0;
  bottom: 0;
  left: 0;
  /* Full-screen overlay */
}`}
        />

        <ExampleBox title="Fixed Positioning Examples">
          <div className="space-y-6">
            <div>
              <p className="text-sm font-semibold mb-3 text-zinc-700 dark:text-zinc-300">Fixed header simulation</p>
              <div className="relative bg-zinc-100 dark:bg-zinc-800 rounded overflow-hidden" style={{ height: '300px' }}>
                <div className="sticky top-0 bg-blue-600 text-white p-4 z-10 shadow-md">
                  Fixed Header (stays at top when scrolling)
                </div>
                <div className="p-4 space-y-4">
                  {[1, 2, 3, 4, 5, 6, 7, 8].map(n => (
                    <div key={n} className="bg-white dark:bg-zinc-700 p-4 rounded dark:text-zinc-100">
                      Content Block {n} - Scroll to see fixed header
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="bg-blue-50 dark:bg-blue-950/30 border border-blue-200 dark:border-blue-800 rounded-lg p-4">
              <p className="text-sm text-blue-900 dark:text-blue-300">
                <strong>Note:</strong> Fixed elements are commonly used for navigation headers, floating action buttons, 
                cookie consent banners, and chat widgets that should always remain visible.
              </p>
            </div>
          </div>
        </ExampleBox>
      </section>

      <section>
        <h2 className="text-2xl font-semibold text-zinc-900 dark:text-zinc-100 mb-4">Position: Sticky</h2>
        <p className="text-zinc-700 dark:text-zinc-300 mb-4">
          Sticky positioning is a hybrid: element behaves as <strong>relative</strong> until it reaches a scroll threshold, then becomes <strong>fixed</strong>.
        </p>

        <CodeBlock
          title="Sticky Positioning"
          code={`/* Sticky positioning */
.sticky {
  position: sticky;
  top: 0;  /* Sticks when element reaches top of viewport */
  /* Acts like relative until scroll threshold */
  /* Then becomes fixed */
}

/* Common use cases */
.sticky-header {
  position: sticky;
  top: 0;
  background: white;
  z-index: 10;
}

.sticky-sidebar {
  position: sticky;
  top: 20px;  /* Sticks 20px from top */
  align-self: flex-start;  /* Important for flex containers */
}

/* Table headers */
thead th {
  position: sticky;
  top: 0;
  background: white;
}`}
        />

        <ExampleBox title="Sticky Positioning Demo">
          <div className="bg-zinc-100 dark:bg-zinc-800 rounded overflow-auto" style={{ maxHeight: '400px' }}>
            <div className="p-4 space-y-4">
              <div className="bg-blue-100 dark:bg-blue-900/30 p-4 rounded dark:text-zinc-100">
                Scroll down to see sticky behavior
              </div>
              
              <div className="sticky top-0 bg-green-600 text-white p-4 rounded shadow-md z-10">
                <strong>Sticky Element</strong> - I stick to the top when scrolling!
              </div>

              {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map(n => (
                <div key={n} className="bg-white dark:bg-zinc-700 p-4 rounded dark:text-zinc-100">
                  Content Block {n}
                </div>
              ))}
            </div>
          </div>
        </ExampleBox>

        <InfoBox type="warning" title="Sticky Positioning Requirements">
          <ul className="space-y-1">
            <li>• Must specify at least one threshold: <code className="bg-orange-100 dark:bg-orange-900 px-2 py-1 rounded text-xs">top</code>, <code className="bg-orange-100 dark:bg-orange-900 px-2 py-1 rounded text-xs">right</code>, <code className="bg-orange-100 dark:bg-orange-900 px-2 py-1 rounded text-xs">bottom</code>, or <code className="bg-orange-100 dark:bg-orange-900 px-2 py-1 rounded text-xs">left</code></li>
            <li>• Parent container must have scrollable overflow</li>
            <li>• Parent can't have <code className="bg-orange-100 dark:bg-orange-900 px-2 py-1 rounded text-xs">overflow: hidden</code></li>
            <li>• Works within the parent's boundaries only</li>
          </ul>
        </InfoBox>
      </section>

      <section>
        <h2 className="text-2xl font-semibold text-zinc-900 dark:text-zinc-100 mb-4">Z-Index (Stacking Order)</h2>
        <p className="text-zinc-700 dark:text-zinc-300 mb-4">
          The <code className="bg-zinc-200 dark:bg-zinc-700 px-2 py-1 rounded">z-index</code> property controls the stacking order of positioned elements. 
          Higher z-index values appear on top.
        </p>

        <CodeBlock
          title="Z-Index Stacking"
          code={`/* z-index only works on positioned elements */
.layer1 {
  position: relative;
  z-index: 1;  /* Lower number = behind */
}

.layer2 {
  position: relative;
  z-index: 2;  /* Higher number = in front */
}

.layer3 {
  position: relative;
  z-index: 3;  /* Highest = on top */
}

/* Negative z-index */
.background {
  position: relative;
  z-index: -1;  /* Behind normal flow */
}

/* Common z-index scale */
.content { z-index: 1; }
.dropdown { z-index: 100; }
.sticky-header { z-index: 200; }
.modal-backdrop { z-index: 900; }
.modal { z-index: 1000; }
.tooltip { z-index: 1100; }`}
        />

        <ExampleBox title="Z-Index Demonstrations">
          <div className="space-y-6">
            <div>
              <p className="text-sm font-semibold mb-3 text-zinc-700 dark:text-zinc-300">Stacking order with z-index</p>
              <div className="relative h-64 bg-zinc-100 dark:bg-zinc-800 rounded">
                <div className="absolute w-40 h-40 bg-blue-500 text-white flex items-center justify-center rounded shadow-lg" 
                     style={{ top: '20px', left: '20px', zIndex: 1 }}>
                  <div className="text-center">
                    <div className="font-bold text-2xl">1</div>
                    <div className="text-sm">z-index: 1</div>
                  </div>
                </div>
                <div className="absolute w-40 h-40 bg-green-500 text-white flex items-center justify-center rounded shadow-lg" 
                     style={{ top: '60px', left: '60px', zIndex: 3 }}>
                  <div className="text-center">
                    <div className="font-bold text-2xl">3</div>
                    <div className="text-sm">z-index: 3 (top)</div>
                  </div>
                </div>
                <div className="absolute w-40 h-40 bg-purple-500 text-white flex items-center justify-center rounded shadow-lg" 
                     style={{ top: '100px', left: '100px', zIndex: 2 }}>
                  <div className="text-center">
                    <div className="font-bold text-2xl">2</div>
                    <div className="text-sm">z-index: 2</div>
                  </div>
                </div>
              </div>
            </div>

            <div>
              <p className="text-sm font-semibold mb-3 text-zinc-700 dark:text-zinc-300">Negative z-index (behind normal flow)</p>
              <div className="relative bg-white dark:bg-zinc-800 p-8 rounded border border-zinc-200 dark:border-zinc-700">
                <div className="absolute inset-0 bg-gradient-to-r from-blue-500/20 to-purple-500/20 rounded" style={{ zIndex: -1 }}></div>
                <p className="relative dark:text-zinc-100">
                  This text is above the gradient background (z-index: -1)
                </p>
              </div>
            </div>
          </div>
        </ExampleBox>

        <InfoBox type="tip" title="Z-Index Best Practices">
          <ul className="space-y-1">
            <li>• <strong>Only works on positioned elements</strong> (not position: static)</li>
            <li>• <strong>Use a consistent scale</strong> - E.g., 10, 20, 30 or 100, 200, 300</li>
            <li>• <strong>Avoid very high numbers</strong> - z-index: 999999 is code smell</li>
            <li>• <strong>Stacking contexts</strong> - z-index is relative to parent stacking context</li>
            <li>• <strong>Document your scale</strong> - Comment what each level is for</li>
          </ul>
        </InfoBox>
      </section>

      <InfoBox type="success" title="Position Property Best Practices">
        <ul className="space-y-2">
          <li>✓ <strong>Relative for positioning context</strong> - Parent for absolute children</li>
          <li>✓ <strong>Absolute for overlays and badges</strong> - Tooltips, modals, notifications</li>
          <li>✓ <strong>Fixed for persistent UI</strong> - Headers, floating buttons, cookie banners</li>
          <li>✓ <strong>Sticky for scroll-aware elements</strong> - Table headers, sidebars</li>
          <li>✓ <strong>Minimize use of absolute/fixed</strong> - Prefer flexbox/grid when possible</li>
          <li>✓ <strong>Set z-index scale early</strong> - Prevents z-index wars</li>
          <li>✓ <strong>Test on mobile</strong> - Fixed elements can block content</li>
          <li>✓ <strong>Consider accessibility</strong> - Screen readers and keyboard navigation</li>
        </ul>
      </InfoBox>
    </div>
  );
}
