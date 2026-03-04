import { CodeBlock } from '../components/CodeBlock';
import { ExampleBox } from '../components/ExampleBox';
import { InfoBox } from '../components/InfoBox';

export function TransformsPage() {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-4xl font-bold text-zinc-900 dark:text-zinc-100 mb-4">CSS Transforms</h1>
        <p className="text-lg text-zinc-600 dark:text-zinc-400">
          Transform elements in 2D and 3D space using translate, rotate, scale, and skew for dynamic visual effects.
        </p>
      </div>

      <InfoBox type="info" title="Transforms Overview">
        CSS transforms let you move, rotate, scale, and skew elements without affecting document flow. Transforms are GPU-accelerated, making them perfect for animations. They don't trigger layout recalculation, resulting in smooth, performant effects.
      </InfoBox>

      <div className="bg-gradient-to-r from-lime-50 to-green-50 dark:from-lime-950/30 dark:to-green-950/30 border border-lime-200 dark:border-lime-800 rounded-xl p-6">
        <h3 className="text-xl font-semibold text-lime-900 dark:text-lime-300 mb-3">Definition</h3>
        <p className="text-zinc-700 dark:text-zinc-300 leading-relaxed">
          <strong className="text-lime-700 dark:text-lime-400">CSS Transforms</strong> modify the coordinate space of elements using transformation functions.
          The four main 2D transforms are: <strong>translate</strong> (move), <strong>rotate</strong> (turn), <strong>scale</strong> (resize), and <strong>skew</strong> (slant).
          Transforms can be combined, applied in 3D, and controlled with transform-origin. Unlike changing position or dimensions,
          transforms don't affect document layout, making them ideal for animations and interactions.
        </p>
      </div>

      <section>
        <h2 className="text-2xl font-semibold text-zinc-900 dark:text-zinc-100 mb-4">Translate (Move)</h2>
        <p className="text-zinc-700 dark:text-zinc-300 mb-4">
          Translate moves an element from its current position. The element's original space in the layout remains reserved.
        </p>

        <CodeBlock
          title="Translate Functions"
          code={`/* Move in X and Y directions */
.translate-2d {
  transform: translate(50px, 100px);  /* X, Y */
}

/* Move horizontally only */
.translate-x {
  transform: translateX(50px);  /* Move 50px right */
  transform: translateX(-30px); /* Move 30px left */
}

/* Move vertically only */
.translate-y {
  transform: translateY(100px);  /* Move 100px down */
  transform: translateY(-50px);  /* Move 50px up */
}

/* 3D translate */
.translate-3d {
  transform: translate3d(50px, 100px, 20px);  /* X, Y, Z */
  transform: translateZ(50px);  /* Move toward viewer */
}

/* Percentage values (relative to element size) */
.translate-percent {
  transform: translate(50%, 100%);
  /* 50% of element's width, 100% of height */
}

/* Perfect centering trick */
.center {
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
}`}
        />

        <ExampleBox title="Translate Demonstrations">
          <div className="space-y-6">
            <div className="bg-zinc-100 dark:bg-zinc-800 p-8 rounded-lg">
              <p className="text-sm font-semibold mb-4 text-zinc-700 dark:text-zinc-300">2D Translation</p>
              <div className="flex gap-8 items-start">
                <div className="bg-blue-500 text-white p-6 rounded shadow">
                  Original Position
                </div>
                <div className="bg-green-500 text-white p-6 rounded shadow" style={{ transform: 'translate(40px, 20px)' }}>
                  translate(40px, 20px)
                </div>
              </div>
            </div>

            <div className="bg-zinc-100 dark:bg-zinc-800 p-8 rounded-lg">
              <p className="text-sm font-semibold mb-4 text-zinc-700 dark:text-zinc-300">Individual Axis Movement</p>
              <div className="grid grid-cols-3 gap-4">
                <div>
                  <p className="text-xs mb-2 dark:text-zinc-400">translateX(50px)</p>
                  <div className="bg-purple-500 text-white p-4 rounded text-center" style={{ transform: 'translateX(50px)' }}>
                    Right →
                  </div>
                </div>
                <div>
                  <p className="text-xs mb-2 dark:text-zinc-400">translateY(30px)</p>
                  <div className="bg-orange-500 text-white p-4 rounded text-center" style={{ transform: 'translateY(30px)' }}>
                    Down ↓
                  </div>
                </div>
                <div>
                  <p className="text-xs mb-2 dark:text-zinc-400">translate(-30px, -20px)</p>
                  <div className="bg-pink-500 text-white p-4 rounded text-center" style={{ transform: 'translate(-30px, -20px)' }}>
                    Up-Left ↖
                  </div>
                </div>
              </div>
            </div>
          </div>
        </ExampleBox>
      </section>

      <section>
        <h2 className="text-2xl font-semibold text-zinc-900 dark:text-zinc-100 mb-4">Rotate (Turn)</h2>
        <p className="text-zinc-700 dark:text-zinc-300 mb-4">
          Rotate spins an element around a point (default: center). Use degrees (deg), gradians (grad), radians (rad), or turns (turn).
        </p>

        <CodeBlock
          title="Rotate Functions"
          code={`/* Basic rotation in degrees */
.rotate {
  transform: rotate(45deg);   /* Clockwise 45 degrees */
  transform: rotate(-30deg);  /* Counter-clockwise */
}

/* Full circle */
.spin {
  transform: rotate(360deg);  /* Full rotation */
  transform: rotate(1turn);   /* Same as 360deg */
}

/* Other units */
.radians {
  transform: rotate(1.57rad);  /* ~90 degrees */
}

/* 3D rotation */
.rotate-3d {
  transform: rotateX(45deg);  /* Flip around X-axis */
  transform: rotateY(45deg);  /* Spin around Y-axis */
  transform: rotateZ(45deg);  /* Same as rotate() */
  transform: rotate3d(1, 1, 0, 45deg);  /* Custom axis */
}

/* Animation example */
@keyframes spin {
  from { transform: rotate(0deg); }
  to { transform: rotate(360deg); }
}`}
        />

        <ExampleBox title="Rotate Demonstrations">
          <div className="space-y-6">
            <div className="bg-zinc-100 dark:bg-zinc-800 p-8 rounded-lg">
              <p className="text-sm font-semibold mb-6 text-zinc-700 dark:text-zinc-300">Rotation Angles</p>
              <div className="flex gap-6 items-center justify-center flex-wrap">
                {[0, 45, 90, 135, 180, 225, 270, 315].map(deg => (
                  <div key={deg} className="text-center">
                    <div 
                      className="bg-purple-500 text-white p-4 w-20 h-20 flex items-center justify-center font-bold rounded shadow"
                      style={{ transform: `rotate(${deg}deg)` }}
                    >
                      {deg}°
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-zinc-100 dark:bg-zinc-800 p-8 rounded-lg">
              <p className="text-sm font-semibold mb-4 text-zinc-700 dark:text-zinc-300">Interactive Rotation (Hover)</p>
              <div className="flex gap-6 justify-center">
                <div className="bg-blue-500 text-white p-8 rounded-lg transition-transform duration-500 hover:rotate-180 cursor-pointer">
                  Hover: 180°
                </div>
                <div className="bg-green-500 text-white p-8 rounded-lg transition-transform duration-700 hover:rotate-[360deg] cursor-pointer">
                  Hover: 360°
                </div>
              </div>
            </div>
          </div>
        </ExampleBox>
      </section>

      <section>
        <h2 className="text-2xl font-semibold text-zinc-900 dark:text-zinc-100 mb-4">Scale (Resize)</h2>
        <p className="text-zinc-700 dark:text-zinc-300 mb-4">
          Scale changes the size of an element. Values greater than 1 enlarge, less than 1 shrink. Doesn't affect layout.
        </p>

        <CodeBlock
          title="Scale Functions"
          code={`/* Uniform scaling (both axes) */
.scale {
  transform: scale(1.5);    /* 150% of original size */
  transform: scale(0.5);    /* 50% of original size */
  transform: scale(2);      /* Double size */
}

/* Scale X and Y independently */
.scale-2d {
  transform: scale(2, 0.5);  /* 2x width, 0.5x height */
}

/* Scale individual axes */
.scale-x {
  transform: scaleX(2);      /* Double width only */
}

.scale-y {
  transform: scaleY(0.5);    /* Half height only */
}

/* 3D scale */
.scale-3d {
  transform: scale3d(2, 2, 1.5);  /* X, Y, Z */
  transform: scaleZ(2);            /* Z-axis only */
}

/* Flip/mirror */
.flip-horizontal {
  transform: scaleX(-1);     /* Mirror horizontally */
}

.flip-vertical {
  transform: scaleY(-1);     /* Mirror vertically */
}

/* Hover effect */
.card:hover {
  transform: scale(1.05);    /* Subtle grow on hover */
}`}
        />

        <ExampleBox title="Scale Demonstrations">
          <div className="space-y-6">
            <div className="bg-zinc-100 dark:bg-zinc-800 p-8 rounded-lg">
              <p className="text-sm font-semibold mb-6 text-zinc-700 dark:text-zinc-300">Different Scale Values</p>
              <div className="flex gap-8 items-center justify-center flex-wrap">
                {[0.5, 0.75, 1, 1.25, 1.5, 2].map(scale => (
                  <div key={scale} className="text-center">
                    <p className="text-xs mb-2 dark:text-zinc-400">scale({scale})</p>
                    <div 
                      className="bg-orange-500 text-white p-4 font-bold rounded shadow mx-auto"
                      style={{ transform: `scale(${scale})`, width: '60px', height: '60px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}
                    >
                      {scale}x
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-zinc-100 dark:bg-zinc-800 p-8 rounded-lg">
              <p className="text-sm font-semibold mb-4 text-zinc-700 dark:text-zinc-300">Axis-Specific Scaling & Flipping</p>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <div className="text-center">
                  <p className="text-xs mb-2 dark:text-zinc-400">scaleX(2)</p>
                  <div className="bg-blue-500 text-white p-4 rounded" style={{ transform: 'scaleX(2)' }}>
                    Wide
                  </div>
                </div>
                <div className="text-center">
                  <p className="text-xs mb-2 dark:text-zinc-400">scaleY(2)</p>
                  <div className="bg-green-500 text-white p-4 rounded" style={{ transform: 'scaleY(2)' }}>
                    Tall
                  </div>
                </div>
                <div className="text-center">
                  <p className="text-xs mb-2 dark:text-zinc-400">scaleX(-1)</p>
                  <div className="bg-purple-500 text-white p-4 rounded" style={{ transform: 'scaleX(-1)' }}>
                    Mirror →
                  </div>
                </div>
                <div className="text-center">
                  <p className="text-xs mb-2 dark:text-zinc-400">scale(-1, -1)</p>
                  <div className="bg-pink-500 text-white p-4 rounded" style={{ transform: 'scale(-1, -1)' }}>
                    Flipped
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-zinc-100 dark:bg-zinc-800 p-8 rounded-lg">
              <p className="text-sm font-semibold mb-4 text-zinc-700 dark:text-zinc-300">Hover to Scale (Common UI Pattern)</p>
              <div className="grid grid-cols-3 gap-4">
                {[1, 2, 3].map(n => (
                  <div 
                    key={n}
                    className="bg-blue-500 text-white p-6 rounded-lg cursor-pointer transition-transform duration-300 hover:scale-110 shadow-md"
                  >
                    <div className="text-2xl font-bold mb-2">Card {n}</div>
                    <p className="text-sm opacity-90">Hover to grow</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </ExampleBox>
      </section>

      <section>
        <h2 className="text-2xl font-semibold text-zinc-900 dark:text-zinc-100 mb-4">Skew (Slant)</h2>
        <p className="text-zinc-700 dark:text-zinc-300 mb-4">
          Skew tilts an element along the X and/or Y axis, creating a parallelogram effect.
        </p>

        <CodeBlock
          title="Skew Functions"
          code={`/* Skew both axes */
.skew {
  transform: skew(20deg, 10deg);  /* X-axis, Y-axis */
}

/* Skew X-axis only */
.skew-x {
  transform: skewX(20deg);  /* Tilt horizontally */
}

/* Skew Y-axis only */
.skew-y {
  transform: skewY(10deg);  /* Tilt vertically */
}

/* Practical example: slanted UI elements */
.slanted-header {
  transform: skewY(-2deg);
}

.parallelogram {
  transform: skew(20deg);
  /* Creates slanted shape */
}`}
        />

        <ExampleBox title="Skew Demonstrations">
          <div className="space-y-6 bg-zinc-100 dark:bg-zinc-800 p-8 rounded-lg">
            <div>
              <p className="text-sm font-semibold mb-4 text-zinc-700 dark:text-zinc-300">Skew Angles</p>
              <div className="grid grid-cols-3 gap-6">
                <div className="text-center">
                  <p className="text-xs mb-2 dark:text-zinc-400">skewX(20deg)</p>
                  <div className="bg-cyan-500 text-white p-6 rounded" style={{ transform: 'skewX(20deg)' }}>
                    Skew X
                  </div>
                </div>
                <div className="text-center">
                  <p className="text-xs mb-2 dark:text-zinc-400">skewY(20deg)</p>
                  <div className="bg-teal-500 text-white p-6 rounded" style={{ transform: 'skewY(20deg)' }}>
                    Skew Y
                  </div>
                </div>
                <div className="text-center">
                  <p className="text-xs mb-2 dark:text-zinc-400">skew(20deg, 10deg)</p>
                  <div className="bg-emerald-500 text-white p-6 rounded" style={{ transform: 'skew(20deg, 10deg)' }}>
                    Both Axes
                  </div>
                </div>
              </div>
            </div>
          </div>
        </ExampleBox>
      </section>

      <section>
        <h2 className="text-2xl font-semibold text-zinc-900 dark:text-zinc-100 mb-4">Transform Origin</h2>
        <p className="text-zinc-700 dark:text-zinc-300 mb-4">
          Transform-origin changes the point around which transforms occur. Default is center (50% 50%).
        </p>

        <CodeBlock
          title="Transform Origin Options"
          code={`/* Default (center) */
.center {
  transform-origin: center;       /* 50% 50% */
  transform-origin: 50% 50%;
}

/* Corners */
.top-left {
  transform-origin: top left;     /* 0% 0% */
  transform-origin: 0 0;
}

.top-right {
  transform-origin: top right;    /* 100% 0% */
}

.bottom-left {
  transform-origin: bottom left;  /* 0% 100% */
}

.bottom-right {
  transform-origin: bottom right; /* 100% 100% */
}

/* Custom point */
.custom {
  transform-origin: 30px 50px;    /* Specific pixel coordinates */
  transform-origin: 25% 75%;      /* Percentage */
}

/* 3D origin */
.origin-3d {
  transform-origin: 50% 50% -100px;  /* X Y Z */
}`}
        />

        <ExampleBox title="Transform Origin Comparison">
          <div className="bg-zinc-100 dark:bg-zinc-800 p-8 rounded-lg">
            <p className="text-sm font-semibold mb-6 text-zinc-700 dark:text-zinc-300">
              Hover each box (same rotation, different origin points)
            </p>
            <div className="grid grid-cols-3 gap-8">
              {[
                { name: 'Center', origin: 'center' },
                { name: 'Top Left', origin: 'top left' },
                { name: 'Bottom Right', origin: 'bottom right' }
              ].map(({ name, origin }) => (
                <div key={name} className="text-center">
                  <p className="text-xs mb-3 dark:text-zinc-400">{name}</p>
                  <div 
                    className="bg-blue-500 text-white p-6 rounded cursor-pointer transition-transform duration-500 hover:rotate-90"
                    style={{ transformOrigin: origin }}
                  >
                    Hover me
                  </div>
                </div>
              ))}
            </div>
          </div>
        </ExampleBox>
      </section>

      <section>
        <h2 className="text-2xl font-semibold text-zinc-900 dark:text-zinc-100 mb-4">Multiple Transforms</h2>
        <p className="text-zinc-700 dark:text-zinc-300 mb-4">
          Combine multiple transform functions in a single declaration. Order matters - transforms apply right to left.
        </p>

        <CodeBlock
          title="Combining Transforms"
          code={`/* Multiple transforms */
.combined {
  transform: translate(50px, 20px) rotate(45deg) scale(1.2);
  /* Applies: scale, then rotate, then translate */
}

/* Order matters! */
.order-1 {
  transform: rotate(45deg) translate(100px);
  /* Rotate first, then move (moves along rotated axis) */
}

.order-2 {
  transform: translate(100px) rotate(45deg);
  /* Move first, then rotate (rotates in place) */
}

/* Complex combination */
.complex {
  transform: 
    translateX(50px)
    rotate(30deg)
    scale(1.2)
    skewX(10deg);
}

/* With transform-origin */
.with-origin {
  transform: rotate(45deg) scale(1.5);
  transform-origin: top left;
}`}
        />

        <ExampleBox title="Transform Combinations">
          <div className="space-y-6">
            <div className="bg-zinc-100 dark:bg-zinc-800 p-8 rounded-lg">
              <p className="text-sm font-semibold mb-6 text-zinc-700 dark:text-zinc-300">Different Combinations (Hover)</p>
              <div className="grid grid-cols-3 gap-4">
                <div className="text-center">
                  <p className="text-xs mb-2 dark:text-zinc-400">Translate + Scale</p>
                  <div className="bg-purple-500 text-white p-6 rounded cursor-pointer transition-transform duration-300 hover:scale-125 hover:translate-x-4">
                    Hover
                  </div>
                </div>
                <div className="text-center">
                  <p className="text-xs mb-2 dark:text-zinc-400">Rotate + Scale</p>
                  <div className="bg-blue-500 text-white p-6 rounded cursor-pointer transition-transform duration-300 hover:rotate-45 hover:scale-110">
                    Hover
                  </div>
                </div>
                <div className="text-center">
                  <p className="text-xs mb-2 dark:text-zinc-400">All Combined</p>
                  <div className="bg-green-500 text-white p-6 rounded cursor-pointer transition-transform duration-300 hover:translate-y-2 hover:rotate-12 hover:scale-105">
                    Hover
                  </div>
                </div>
              </div>
            </div>
          </div>
        </ExampleBox>

        <InfoBox type="warning" title="Transform Order Matters!">
          Transforms apply from <strong>right to left</strong>, and the order significantly affects the result:
          <ul className="mt-2 space-y-1">
            <li>• <code className="bg-orange-100 dark:bg-orange-900 px-2 py-1 rounded text-xs">rotate() translate()</code> - Moves along rotated axis</li>
            <li>• <code className="bg-orange-100 dark:bg-orange-900 px-2 py-1 rounded text-xs">translate() rotate()</code> - Rotates in new position</li>
            <li>• Generally: scale → rotate → translate for predictable results</li>
          </ul>
        </InfoBox>
      </section>

      <section>
        <h2 className="text-2xl font-semibold text-zinc-900 dark:text-zinc-100 mb-4">Practical Transform Examples</h2>

        <ExampleBox title="Real-World Transform Patterns">
          <div className="space-y-8">
            {/* Card Flip */}
            <div>
              <h4 className="font-semibold mb-4 text-zinc-700 dark:text-zinc-300">3D Card Flip (Hover)</h4>
              <div className="perspective-1000">
                <div className="w-64 h-40 relative preserve-3d transition-transform duration-700 hover:rotate-y-180 cursor-pointer" style={{ transformStyle: 'preserve-3d' }}>
                  <div className="absolute inset-0 bg-blue-500 text-white rounded-lg p-6 flex items-center justify-center backface-hidden">
                    <span className="text-xl font-bold">Front Side</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Floating Button */}
            <div>
              <h4 className="font-semibold mb-4 text-zinc-700 dark:text-zinc-300">Floating Action Button</h4>
              <button className="bg-blue-500 text-white px-8 py-4 rounded-full shadow-lg transition-all duration-300 hover:scale-110 hover:-translate-y-2 hover:shadow-2xl">
                Hover Me
              </button>
            </div>

            {/* Perspective Cards */}
            <div>
              <h4 className="font-semibold mb-4 text-zinc-700 dark:text-zinc-300">Tilting Cards (Hover)</h4>
              <div className="grid grid-cols-3 gap-4">
                {[1, 2, 3].map(n => (
                  <div 
                    key={n}
                    className="bg-white dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 rounded-lg p-6 cursor-pointer transition-all duration-300 hover:scale-105"
                    style={{ 
                      transition: 'transform 0.3s ease',
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.transform = `perspective(1000px) rotateY(${n * 5}deg) translateY(-10px)`;
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.transform = 'perspective(1000px) rotateY(0deg) translateY(0)';
                    }}
                  >
                    <div className="text-3xl font-bold text-blue-500 mb-2">{n}</div>
                    <p className="text-sm text-zinc-600 dark:text-zinc-400">3D tilt effect</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </ExampleBox>
      </section>

      <InfoBox type="success" title="Transform Best Practices">
        <ul className="space-y-2">
          <li>✓ <strong>Use transforms for animations</strong> - GPU accelerated, better performance than position/size</li>
          <li>✓ <strong>Combine with transitions</strong> - Smooth animated transforms</li>
          <li>✓ <strong>translate() for movement</strong> - Better than top/left positioning</li>
          <li>✓ <strong>Remember order matters</strong> - Scale, rotate, then translate</li>
          <li>✓ <strong>Set transform-origin for rotation</strong> - Control the pivot point</li>
          <li>✓ <strong>Use scale for hover effects</strong> - More performant than changing dimensions</li>
          <li>✓ <strong>Avoid excessive 3D transforms</strong> - Can cause blurry text on some browsers</li>
          <li>✓ <strong>Test across browsers</strong> - 3D transforms have minor differences</li>
        </ul>
      </InfoBox>
    </div>
  );
}
