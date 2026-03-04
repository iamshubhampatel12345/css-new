import { CodeBlock } from '../components/CodeBlock';
import { ExampleBox } from '../components/ExampleBox';
import { InfoBox } from '../components/InfoBox';

export function FiltersPage() {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-4xl font-bold text-zinc-900 dark:text-zinc-100 mb-4">CSS Filters</h1>
        <p className="text-lg text-zinc-600 dark:text-zinc-400">
          Apply graphical effects like blur, brightness, contrast, saturation, and more to transform the appearance of elements with GPU-accelerated filters.
        </p>
      </div>

      <InfoBox type="info" title="Filters Overview">
        CSS filters apply visual effects to elements using GPU acceleration. The filter property accepts functions like blur(), brightness(), contrast(), grayscale(), and more. Filters can be combined, are hardware-accelerated for smooth performance, and work on images, backgrounds, and entire elements including their children.
      </InfoBox>

      <div className="bg-gradient-to-r from-cyan-50 to-sky-50 dark:from-cyan-950/30 dark:to-sky-950/30 border border-cyan-200 dark:border-cyan-800 rounded-xl p-6">
        <h3 className="text-xl font-semibold text-cyan-900 dark:text-cyan-300 mb-3">Definition</h3>
        <p className="text-zinc-700 dark:text-zinc-300 leading-relaxed">
          <strong className="text-cyan-700 dark:text-cyan-400">CSS Filters</strong> apply graphical effects to elements using the <strong>filter</strong> property.
          Available filter functions include: <strong>blur()</strong> (Gaussian blur), <strong>brightness()</strong> (lightness),
          <strong>contrast()</strong> (color intensity), <strong>grayscale()</strong> (remove color), <strong>saturate()</strong> (color intensity),
          <strong>hue-rotate()</strong> (color shifting), <strong>invert()</strong> (negative), <strong>opacity()</strong> (transparency),
          <strong>sepia()</strong> (warm tone), <strong>drop-shadow()</strong> (shadow), and <strong>url()</strong> (SVG filters).
          Multiple filters can be combined. Filters are GPU-accelerated and affect the entire element including descendants.
        </p>
      </div>

      {/* Blur */}
      <section>
        <h2 className="text-2xl font-semibold text-zinc-900 dark:text-zinc-100 mb-4">1. blur()</h2>
        <p className="text-zinc-700 dark:text-zinc-300 mb-4">
          Applies Gaussian blur to the element. Takes length value (px, rem, em). Larger values create more blur.
        </p>

        <CodeBlock
          title="blur() Filter Examples"
          code={`/* Basic blur */
.blur-light {
  filter: blur(2px);
  /* Slight blur */
}

.blur-medium {
  filter: blur(5px);
  /* Medium blur */
}

.blur-heavy {
  filter: blur(10px);
  /* Heavy blur */
}

/* Blur on hover (image galleries) */
.card:hover img {
  filter: blur(3px);
  transition: filter 0.3s;
}

/* Background blur (frosted glass effect) */
.glass-effect {
  backdrop-filter: blur(10px);
  background: rgba(255, 255, 255, 0.1);
  /* Blurs content behind element */
}

/* Blur overlay */
.modal-backdrop {
  filter: blur(8px);
  /* Blurs page content behind modal */
}

/* Common values */
/* blur(0) - No blur (default) */
/* blur(1px-3px) - Subtle blur */
/* blur(5px-10px) - Medium blur */
/* blur(15px+) - Heavy blur */

/* Performance note: blur is GPU-accelerated */`}
        />

        <ExampleBox title="blur() Demonstrations">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[
              { blur: 0, label: 'No Blur' },
              { blur: 2, label: 'blur(2px)' },
              { blur: 5, label: 'blur(5px)' },
              { blur: 10, label: 'blur(10px)' }
            ].map(({ blur, label }) => (
              <div key={blur} className="text-center">
                <div 
                  className="bg-gradient-to-br from-blue-500 to-purple-500 text-white p-6 mb-2 rounded-lg font-bold"
                  style={{ filter: `blur(${blur}px)` }}
                >
                  Filter
                </div>
                <p className="text-sm text-zinc-600 dark:text-zinc-400">{label}</p>
              </div>
            ))}
          </div>
        </ExampleBox>
      </section>

      {/* Brightness */}
      <section>
        <h2 className="text-2xl font-semibold text-zinc-900 dark:text-zinc-100 mb-4">2. brightness()</h2>
        <p className="text-zinc-700 dark:text-zinc-300 mb-4">
          Adjusts brightness. Values: 0 (black), 1 (original), &gt;1 (brighter). Accepts number or percentage.
        </p>

        <CodeBlock
          title="brightness() Filter Examples"
          code={`/* Brightness values */
.darken {
  filter: brightness(0.5);
  /* 50% darker */
}

.normal {
  filter: brightness(1);
  /* Original brightness (default) */
}

.brighten {
  filter: brightness(1.5);
  /* 50% brighter */
}

.very-bright {
  filter: brightness(2);
  /* 2x brightness */
}

/* Percentage syntax */
.dark {
  filter: brightness(50%);
  /* Same as brightness(0.5) */
}

/* Hover effects */
.image:hover {
  filter: brightness(1.2);
  transition: filter 0.3s;
  /* Brighten on hover */
}

/* Darken backgrounds */
.overlay {
  filter: brightness(0.3);
  /* Darken 70% */
}

/* Common patterns */
/* brightness(0) - Completely black */
/* brightness(0.5) - 50% darker */
/* brightness(1) - Original (default) */
/* brightness(1.5) - 50% brighter */
/* brightness(2) - 100% brighter */

/* Combine with other effects */
.card:hover {
  filter: brightness(1.1) contrast(1.1);
}`}
        />

        <ExampleBox title="brightness() Demonstrations">
          <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
            {[0.3, 0.6, 1, 1.5, 2].map(value => (
              <div key={value} className="text-center">
                <div 
                  className="bg-gradient-to-br from-green-500 to-blue-500 text-white p-6 mb-2 rounded-lg font-bold"
                  style={{ filter: `brightness(${value})` }}
                >
                  {value}x
                </div>
                <p className="text-sm text-zinc-600 dark:text-zinc-400">brightness({value})</p>
              </div>
            ))}
          </div>
        </ExampleBox>
      </section>

      {/* Contrast */}
      <section>
        <h2 className="text-2xl font-semibold text-zinc-900 dark:text-zinc-100 mb-4">3. contrast()</h2>
        <p className="text-zinc-700 dark:text-zinc-300 mb-4">
          Adjusts color contrast. Values: 0 (gray), 1 (original), &gt;1 (more contrast).
        </p>

        <CodeBlock
          title="contrast() Filter Examples"
          code={`/* Contrast values */
.low-contrast {
  filter: contrast(0.5);
  /* 50% less contrast */
}

.normal {
  filter: contrast(1);
  /* Original contrast (default) */
}

.high-contrast {
  filter: contrast(1.5);
  /* 50% more contrast */
}

.very-high-contrast {
  filter: contrast(2);
  /* Double contrast */
}

/* Accessibility - high contrast mode */
@media (prefers-contrast: high) {
  img {
    filter: contrast(1.2);
  }
}

/* Image enhancement */
.photo {
  filter: contrast(1.1) brightness(1.05);
  /* Slightly enhance photos */
}

/* Hover states */
.thumbnail:hover {
  filter: contrast(1.3);
  transition: filter 0.3s;
}

/* Common values */
/* contrast(0) - Completely gray */
/* contrast(0.5) - Low contrast */
/* contrast(1) - Original (default) */
/* contrast(1.5) - High contrast */
/* contrast(2+) - Very high contrast */`}
        />

        <ExampleBox title="contrast() Demonstrations">
          <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
            {[0.3, 0.6, 1, 1.5, 2].map(value => (
              <div key={value} className="text-center">
                <div 
                  className="bg-gradient-to-br from-orange-500 to-pink-500 text-white p-6 mb-2 rounded-lg font-bold"
                  style={{ filter: `contrast(${value})` }}
                >
                  {value}x
                </div>
                <p className="text-sm text-zinc-600 dark:text-zinc-400">contrast({value})</p>
              </div>
            ))}
          </div>
        </ExampleBox>
      </section>

      {/* Grayscale */}
      <section>
        <h2 className="text-2xl font-semibold text-zinc-900 dark:text-zinc-100 mb-4">4. grayscale()</h2>
        <p className="text-zinc-700 dark:text-zinc-300 mb-4">
          Converts element to grayscale. Values: 0 (full color), 1 or 100% (fully grayscale).
        </p>

        <CodeBlock
          title="grayscale() Filter Examples"
          code={`/* Grayscale values */
.color {
  filter: grayscale(0);
  /* Full color (default) */
}

.partial-gray {
  filter: grayscale(0.5);
  /* 50% grayscale */
}

.grayscale {
  filter: grayscale(1);
  /* Fully grayscale */
}

/* Percentage syntax */
.gray {
  filter: grayscale(100%);
  /* Same as grayscale(1) */
}

/* Hover effects - color on hover */
.photo {
  filter: grayscale(1);
  transition: filter 0.3s;
}

.photo:hover {
  filter: grayscale(0);
  /* Restore color on hover */
}

/* Disabled state */
button:disabled {
  filter: grayscale(1) opacity(0.6);
  cursor: not-allowed;
}

/* Image galleries */
.gallery img {
  filter: grayscale(100%);
}

.gallery img:hover {
  filter: grayscale(0);
}

/* Inactive tabs */
.tab:not(.active) {
  filter: grayscale(1);
  opacity: 0.7;
}`}
        />

        <ExampleBox title="grayscale() Demonstrations">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[0, 0.33, 0.66, 1].map(value => (
              <div key={value} className="text-center">
                <div 
                  className="bg-gradient-to-br from-pink-500 via-purple-500 to-blue-500 text-white p-6 mb-2 rounded-lg font-bold"
                  style={{ filter: `grayscale(${value})` }}
                >
                  Color
                </div>
                <p className="text-sm text-zinc-600 dark:text-zinc-400">grayscale({value})</p>
              </div>
            ))}
          </div>

          <div className="mt-6">
            <p className="text-sm font-semibold mb-3 text-zinc-700 dark:text-zinc-300">Hover to restore color:</p>
            <div className="grid grid-cols-3 gap-4">
              {['blue', 'green', 'purple'].map(color => (
                <div 
                  key={color}
                  className={`bg-${color}-500 text-white p-6 rounded-lg font-bold text-center transition-all duration-300 cursor-pointer`}
                  style={{ filter: 'grayscale(1)' }}
                  onMouseEnter={(e) => e.currentTarget.style.filter = 'grayscale(0)'}
                  onMouseLeave={(e) => e.currentTarget.style.filter = 'grayscale(1)'}
                >
                  Hover Me
                </div>
              ))}
            </div>
          </div>
        </ExampleBox>
      </section>

      {/* Saturate */}
      <section>
        <h2 className="text-2xl font-semibold text-zinc-900 dark:text-zinc-100 mb-4">5. saturate()</h2>
        <p className="text-zinc-700 dark:text-zinc-300 mb-4">
          Adjusts color saturation. Values: 0 (completely unsaturated), 1 (original), &gt;1 (oversaturated).
        </p>

        <CodeBlock
          title="saturate() Filter Examples"
          code={`/* Saturation values */
.desaturated {
  filter: saturate(0);
  /* No color saturation (grayscale) */
}

.low-saturation {
  filter: saturate(0.5);
  /* 50% less saturated */
}

.normal {
  filter: saturate(1);
  /* Original saturation (default) */
}

.vibrant {
  filter: saturate(1.5);
  /* 50% more saturated */
}

.super-saturated {
  filter: saturate(2);
  /* Double saturation - very vibrant */
}

/* Enhance images */
.photo {
  filter: saturate(1.2);
  /* Slightly boost colors */
}

/* Muted aesthetic */
.muted-design {
  filter: saturate(0.7);
  /* Reduce color intensity */
}

/* Hover effect */
.card {
  filter: saturate(0.8);
  transition: filter 0.3s;
}

.card:hover {
  filter: saturate(1.2);
  /* Boost colors on hover */
}`}
        />

        <ExampleBox title="saturate() Demonstrations">
          <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
            {[0, 0.5, 1, 1.5, 2.5].map(value => (
              <div key={value} className="text-center">
                <div 
                  className="bg-gradient-to-br from-red-500 via-yellow-500 to-green-500 text-white p-6 mb-2 rounded-lg font-bold"
                  style={{ filter: `saturate(${value})` }}
                >
                  {value}x
                </div>
                <p className="text-sm text-zinc-600 dark:text-zinc-400">saturate({value})</p>
              </div>
            ))}
          </div>
        </ExampleBox>
      </section>

      {/* Hue Rotate */}
      <section>
        <h2 className="text-2xl font-semibold text-zinc-900 dark:text-zinc-100 mb-4">6. hue-rotate()</h2>
        <p className="text-zinc-700 dark:text-zinc-300 mb-4">
          Rotates hue around the color wheel. Takes angle value (deg, rad, turn). 0deg to 360deg.
        </p>

        <CodeBlock
          title="hue-rotate() Filter Examples"
          code={`/* Hue rotation values */
.original {
  filter: hue-rotate(0deg);
  /* No rotation (default) */
}

.rotate-90 {
  filter: hue-rotate(90deg);
  /* Rotate 90 degrees */
}

.rotate-180 {
  filter: hue-rotate(180deg);
  /* Rotate 180 degrees (complementary color) */
}

.rotate-270 {
  filter: hue-rotate(270deg);
  /* Rotate 270 degrees */
}

/* Full rotation */
.full-rotation {
  filter: hue-rotate(360deg);
  /* Same as 0deg */
}

/* Negative values */
.rotate-negative {
  filter: hue-rotate(-90deg);
  /* Rotate backwards */
}

/* Other units */
.rotate-rad {
  filter: hue-rotate(3.14rad);
  /* Radians */
}

.rotate-turn {
  filter: hue-rotate(0.5turn);
  /* Turn (0.5 = 180deg) */
}

/* Color theme variations */
.theme-variant {
  filter: hue-rotate(30deg);
  /* Shift entire element's colors */
}

/* Animation */
@keyframes rainbow {
  from { filter: hue-rotate(0deg); }
  to { filter: hue-rotate(360deg); }
}

.rainbow-animation {
  animation: rainbow 3s linear infinite;
}`}
        />

        <ExampleBox title="hue-rotate() Demonstrations">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[0, 90, 180, 270].map(value => (
              <div key={value} className="text-center">
                <div 
                  className="bg-gradient-to-br from-blue-500 to-purple-500 text-white p-6 mb-2 rounded-lg font-bold"
                  style={{ filter: `hue-rotate(${value}deg)` }}
                >
                  {value}°
                </div>
                <p className="text-sm text-zinc-600 dark:text-zinc-400">hue-rotate({value}deg)</p>
              </div>
            ))}
          </div>

          <div className="mt-6">
            <p className="text-sm font-semibold mb-3 text-zinc-700 dark:text-zinc-300">Continuous rotation:</p>
            <div 
              className="bg-gradient-to-r from-red-500 via-yellow-500 via-green-500 via-blue-500 to-purple-500 text-white p-8 rounded-lg font-bold text-center text-2xl"
              style={{ animation: 'rainbow-spin 5s linear infinite' }}
            >
              <style>{`
                @keyframes rainbow-spin {
                  from { filter: hue-rotate(0deg); }
                  to { filter: hue-rotate(360deg); }
                }
              `}</style>
              Rainbow Animation
            </div>
          </div>
        </ExampleBox>
      </section>

      {/* Invert */}
      <section>
        <h2 className="text-2xl font-semibold text-zinc-900 dark:text-zinc-100 mb-4">7. invert()</h2>
        <p className="text-zinc-700 dark:text-zinc-300 mb-4">
          Inverts colors (negative effect). Values: 0 (original), 1 or 100% (fully inverted).
        </p>

        <CodeBlock
          title="invert() Filter Examples"
          code={`/* Invert values */
.original {
  filter: invert(0);
  /* Original colors (default) */
}

.partial-invert {
  filter: invert(0.5);
  /* 50% inverted */
}

.inverted {
  filter: invert(1);
  /* Fully inverted (negative) */
}

/* Percentage syntax */
.negative {
  filter: invert(100%);
  /* Same as invert(1) */
}

/* Dark mode toggle (quick hack) */
body.dark-mode {
  filter: invert(1) hue-rotate(180deg);
  /* Invert everything for dark mode */
}

/* Invert icons */
.icon-dark-bg {
  filter: invert(1);
  /* White icons on dark backgrounds */
}

/* Hover effect */
.logo:hover {
  filter: invert(1);
  transition: filter 0.3s;
}

/* Common use cases */
/* - Create negative images */
/* - Quickly invert UI colors */
/* - Toggle dark/light themes */
/* - Invert logos/icons for contrast */`}
        />

        <ExampleBox title="invert() Demonstrations">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[0, 0.33, 0.66, 1].map(value => (
              <div key={value} className="text-center">
                <div 
                  className="bg-gradient-to-br from-blue-500 via-green-500 to-yellow-500 text-white p-6 mb-2 rounded-lg font-bold"
                  style={{ filter: `invert(${value})` }}
                >
                  Invert
                </div>
                <p className="text-sm text-zinc-600 dark:text-zinc-400">invert({value})</p>
              </div>
            ))}
          </div>

          <div className="mt-6 grid md:grid-cols-2 gap-6">
            <div className="bg-white dark:bg-zinc-800 p-6 rounded-lg border border-zinc-200 dark:border-zinc-700">
              <p className="text-sm font-semibold mb-3 text-zinc-700 dark:text-zinc-300">Original</p>
              <div className="bg-blue-600 text-white p-4 rounded-lg text-center font-bold">
                Blue Text
              </div>
            </div>
            <div className="bg-white dark:bg-zinc-800 p-6 rounded-lg border border-zinc-200 dark:border-zinc-700">
              <p className="text-sm font-semibold mb-3 text-zinc-700 dark:text-zinc-300">Inverted</p>
              <div className="bg-blue-600 text-white p-4 rounded-lg text-center font-bold" style={{ filter: 'invert(1)' }}>
                Inverted Colors
              </div>
            </div>
          </div>
        </ExampleBox>
      </section>

      {/* Opacity */}
      <section>
        <h2 className="text-2xl font-semibold text-zinc-900 dark:text-zinc-100 mb-4">8. opacity()</h2>
        <p className="text-zinc-700 dark:text-zinc-300 mb-4">
          Adjusts transparency. Values: 0 (fully transparent), 1 (fully opaque). Similar to opacity property.
        </p>

        <CodeBlock
          title="opacity() Filter Examples"
          code={`/* Opacity values */
.transparent {
  filter: opacity(0);
  /* Fully transparent */
}

.semi-transparent {
  filter: opacity(0.5);
  /* 50% transparent */
}

.opaque {
  filter: opacity(1);
  /* Fully opaque (default) */
}

/* Percentage syntax */
.faded {
  filter: opacity(75%);
  /* 75% opaque */
}

/* vs opacity property */
.filter-opacity {
  filter: opacity(0.5);
  /* Can be combined with other filters */
}

.property-opacity {
  opacity: 0.5;
  /* Standard opacity property */
}

/* Combining filters */
.faded-blur {
  filter: opacity(0.7) blur(2px);
  /* Semi-transparent with blur */
}

/* Hover fade */
.overlay:hover {
  filter: opacity(0.8);
  transition: filter 0.3s;
}

/* Note: Use opacity property instead for just transparency */
/* Use filter: opacity() when combining with other filters */`}
        />

        <ExampleBox title="opacity() Demonstrations">
          <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
            {[0.2, 0.4, 0.6, 0.8, 1].map(value => (
              <div key={value} className="text-center">
                <div 
                  className="bg-gradient-to-br from-purple-500 to-pink-500 text-white p-6 mb-2 rounded-lg font-bold"
                  style={{ filter: `opacity(${value})` }}
                >
                  {value}
                </div>
                <p className="text-sm text-zinc-600 dark:text-zinc-400">opacity({value})</p>
              </div>
            ))}
          </div>
        </ExampleBox>
      </section>

      {/* Sepia */}
      <section>
        <h2 className="text-2xl font-semibold text-zinc-900 dark:text-zinc-100 mb-4">9. sepia()</h2>
        <p className="text-zinc-700 dark:text-zinc-300 mb-4">
          Applies sepia tone (warm, brownish vintage effect). Values: 0 (no effect), 1 (full sepia).
        </p>

        <CodeBlock
          title="sepia() Filter Examples"
          code={`/* Sepia values */
.original {
  filter: sepia(0);
  /* No sepia (default) */
}

.partial-sepia {
  filter: sepia(0.5);
  /* 50% sepia */
}

.sepia {
  filter: sepia(1);
  /* Full sepia tone */
}

/* Percentage syntax */
.vintage {
  filter: sepia(100%);
  /* Same as sepia(1) */
}

/* Vintage photo effect */
.vintage-photo {
  filter: sepia(0.8) contrast(1.2) brightness(0.9);
  /* Combine filters for old photo look */
}

/* Hover effect */
.gallery-item {
  filter: sepia(1);
  transition: filter 0.3s;
}

.gallery-item:hover {
  filter: sepia(0);
  /* Remove sepia on hover */
}

/* Old newspaper effect */
.newspaper {
  filter: sepia(1) contrast(1.3);
}`}
        />

        <ExampleBox title="sepia() Demonstrations">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[0, 0.33, 0.66, 1].map(value => (
              <div key={value} className="text-center">
                <div 
                  className="bg-gradient-to-br from-blue-500 via-purple-500 to-pink-500 text-white p-6 mb-2 rounded-lg font-bold"
                  style={{ filter: `sepia(${value})` }}
                >
                  Sepia
                </div>
                <p className="text-sm text-zinc-600 dark:text-zinc-400">sepia({value})</p>
              </div>
            ))}
          </div>

          <div className="mt-6">
            <p className="text-sm font-semibold mb-3 text-zinc-700 dark:text-zinc-300">Vintage photo effect (combined filters):</p>
            <div 
              className="bg-gradient-to-br from-sky-400 via-green-400 to-yellow-400 text-white p-8 rounded-lg font-bold text-center text-xl"
              style={{ filter: 'sepia(0.8) contrast(1.2) brightness(0.9)' }}
            >
              Old Photo Effect
            </div>
          </div>
        </ExampleBox>
      </section>

      {/* Drop Shadow */}
      <section>
        <h2 className="text-2xl font-semibold text-zinc-900 dark:text-zinc-100 mb-4">10. drop-shadow()</h2>
        <p className="text-zinc-700 dark:text-zinc-300 mb-4">
          Applies shadow to element's shape (unlike box-shadow, follows transparency). Syntax: offset-x offset-y blur-radius color.
        </p>

        <CodeBlock
          title="drop-shadow() Filter Examples"
          code={`/* Basic shadow */
.shadow {
  filter: drop-shadow(0 4px 6px rgba(0, 0, 0, 0.1));
  /* x-offset y-offset blur color */
}

/* Multiple values */
.custom-shadow {
  filter: drop-shadow(2px 4px 6px rgba(0, 0, 0, 0.3));
  /* offset-x: 2px, offset-y: 4px, blur: 6px */
}

/* Colored shadows */
.blue-shadow {
  filter: drop-shadow(0 4px 8px rgba(59, 130, 246, 0.5));
}

.pink-shadow {
  filter: drop-shadow(0 4px 8px rgba(236, 72, 153, 0.5));
}

/* vs box-shadow */
.box-shadow-demo {
  box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
  /* Applies to box */
}

.drop-shadow-demo {
  filter: drop-shadow(0 4px 6px rgba(0, 0, 0, 0.1));
  /* Follows element shape, including transparent areas */
}

/* Multiple shadows */
.multi-shadow {
  filter: 
    drop-shadow(0 1px 2px rgba(0, 0, 0, 0.1))
    drop-shadow(0 4px 6px rgba(0, 0, 0, 0.1));
}

/* Glow effect */
.glow {
  filter: drop-shadow(0 0 10px rgba(59, 130, 246, 0.8));
}

/* Elevated card */
.card {
  filter: drop-shadow(0 10px 25px rgba(0, 0, 0, 0.15));
}

/* Hover lift */
.button:hover {
  filter: drop-shadow(0 6px 12px rgba(0, 0, 0, 0.2));
  transition: filter 0.3s;
}`}
        />

        <ExampleBox title="drop-shadow() Demonstrations">
          <div className="space-y-8">
            <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
              <div className="text-center">
                <div 
                  className="bg-white dark:bg-zinc-800 text-zinc-900 dark:text-zinc-100 p-6 rounded-lg font-bold inline-block"
                  style={{ filter: 'drop-shadow(0 2px 4px rgba(0, 0, 0, 0.1))' }}
                >
                  Small
                </div>
                <p className="text-sm text-zinc-600 dark:text-zinc-400 mt-2">Subtle shadow</p>
              </div>
              <div className="text-center">
                <div 
                  className="bg-white dark:bg-zinc-800 text-zinc-900 dark:text-zinc-100 p-6 rounded-lg font-bold inline-block"
                  style={{ filter: 'drop-shadow(0 4px 8px rgba(0, 0, 0, 0.15))' }}
                >
                  Medium
                </div>
                <p className="text-sm text-zinc-600 dark:text-zinc-400 mt-2">Medium shadow</p>
              </div>
              <div className="text-center">
                <div 
                  className="bg-white dark:bg-zinc-800 text-zinc-900 dark:text-zinc-100 p-6 rounded-lg font-bold inline-block"
                  style={{ filter: 'drop-shadow(0 10px 25px rgba(0, 0, 0, 0.25))' }}
                >
                  Large
                </div>
                <p className="text-sm text-zinc-600 dark:text-zinc-400 mt-2">Large shadow</p>
              </div>
            </div>

            <div>
              <p className="text-sm font-semibold mb-4 text-zinc-700 dark:text-zinc-300">Colored shadows:</p>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {[
                  { color: 'rgba(59, 130, 246, 0.6)', label: 'Blue', bg: 'from-blue-500' },
                  { color: 'rgba(236, 72, 153, 0.6)', label: 'Pink', bg: 'from-pink-500' },
                  { color: 'rgba(16, 185, 129, 0.6)', label: 'Green', bg: 'from-green-500' },
                  { color: 'rgba(168, 85, 247, 0.6)', label: 'Purple', bg: 'from-purple-500' }
                ].map(({ color, label, bg }) => (
                  <div key={label} className="text-center">
                    <div 
                      className={`bg-gradient-to-br ${bg} to-white text-zinc-900 p-6 rounded-lg font-bold inline-block`}
                      style={{ filter: `drop-shadow(0 8px 16px ${color})` }}
                    >
                      {label}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <p className="text-sm font-semibold mb-4 text-zinc-700 dark:text-zinc-300">Glow effect:</p>
              <div className="grid grid-cols-3 gap-4">
                <div 
                  className="bg-blue-500 text-white p-6 rounded-lg font-bold text-center"
                  style={{ filter: 'drop-shadow(0 0 20px rgba(59, 130, 246, 0.8))' }}
                >
                  Blue Glow
                </div>
                <div 
                  className="bg-green-500 text-white p-6 rounded-lg font-bold text-center"
                  style={{ filter: 'drop-shadow(0 0 20px rgba(16, 185, 129, 0.8))' }}
                >
                  Green Glow
                </div>
                <div 
                  className="bg-purple-500 text-white p-6 rounded-lg font-bold text-center"
                  style={{ filter: 'drop-shadow(0 0 20px rgba(168, 85, 247, 0.8))' }}
                >
                  Purple Glow
                </div>
              </div>
            </div>
          </div>
        </ExampleBox>
      </section>

      {/* Combining Filters */}
      <section>
        <h2 className="text-2xl font-semibold text-zinc-900 dark:text-zinc-100 mb-4">Combining Multiple Filters</h2>
        <p className="text-zinc-700 dark:text-zinc-300 mb-4">
          Multiple filter functions can be combined in a single filter property for complex effects.
        </p>

        <CodeBlock
          title="Combining Filters"
          code={`/* Multiple filters (space-separated) */
.enhanced-photo {
  filter: 
    brightness(1.1)
    contrast(1.2)
    saturate(1.3);
  /* Apply all three filters */
}

/* Order matters! */
.effect-1 {
  filter: blur(5px) brightness(1.5);
  /* Blur first, then brighten */
}

.effect-2 {
  filter: brightness(1.5) blur(5px);
  /* Brighten first, then blur (different result) */
}

/* Complex combinations */
.vintage-photo {
  filter:
    sepia(0.6)
    contrast(1.2)
    brightness(0.9)
    saturate(0.8);
}

.neon-glow {
  filter:
    brightness(1.5)
    saturate(2)
    drop-shadow(0 0 10px rgba(59, 130, 246, 1))
    drop-shadow(0 0 20px rgba(59, 130, 246, 0.5));
}

.frosted-glass {
  filter:
    blur(10px)
    brightness(1.1)
    opacity(0.9);
  background: rgba(255, 255, 255, 0.1);
}

/* Disabled state */
.disabled {
  filter:
    grayscale(1)
    opacity(0.5)
    blur(0.5px);
  cursor: not-allowed;
}

/* Hover effects */
.card {
  filter: saturate(0.8);
  transition: filter 0.3s;
}

.card:hover {
  filter: 
    saturate(1.2)
    brightness(1.05)
    drop-shadow(0 10px 20px rgba(0, 0, 0, 0.1));
}

/* Photo enhancements */
.instagram-filter {
  filter:
    contrast(1.1)
    brightness(1.05)
    saturate(1.2)
    hue-rotate(5deg);
}`}
        />

        <ExampleBox title="Combined Filter Effects">
          <div className="space-y-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <p className="text-sm font-semibold mb-3 text-zinc-700 dark:text-zinc-300">Vintage Photo Effect</p>
                <div 
                  className="bg-gradient-to-br from-sky-400 via-blue-400 to-purple-400 text-white p-8 rounded-lg font-bold text-center text-xl"
                  style={{ filter: 'sepia(0.6) contrast(1.2) brightness(0.9) saturate(0.8)' }}
                >
                  Vintage
                </div>
                <p className="text-xs text-zinc-600 dark:text-zinc-400 mt-2">sepia + contrast + brightness + saturate</p>
              </div>

              <div>
                <p className="text-sm font-semibold mb-3 text-zinc-700 dark:text-zinc-300">Enhanced Photo</p>
                <div 
                  className="bg-gradient-to-br from-green-400 via-emerald-400 to-teal-400 text-white p-8 rounded-lg font-bold text-center text-xl"
                  style={{ filter: 'brightness(1.1) contrast(1.2) saturate(1.3)' }}
                >
                  Enhanced
                </div>
                <p className="text-xs text-zinc-600 dark:text-zinc-400 mt-2">brightness + contrast + saturate</p>
              </div>

              <div>
                <p className="text-sm font-semibold mb-3 text-zinc-700 dark:text-zinc-300">Neon Glow</p>
                <div 
                  className="bg-gradient-to-br from-blue-500 to-purple-500 text-white p-8 rounded-lg font-bold text-center text-xl"
                  style={{ filter: 'brightness(1.5) saturate(2) drop-shadow(0 0 10px rgba(59, 130, 246, 1)) drop-shadow(0 0 20px rgba(59, 130, 246, 0.5))' }}
                >
                  Neon
                </div>
                <p className="text-xs text-zinc-600 dark:text-zinc-400 mt-2">brightness + saturate + double drop-shadow</p>
              </div>

              <div>
                <p className="text-sm font-semibold mb-3 text-zinc-700 dark:text-zinc-300">Disabled State</p>
                <div 
                  className="bg-gradient-to-br from-orange-400 to-red-400 text-white p-8 rounded-lg font-bold text-center text-xl"
                  style={{ filter: 'grayscale(1) opacity(0.5) blur(0.5px)' }}
                >
                  Disabled
                </div>
                <p className="text-xs text-zinc-600 dark:text-zinc-400 mt-2">grayscale + opacity + blur</p>
              </div>
            </div>
          </div>
        </ExampleBox>
      </section>

      {/* backdrop-filter */}
      <section>
        <h2 className="text-2xl font-semibold text-zinc-900 dark:text-zinc-100 mb-4">backdrop-filter</h2>
        <p className="text-zinc-700 dark:text-zinc-300 mb-4">
          Apply filters to the area behind an element (frosted glass effect). Uses same filter functions.
        </p>

        <CodeBlock
          title="backdrop-filter Examples"
          code={`/* Frosted glass effect */
.glass {
  backdrop-filter: blur(10px);
  background: rgba(255, 255, 255, 0.1);
  /* Blurs content behind element */
}

/* Complete glass card */
.glass-card {
  backdrop-filter: blur(10px) saturate(180%);
  background: rgba(255, 255, 255, 0.2);
  border: 1px solid rgba(255, 255, 255, 0.3);
  box-shadow: 0 8px 32px rgba(0, 0, 0, 0.1);
}

/* Dark glass */
.dark-glass {
  backdrop-filter: blur(10px) brightness(0.7);
  background: rgba(0, 0, 0, 0.2);
}

/* Modal backdrop */
.modal-backdrop {
  backdrop-filter: blur(5px) brightness(0.8);
  background: rgba(0, 0, 0, 0.3);
}

/* Navigation bar */
.navbar {
  backdrop-filter: blur(20px) saturate(180%);
  background: rgba(255, 255, 255, 0.8);
  border-bottom: 1px solid rgba(0, 0, 0, 0.1);
}

/* Grayscale backdrop */
.grayscale-backdrop {
  backdrop-filter: grayscale(1) blur(3px);
  background: rgba(255, 255, 255, 0.5);
}

/* Browser support */
/* Modern browsers (Safari, Chrome, Edge, Firefox 103+) */
/* Use with -webkit- prefix for older Safari */
.glass-fallback {
  -webkit-backdrop-filter: blur(10px);
  backdrop-filter: blur(10px);
}`}
        />

        <ExampleBox title="backdrop-filter Demonstrations">
          <div className="space-y-6">
            <div className="relative h-64 rounded-lg overflow-hidden">
              {/* Background */}
              <div className="absolute inset-0 bg-gradient-to-br from-pink-400 via-purple-400 to-blue-400 flex items-center justify-center">
                <div className="text-white text-6xl font-bold opacity-50">BACKGROUND</div>
              </div>

              {/* Glass elements */}
              <div className="absolute inset-0 flex items-center justify-center gap-4 p-4">
                <div 
                  className="p-6 rounded-lg text-white font-bold backdrop-blur-sm"
                  style={{ 
                    backdropFilter: 'blur(10px)',
                    background: 'rgba(255, 255, 255, 0.15)',
                    border: '1px solid rgba(255, 255, 255, 0.3)'
                  }}
                >
                  Frosted Glass
                </div>
                <div 
                  className="p-6 rounded-lg text-white font-bold"
                  style={{ 
                    backdropFilter: 'blur(10px) saturate(180%)',
                    background: 'rgba(255, 255, 255, 0.2)',
                    border: '1px solid rgba(255, 255, 255, 0.3)'
                  }}
                >
                  Glass Card
                </div>
              </div>
            </div>

            <div className="relative h-64 rounded-lg overflow-hidden">
              {/* Colorful background */}
              <div className="absolute inset-0">
                <div className="grid grid-cols-4 h-full">
                  <div className="bg-red-400"></div>
                  <div className="bg-yellow-400"></div>
                  <div className="bg-green-400"></div>
                  <div className="bg-blue-400"></div>
                </div>
              </div>

              {/* Different backdrop filters */}
              <div className="absolute inset-0 flex items-center justify-center gap-4 p-4">
                <div 
                  className="p-4 rounded-lg text-white font-bold text-sm text-center"
                  style={{ 
                    backdropFilter: 'blur(5px)',
                    background: 'rgba(0, 0, 0, 0.2)'
                  }}
                >
                  Blur
                </div>
                <div 
                  className="p-4 rounded-lg text-white font-bold text-sm text-center"
                  style={{ 
                    backdropFilter: 'grayscale(1)',
                    background: 'rgba(255, 255, 255, 0.2)'
                  }}
                >
                  Grayscale
                </div>
                <div 
                  className="p-4 rounded-lg text-white font-bold text-sm text-center"
                  style={{ 
                    backdropFilter: 'invert(1)',
                    background: 'rgba(255, 255, 255, 0.2)'
                  }}
                >
                  Invert
                </div>
              </div>
            </div>
          </div>
        </ExampleBox>
      </section>

      {/* Performance */}
      <section>
        <h2 className="text-2xl font-semibold text-zinc-900 dark:text-zinc-100 mb-4">Performance Considerations</h2>

        <div className="grid md:grid-cols-2 gap-6">
          <div className="bg-green-50 dark:bg-green-950/30 border border-green-200 dark:border-green-800 rounded-lg p-6">
            <h4 className="font-semibold text-green-900 dark:text-green-300 mb-3">✅ GPU Accelerated</h4>
            <ul className="space-y-2 text-sm text-zinc-700 dark:text-zinc-300">
              <li>• All CSS filters are GPU-accelerated</li>
              <li>• Smooth animations and transitions</li>
              <li>• blur() performs well on modern devices</li>
              <li>• drop-shadow() better than multiple box-shadows</li>
              <li>• backdrop-filter is hardware-accelerated</li>
            </ul>
          </div>

          <div className="bg-orange-50 dark:bg-orange-950/30 border border-orange-200 dark:border-orange-800 rounded-lg p-6">
            <h4 className="font-semibold text-orange-900 dark:text-orange-300 mb-3">⚠️ Use Carefully</h4>
            <ul className="space-y-2 text-sm text-zinc-700 dark:text-zinc-300">
              <li>• blur() can be expensive on large areas</li>
              <li>• backdrop-filter can impact performance</li>
              <li>• Avoid animating blur on mobile</li>
              <li>• Test on low-end devices</li>
              <li>• Combine filters sparingly</li>
            </ul>
          </div>
        </div>

        <CodeBlock
          title="Performance Tips"
          code={`/* ✅ Good - animate on small elements */
.icon:hover {
  filter: brightness(1.2);
  transition: filter 0.2s;
}

/* ⚠️ Careful - large blur areas */
.full-page-blur {
  filter: blur(10px);
  /* May cause performance issues */
}

/* ✅ Good - use will-change for animations */
.animated-filter {
  will-change: filter;
  transition: filter 0.3s;
}

.animated-filter:hover {
  filter: blur(5px) brightness(1.2);
}

/* Remove will-change when done */
.animated-filter:not(:hover) {
  will-change: auto;
}

/* ✅ Good - prefer simple filters */
.simple {
  filter: grayscale(1);
  /* Fast and efficient */
}

/* ⚠️ Careful - many combined filters */
.complex {
  filter: 
    blur(5px)
    brightness(1.2)
    contrast(1.3)
    saturate(1.5)
    hue-rotate(30deg)
    drop-shadow(0 5px 10px black);
  /* May impact performance */
}`}
        />
      </section>

      <InfoBox type="success" title="Filter Best Practices">
        <ul className="space-y-2">
          <li>✓ <strong>GPU-accelerated</strong> - All filters use hardware acceleration</li>
          <li>✓ <strong>Combine filters</strong> - Use multiple space-separated functions</li>
          <li>✓ <strong>Order matters</strong> - Filter order affects final result</li>
          <li>✓ <strong>Use backdrop-filter for glass effects</strong> - Blurs content behind element</li>
          <li>✓ <strong>Test performance</strong> - blur() can be expensive on large areas</li>
          <li>✓ <strong>Animate carefully</strong> - Use will-change for smoother animations</li>
          <li>✓ <strong>Provide fallbacks</strong> - Not all filters supported in all browsers</li>
          <li>✓ <strong>Use for hover effects</strong> - Great for interactive states</li>
          <li>✓ <strong>Accessibility</strong> - Don't rely solely on color filters</li>
          <li>✓ <strong>Mobile considerations</strong> - Heavy blur can drain battery</li>
        </ul>
      </InfoBox>
    </div>
  );
}
