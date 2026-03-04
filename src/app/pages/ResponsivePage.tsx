import { CodeBlock } from '../components/CodeBlock';
import { ExampleBox } from '../components/ExampleBox';
import { InfoBox } from '../components/InfoBox';
import { Smartphone, Tablet, Monitor, Tv } from 'lucide-react';

export function ResponsivePage() {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-4xl font-bold text-zinc-900 dark:text-zinc-100 mb-4">CSS Responsive Design</h1>
        <p className="text-lg text-zinc-600 dark:text-zinc-400">
          Create websites that adapt seamlessly to different screen sizes, devices, and orientations using media queries and responsive techniques.
        </p>
      </div>

      <InfoBox type="info" title="Responsive Design Overview">
        Responsive web design ensures websites work on all devices - from phones to desktops. Using media queries, flexible grids, and fluid images, layouts adapt to viewport size. Mobile-first approach starts with mobile styles and progressively enhances for larger screens. Essential for modern web development.
      </InfoBox>

      <div className="bg-gradient-to-r from-violet-50 to-purple-50 dark:from-violet-950/30 dark:to-purple-950/30 border border-violet-200 dark:border-violet-800 rounded-xl p-6">
        <h3 className="text-xl font-semibold text-violet-900 dark:text-violet-300 mb-3">Definition</h3>
        <p className="text-zinc-700 dark:text-zinc-300 leading-relaxed">
          <strong className="text-violet-700 dark:text-violet-400">Responsive Web Design (RWD)</strong> uses CSS <strong>media queries</strong> to apply different styles based on device characteristics like screen width, height, orientation, and resolution.
          The <strong>mobile-first</strong> approach writes base styles for mobile, then uses <code>min-width</code> media queries to enhance for larger screens.
          Common breakpoints: mobile (0-640px), tablet (641-1024px), desktop (1025+px).
          Key techniques include flexible grids (%, Flexbox, Grid), fluid images (<code>max-width: 100%</code>), and viewport meta tag.
        </p>
      </div>

      <section>
        <h2 className="text-2xl font-semibold text-zinc-900 dark:text-zinc-100 mb-4">Media Queries</h2>
        <p className="text-zinc-700 dark:text-zinc-300 mb-4">
          Media queries apply CSS rules conditionally based on device characteristics. Most commonly used for responsive breakpoints.
        </p>

        <CodeBlock
          title="Media Query Syntax"
          code={`/* Basic syntax */
@media media-type and (condition) {
  /* CSS rules */
}

/* Width-based (most common) */
@media (min-width: 768px) {
  /* Styles for screens 768px and wider */
  .container {
    max-width: 1200px;
  }
}

@media (max-width: 767px) {
  /* Styles for screens 767px and narrower */
  .container {
    padding: 16px;
  }
}

/* Multiple conditions */
@media (min-width: 768px) and (max-width: 1023px) {
  /* Styles for tablets only (768-1023px) */
  .sidebar {
    width: 25%;
  }
}

/* Media types */
@media screen {
  /* For screens (default) */
}

@media print {
  /* For printing */
  body {
    font-size: 12pt;
    color: black;
  }
}

/* Orientation */
@media (orientation: portrait) {
  /* Vertical orientation */
}

@media (orientation: landscape) {
  /* Horizontal orientation */
}

/* Resolution (retina displays) */
@media (min-resolution: 2dppx) {
  /* High-DPI screens */
  .logo {
    background-image: url('logo@2x.png');
  }
}

/* Logical operators */
@media (min-width: 768px) and (max-width: 1024px) {
  /* AND - both must be true */
}

@media (min-width: 768px), (orientation: landscape) {
  /* OR - either can be true */
}

@media not print {
  /* NOT - exclude print */
}`}
        />

        <ExampleBox title="Media Query in Action">
          <div className="space-y-4">
            <div className="bg-gradient-to-r from-blue-500 to-purple-500 text-white p-6 rounded-lg text-center font-bold">
              <p className="block sm:hidden">📱 Mobile (0-640px)</p>
              <p className="hidden sm:block md:hidden">📱 Small Tablet (641-768px)</p>
              <p className="hidden md:block lg:hidden">💻 Tablet (769-1024px)</p>
              <p className="hidden lg:block xl:hidden">🖥️ Desktop (1025-1280px)</p>
              <p className="hidden xl:block">🖥️ Large Desktop (1281px+)</p>
            </div>
            <p className="text-sm text-zinc-600 dark:text-zinc-400 text-center">
              Resize your browser window to see the breakpoint change!
            </p>
          </div>
        </ExampleBox>
      </section>

      <section>
        <h2 className="text-2xl font-semibold text-zinc-900 dark:text-zinc-100 mb-4">Common Breakpoints</h2>
        <p className="text-zinc-700 dark:text-zinc-300 mb-4">
          Standard breakpoints based on typical device sizes. Choose breakpoints based on your content, not specific devices.
        </p>

        <CodeBlock
          title="Standard Breakpoint System"
          code={`/* Mobile-first breakpoints (recommended) */

/* Extra small devices (phones, less than 640px) */
/* Base styles - no media query needed */
.container {
  padding: 16px;
  width: 100%;
}

/* Small devices (large phones, 640px and up) */
@media (min-width: 640px) {
  .container {
    max-width: 640px;
  }
}

/* Medium devices (tablets, 768px and up) */
@media (min-width: 768px) {
  .container {
    max-width: 768px;
  }
}

/* Large devices (desktops, 1024px and up) */
@media (min-width: 1024px) {
  .container {
    max-width: 1024px;
  }
}

/* Extra large devices (large desktops, 1280px and up) */
@media (min-width: 1280px) {
  .container {
    max-width: 1280px;
  }
}

/* 2xl devices (1536px and up) */
@media (min-width: 1536px) {
  .container {
    max-width: 1536px;
  }
}

/* Tailwind CSS breakpoints (for reference) */
/* sm: 640px, md: 768px, lg: 1024px, xl: 1280px, 2xl: 1536px */`}
        />

        <ExampleBox title="Breakpoint Reference">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="bg-blue-50 dark:bg-blue-950/30 border border-blue-200 dark:border-blue-800 rounded-lg p-4">
              <Smartphone className="w-8 h-8 text-blue-600 dark:text-blue-400 mb-3" />
              <h4 className="font-semibold text-blue-900 dark:text-blue-300 mb-2">Mobile</h4>
              <p className="text-sm text-zinc-600 dark:text-zinc-400">0 - 640px</p>
              <p className="text-xs text-zinc-500 dark:text-zinc-500 mt-1">Phones</p>
            </div>

            <div className="bg-green-50 dark:bg-green-950/30 border border-green-200 dark:border-green-800 rounded-lg p-4">
              <Smartphone className="w-8 h-8 text-green-600 dark:text-green-400 mb-3 rotate-90" />
              <h4 className="font-semibold text-green-900 dark:text-green-300 mb-2">Small</h4>
              <p className="text-sm text-zinc-600 dark:text-zinc-400">640px+</p>
              <p className="text-xs text-zinc-500 dark:text-zinc-500 mt-1">Large Phones</p>
            </div>

            <div className="bg-purple-50 dark:bg-purple-950/30 border border-purple-200 dark:border-purple-800 rounded-lg p-4">
              <Tablet className="w-8 h-8 text-purple-600 dark:text-purple-400 mb-3" />
              <h4 className="font-semibold text-purple-900 dark:text-purple-300 mb-2">Medium</h4>
              <p className="text-sm text-zinc-600 dark:text-zinc-400">768px+</p>
              <p className="text-xs text-zinc-500 dark:text-zinc-500 mt-1">Tablets</p>
            </div>

            <div className="bg-orange-50 dark:bg-orange-950/30 border border-orange-200 dark:border-orange-800 rounded-lg p-4">
              <Monitor className="w-8 h-8 text-orange-600 dark:text-orange-400 mb-3" />
              <h4 className="font-semibold text-orange-900 dark:text-orange-300 mb-2">Large</h4>
              <p className="text-sm text-zinc-600 dark:text-zinc-400">1024px+</p>
              <p className="text-xs text-zinc-500 dark:text-zinc-500 mt-1">Desktops</p>
            </div>
          </div>
        </ExampleBox>
      </section>

      <section>
        <h2 className="text-2xl font-semibold text-zinc-900 dark:text-zinc-100 mb-4">Mobile-First vs Desktop-First</h2>
        <p className="text-zinc-700 dark:text-zinc-300 mb-4">
          Two approaches to responsive design. Mobile-first is recommended for modern development.
        </p>

        <CodeBlock
          title="Mobile-First vs Desktop-First"
          code={`/* ✅ MOBILE-FIRST (Recommended) */
/* Start with mobile styles, enhance for larger screens */

.card {
  /* Mobile styles (base) */
  width: 100%;
  padding: 16px;
  font-size: 14px;
}

@media (min-width: 768px) {
  /* Tablet and up */
  .card {
    width: 50%;
    padding: 24px;
    font-size: 16px;
  }
}

@media (min-width: 1024px) {
  /* Desktop and up */
  .card {
    width: 33.333%;
    padding: 32px;
    font-size: 18px;
  }
}

/* ❌ DESKTOP-FIRST (Legacy approach) */
/* Start with desktop, override for smaller screens */

.card {
  /* Desktop styles (base) */
  width: 33.333%;
  padding: 32px;
  font-size: 18px;
}

@media (max-width: 1023px) {
  /* Tablet and down */
  .card {
    width: 50%;
    padding: 24px;
    font-size: 16px;
  }
}

@media (max-width: 767px) {
  /* Mobile and down */
  .card {
    width: 100%;
    padding: 16px;
    font-size: 14px;
  }
}

/* Why Mobile-First? */
/* 1. Progressive enhancement (better for performance) */
/* 2. Mobile usage is dominant */
/* 3. Easier to add features than remove them */
/* 4. Better for accessibility */`}
        />

        <div className="grid md:grid-cols-2 gap-6">
          <div className="bg-green-50 dark:bg-green-950/30 border border-green-200 dark:border-green-800 rounded-lg p-6">
            <h4 className="font-semibold text-green-900 dark:text-green-300 mb-3">✅ Mobile-First Benefits</h4>
            <ul className="space-y-2 text-sm text-zinc-700 dark:text-zinc-300">
              <li>• Progressive enhancement</li>
              <li>• Better performance on mobile</li>
              <li>• Simpler CSS (adding vs removing)</li>
              <li>• Matches user behavior (mobile-first usage)</li>
              <li>• Forces content prioritization</li>
            </ul>
          </div>

          <div className="bg-blue-50 dark:bg-blue-950/30 border border-blue-200 dark:border-blue-800 rounded-lg p-6">
            <h4 className="font-semibold text-blue-900 dark:text-blue-300 mb-3">📱 Mobile-First Mindset</h4>
            <ul className="space-y-2 text-sm text-zinc-700 dark:text-zinc-300">
              <li>• Design for smallest screen first</li>
              <li>• Focus on core content/features</li>
              <li>• Use <code className="bg-blue-100 dark:bg-blue-900 px-2 py-1 rounded">min-width</code> queries</li>
              <li>• Enhance progressively</li>
              <li>• Test on real devices</li>
            </ul>
          </div>
        </div>
      </section>

      <section>
        <h2 className="text-2xl font-semibold text-zinc-900 dark:text-zinc-100 mb-4">Responsive Grid Layouts</h2>
        <p className="text-zinc-700 dark:text-zinc-300 mb-4">
          Create flexible grid layouts that adapt to different screen sizes.
        </p>

        <CodeBlock
          title="Responsive Grid Pattern"
          code={`/* CSS Grid responsive layout */
.grid-container {
  display: grid;
  gap: 20px;
  
  /* Mobile: 1 column */
  grid-template-columns: 1fr;
}

@media (min-width: 640px) {
  .grid-container {
    /* Tablet: 2 columns */
    grid-template-columns: repeat(2, 1fr);
  }
}

@media (min-width: 1024px) {
  .grid-container {
    /* Desktop: 3 columns */
    grid-template-columns: repeat(3, 1fr);
  }
}

@media (min-width: 1280px) {
  .grid-container {
    /* Large desktop: 4 columns */
    grid-template-columns: repeat(4, 1fr);
  }
}

/* Auto-responsive grid (no media queries!) */
.auto-grid {
  display: grid;
  gap: 20px;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  /* Automatically adjusts columns based on available space */
}

/* Flexbox responsive layout */
.flex-container {
  display: flex;
  flex-wrap: wrap;
  gap: 20px;
}

.flex-item {
  /* Mobile: full width */
  flex: 1 1 100%;
}

@media (min-width: 768px) {
  .flex-item {
    /* Tablet: 50% */
    flex: 1 1 calc(50% - 20px);
  }
}

@media (min-width: 1024px) {
  .flex-item {
    /* Desktop: 33.33% */
    flex: 1 1 calc(33.333% - 20px);
  }
}`}
        />

        <ExampleBox title="Responsive Grid Demo">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
            {[1, 2, 3, 4, 5, 6, 7, 8].map(num => (
              <div 
                key={num}
                className="bg-gradient-to-br from-blue-500 to-purple-500 text-white p-6 rounded-lg text-center font-bold"
              >
                Item {num}
              </div>
            ))}
          </div>
          <p className="text-sm text-zinc-600 dark:text-zinc-400 mt-4 text-center">
            Resize window: 1 column (mobile) → 2 columns (tablet) → 3 columns (desktop) → 4 columns (large)
          </p>
        </ExampleBox>
      </section>

      <section>
        <h2 className="text-2xl font-semibold text-zinc-900 dark:text-zinc-100 mb-4">Responsive Typography</h2>
        <p className="text-zinc-700 dark:text-zinc-300 mb-4">
          Scale font sizes appropriately for different screen sizes using responsive units or media queries.
        </p>

        <CodeBlock
          title="Responsive Font Sizing"
          code={`/* Method 1: Media queries */
h1 {
  font-size: 28px; /* Mobile */
}

@media (min-width: 768px) {
  h1 {
    font-size: 36px; /* Tablet */
  }
}

@media (min-width: 1024px) {
  h1 {
    font-size: 48px; /* Desktop */
  }
}

/* Method 2: clamp() for fluid typography */
h1 {
  font-size: clamp(28px, 5vw, 48px);
  /* Min: 28px, Preferred: 5% of viewport, Max: 48px */
}

/* Method 3: Responsive base font size */
html {
  font-size: 14px; /* Mobile */
}

@media (min-width: 768px) {
  html {
    font-size: 16px; /* Tablet & Desktop */
  }
}

/* Then use rem units */
h1 { font-size: 2rem; }    /* 28px mobile, 32px desktop */
p { font-size: 1rem; }      /* 14px mobile, 16px desktop */

/* Method 4: Viewport units */
h1 {
  font-size: calc(24px + 1.5vw);
  /* Scales with viewport width */
}

/* Responsive line-height */
body {
  line-height: 1.4; /* Mobile (tighter) */
}

@media (min-width: 768px) {
  body {
    line-height: 1.6; /* Desktop (more spacious) */
  }
}`}
        />

        <ExampleBox title="Responsive Typography Example">
          <div className="bg-zinc-100 dark:bg-zinc-800 p-6 rounded-lg space-y-4">
            <h1 className="text-2xl md:text-4xl lg:text-5xl font-bold dark:text-zinc-100">
              Responsive Heading
            </h1>
            <p className="text-sm md:text-base lg:text-lg text-zinc-700 dark:text-zinc-300">
              This paragraph text scales from 14px on mobile to 16px on tablet to 18px on desktop. 
              Resize your browser to see the text size change smoothly across breakpoints.
            </p>
          </div>
        </ExampleBox>
      </section>

      <section>
        <h2 className="text-2xl font-semibold text-zinc-900 dark:text-zinc-100 mb-4">Responsive Images</h2>
        <p className="text-zinc-700 dark:text-zinc-300 mb-4">
          Make images scale properly and serve appropriate sizes for different devices.
        </p>

        <CodeBlock
          title="Responsive Image Techniques"
          code={`/* Basic responsive image */
img {
  max-width: 100%;
  height: auto;
  /* Scales down but never larger than original */
}

/* Responsive background images */
.hero {
  background-image: url('hero-mobile.jpg');
  background-size: cover;
  background-position: center;
}

@media (min-width: 768px) {
  .hero {
    background-image: url('hero-tablet.jpg');
  }
}

@media (min-width: 1024px) {
  .hero {
    background-image: url('hero-desktop.jpg');
  }
}

/* HTML picture element (best practice) */
<picture>
  <source media="(min-width: 1024px)" srcset="image-large.jpg">
  <source media="(min-width: 768px)" srcset="image-medium.jpg">
  <img src="image-small.jpg" alt="Description">
</picture>

/* Responsive aspect ratios */
.image-container {
  position: relative;
  width: 100%;
  padding-bottom: 56.25%; /* 16:9 aspect ratio */
}

.image-container img {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
}

/* Modern aspect-ratio property */
.image-wrapper {
  aspect-ratio: 16 / 9;
  width: 100%;
}

.image-wrapper img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}`}
        />

        <ExampleBox title="Responsive Image Example">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <p className="text-sm font-semibold mb-3 text-zinc-700 dark:text-zinc-300">Fluid Image (max-width: 100%)</p>
              <div className="bg-gradient-to-br from-pink-400 to-purple-500 rounded-lg" style={{ aspectRatio: '16/9' }}>
                <div className="w-full h-full flex items-center justify-center text-white font-bold">
                  Responsive Image
                </div>
              </div>
            </div>
            <div>
              <p className="text-sm font-semibold mb-3 text-zinc-700 dark:text-zinc-300">Fixed Aspect Ratio (16:9)</p>
              <div className="bg-gradient-to-br from-blue-400 to-cyan-500 rounded-lg" style={{ aspectRatio: '16/9' }}>
                <div className="w-full h-full flex items-center justify-center text-white font-bold">
                  16:9 Aspect
                </div>
              </div>
            </div>
          </div>
        </ExampleBox>
      </section>

      <section>
        <h2 className="text-2xl font-semibold text-zinc-900 dark:text-zinc-100 mb-4">Responsive Navigation Patterns</h2>
        <p className="text-zinc-700 dark:text-zinc-300 mb-4">
          Navigation menus should adapt from mobile hamburger menus to desktop horizontal layouts.
        </p>

        <CodeBlock
          title="Responsive Navigation"
          code={`/* Mobile: Hamburger menu (hidden by default) */
.nav-menu {
  display: none;
  position: fixed;
  top: 60px;
  left: 0;
  right: 0;
  background: white;
  flex-direction: column;
  padding: 20px;
}

.nav-menu.active {
  display: flex;
}

.hamburger {
  display: block;
  cursor: pointer;
}

/* Desktop: Horizontal menu */
@media (min-width: 768px) {
  .nav-menu {
    display: flex;
    position: static;
    flex-direction: row;
    gap: 24px;
  }
  
  .hamburger {
    display: none;
  }
}

/* Alternative: Always visible, changes layout */
nav ul {
  display: flex;
  flex-direction: column; /* Mobile: vertical */
  gap: 12px;
}

@media (min-width: 768px) {
  nav ul {
    flex-direction: row; /* Desktop: horizontal */
    gap: 24px;
  }
}`}
        />

        <ExampleBox title="Responsive Navigation Demo">
          <nav className="bg-blue-600 text-white p-4 rounded-lg">
            <div className="flex justify-between items-center">
              <div className="font-bold text-lg">Logo</div>
              <ul className="hidden md:flex gap-6">
                <li><a href="#" className="hover:text-blue-200 transition-colors">Home</a></li>
                <li><a href="#" className="hover:text-blue-200 transition-colors">About</a></li>
                <li><a href="#" className="hover:text-blue-200 transition-colors">Services</a></li>
                <li><a href="#" className="hover:text-blue-200 transition-colors">Contact</a></li>
              </ul>
              <div className="md:hidden">
                <Menu className="w-6 h-6" />
              </div>
            </div>
          </nav>
          <p className="text-sm text-zinc-600 dark:text-zinc-400 mt-3">
            On mobile: Hamburger menu. On desktop: Horizontal navigation.
          </p>
        </ExampleBox>
      </section>

      <section>
        <h2 className="text-2xl font-semibold text-zinc-900 dark:text-zinc-100 mb-4">Viewport Meta Tag</h2>
        <p className="text-zinc-700 dark:text-zinc-300 mb-4">
          Essential HTML tag for responsive design - tells mobile browsers how to handle viewport.
        </p>

        <CodeBlock
          title="Viewport Meta Tag (Required!)"
          code={`<!-- REQUIRED for responsive design -->
<meta name="viewport" content="width=device-width, initial-scale=1.0">

/* What it does: */
/* width=device-width - Match screen width */
/* initial-scale=1.0 - No initial zoom */

<!-- Additional options -->
<meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=5.0, user-scalable=yes">

/* maximum-scale - Allow zoom up to 5x */
/* user-scalable=yes - Allow pinch zoom (accessibility!) */

<!-- ❌ Don't disable zoom (bad for accessibility) -->
<meta name="viewport" content="width=device-width, initial-scale=1.0, user-scalable=no">

/* Without viewport tag: */
/* - Mobile browsers assume desktop width (980px) */
/* - Page appears zoomed out */
/* - User must pinch to zoom */

/* With viewport tag: */
/* - Mobile uses device width */
/* - Content is readable by default */
/* - Responsive design works properly */`}
        />

        <InfoBox type="warning" title="Viewport Tag is Required">
          Always include <code className="bg-orange-100 dark:bg-orange-900 px-2 py-1 rounded text-xs">&lt;meta name="viewport"&gt;</code> in your HTML <code className="bg-orange-100 dark:bg-orange-900 px-2 py-1 rounded text-xs">&lt;head&gt;</code> for responsive design to work on mobile devices.
          Without it, mobile browsers assume desktop width and your responsive styles won't activate.
        </InfoBox>
      </section>

      <section>
        <h2 className="text-2xl font-semibold text-zinc-900 dark:text-zinc-100 mb-4">Container Queries (Modern)</h2>
        <p className="text-zinc-700 dark:text-zinc-300 mb-4">
          New CSS feature that allows components to respond to their container size, not viewport size.
        </p>

        <CodeBlock
          title="Container Queries"
          code={`/* Define container */
.card-container {
  container-type: inline-size;
  container-name: card;
}

/* Query the container (not viewport!) */
@container card (min-width: 400px) {
  .card {
    display: grid;
    grid-template-columns: 1fr 2fr;
  }
}

@container card (min-width: 600px) {
  .card {
    grid-template-columns: 1fr 1fr;
  }
}

/* Benefits over media queries: */
/* - Component responds to its own size */
/* - Same component works in sidebar or main area */
/* - True component-based responsive design */
/* - Better for design systems */

/* Example: Card in narrow sidebar */
.sidebar .card {
  /* Card responds to sidebar width, not viewport */
}

/* Browser support: Modern browsers (2023+) */`}
        />

        <div className="bg-purple-50 dark:bg-purple-950/30 border border-purple-200 dark:border-purple-800 rounded-lg p-6">
          <h4 className="font-semibold text-purple-900 dark:text-purple-300 mb-3">🆕 Container Queries</h4>
          <p className="text-sm text-zinc-700 dark:text-zinc-300 mb-3">
            Container queries are a new CSS feature (2023) that allows elements to respond to their container's size instead of the viewport.
            This enables true component-based responsive design.
          </p>
          <p className="text-xs text-purple-700 dark:text-purple-400">
            ✓ Supported in Chrome 105+, Safari 16+, Firefox 110+
          </p>
        </div>
      </section>

      <InfoBox type="success" title="Responsive Design Best Practices">
        <ul className="space-y-2">
          <li>✓ <strong>Use mobile-first approach</strong> - Start with mobile, enhance for desktop</li>
          <li>✓ <strong>Include viewport meta tag</strong> - Required for responsive design on mobile</li>
          <li>✓ <strong>Use relative units</strong> - %, rem, em instead of fixed px</li>
          <li>✓ <strong>Test on real devices</strong> - Simulators don't show everything</li>
          <li>✓ <strong>Make images responsive</strong> - max-width: 100%, height: auto</li>
          <li>✓ <strong>Use flexbox and grid</strong> - Better than floats for responsive layouts</li>
          <li>✓ <strong>Choose breakpoints by content</strong> - Not specific device sizes</li>
          <li>✓ <strong>Consider touch targets</strong> - Minimum 44×44px for mobile buttons</li>
          <li>✓ <strong>Optimize performance</strong> - Load appropriate image sizes</li>
          <li>✓ <strong>Allow user zoom</strong> - Don't disable with user-scalable=no</li>
        </ul>
      </InfoBox>
    </div>
  );
}
