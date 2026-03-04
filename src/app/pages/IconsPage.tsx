import { CodeBlock } from '../components/CodeBlock';
import { ExampleBox } from '../components/ExampleBox';
import { InfoBox } from '../components/InfoBox';
import { Home, Star, Heart, Settings, Mail, User, Download, Search, Plus, Check, X, Menu, ChevronRight, AlertCircle, Info, Calendar, Clock, TrendingUp } from 'lucide-react';

export function IconsPage() {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-4xl font-bold text-zinc-900 dark:text-zinc-100 mb-4">CSS Icons</h1>
        <p className="text-lg text-zinc-600 dark:text-zinc-400">
          Add scalable, beautiful icons to your website using modern icon libraries and CSS styling techniques.
        </p>
      </div>

      <InfoBox type="info" title="Icons Overview">
        Icons are essential UI elements that improve usability and visual communication. Modern icon systems use SVG (Scalable Vector Graphics) for crisp rendering at any size. Popular approaches include icon fonts (Font Awesome), SVG sprite sheets, and React icon components (Lucide, Heroicons).
      </InfoBox>

      <div className="bg-gradient-to-r from-rose-50 to-pink-50 dark:from-rose-950/30 dark:to-pink-950/30 border border-rose-200 dark:border-rose-800 rounded-xl p-6">
        <h3 className="text-xl font-semibold text-rose-900 dark:text-rose-300 mb-3">Definition</h3>
        <p className="text-zinc-700 dark:text-zinc-300 leading-relaxed">
          <strong className="text-rose-700 dark:text-rose-400">Icons</strong> are small graphical symbols that represent actions, objects, or concepts in user interfaces.
          Modern implementations use <strong>SVG</strong> (vector graphics) for infinite scalability, <strong>icon fonts</strong> for simplicity,
          or <strong>React components</strong> for integration. CSS controls icon size, color, spacing, and animations.
          Icons should be accessible with proper labels and semantic HTML. Common libraries include Font Awesome, Material Icons, Lucide, and Heroicons.
        </p>
      </div>

      <section>
        <h2 className="text-2xl font-semibold text-zinc-900 dark:text-zinc-100 mb-4">Popular Icon Libraries</h2>
        <p className="text-zinc-700 dark:text-zinc-300 mb-4">
          Choose from various icon libraries based on your project needs, design style, and framework.
        </p>

        <div className="grid md:grid-cols-3 gap-4">
          <div className="p-6 bg-blue-50 dark:bg-blue-950/30 rounded-lg border border-blue-200 dark:border-blue-800">
            <div className="text-3xl mb-3">🎨</div>
            <h3 className="font-semibold text-lg mb-2 dark:text-zinc-100">Font Awesome</h3>
            <p className="text-sm text-zinc-600 dark:text-zinc-400 mb-3">Most popular icon library with 2,000+ icons. Icon font based.</p>
            <p className="text-xs text-blue-600 dark:text-blue-400 font-mono">fontawesome.com</p>
          </div>
          
          <div className="p-6 bg-green-50 dark:bg-green-950/30 rounded-lg border border-green-200 dark:border-green-800">
            <div className="text-3xl mb-3">🎯</div>
            <h3 className="font-semibold text-lg mb-2 dark:text-zinc-100">Material Icons</h3>
            <p className="text-sm text-zinc-600 dark:text-zinc-400 mb-3">Google's Material Design icons. Clean, modern style.</p>
            <p className="text-xs text-green-600 dark:text-green-400 font-mono">fonts.google.com/icons</p>
          </div>
          
          <div className="p-6 bg-purple-50 dark:bg-purple-950/30 rounded-lg border border-purple-200 dark:border-purple-800">
            <div className="text-3xl mb-3">⚛️</div>
            <h3 className="font-semibold text-lg mb-2 dark:text-zinc-100">Lucide React</h3>
            <p className="text-sm text-zinc-600 dark:text-zinc-400 mb-3">Modern SVG icon library for React. Used in this demo!</p>
            <p className="text-xs text-purple-600 dark:text-purple-400 font-mono">lucide.dev</p>
          </div>
        </div>
      </section>

      <section>
        <h2 className="text-2xl font-semibold text-zinc-900 dark:text-zinc-100 mb-4">Font Awesome Icons</h2>
        <p className="text-zinc-700 dark:text-zinc-300 mb-4">
          Font Awesome uses icon fonts - icons are rendered as font characters, styled with CSS.
        </p>

        <CodeBlock
          title="Font Awesome Setup & Usage"
          code={`<!-- 1. Include Font Awesome CDN -->
<link rel="stylesheet" 
      href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css">

<!-- 2. Use icons with <i> tags -->
<i class="fas fa-home"></i>           <!-- Solid style -->
<i class="far fa-star"></i>           <!-- Regular style -->
<i class="fab fa-github"></i>         <!-- Brands -->

<!-- 3. Style with CSS -->
<style>
.icon {
  font-size: 24px;
  color: #3498db;
}

.icon-large {
  font-size: 48px;
  color: #e74c3c;
}

.icon-spin {
  animation: fa-spin 2s linear infinite;
}
</style>

<!-- 4. Icon sizes (Font Awesome classes) -->
<i class="fas fa-home fa-xs"></i>    <!-- Extra small -->
<i class="fas fa-home fa-sm"></i>    <!-- Small -->
<i class="fas fa-home fa-lg"></i>    <!-- Large -->
<i class="fas fa-home fa-2x"></i>    <!-- 2x size -->
<i class="fas fa-home fa-3x"></i>    <!-- 3x size -->
<i class="fas fa-home fa-5x"></i>    <!-- 5x size -->

<!-- 5. Icon utilities -->
<i class="fas fa-spinner fa-spin"></i>        <!-- Spinning -->
<i class="fas fa-shield fa-rotate-90"></i>    <!-- Rotated -->
<i class="fas fa-heart fa-flip-horizontal"></i> <!-- Flipped -->`}
        />

        <div className="bg-zinc-100 dark:bg-zinc-800 p-6 rounded-lg">
          <p className="text-sm font-semibold mb-4 text-zinc-700 dark:text-zinc-300">Font Awesome Icon Examples (Simulated)</p>
          <div className="flex gap-6 items-center flex-wrap">
            <div className="text-center">
              <div className="text-3xl mb-2">🏠</div>
              <p className="text-xs dark:text-zinc-400">fa-home</p>
            </div>
            <div className="text-center">
              <div className="text-3xl mb-2">⭐</div>
              <p className="text-xs dark:text-zinc-400">fa-star</p>
            </div>
            <div className="text-center">
              <div className="text-3xl mb-2">❤️</div>
              <p className="text-xs dark:text-zinc-400">fa-heart</p>
            </div>
            <div className="text-center">
              <div className="text-3xl mb-2">⚙️</div>
              <p className="text-xs dark:text-zinc-400">fa-gear</p>
            </div>
            <div className="text-center">
              <div className="text-3xl mb-2">📧</div>
              <p className="text-xs dark:text-zinc-400">fa-envelope</p>
            </div>
          </div>
        </div>
      </section>

      <section>
        <h2 className="text-2xl font-semibold text-zinc-900 dark:text-zinc-100 mb-4">Material Icons</h2>
        <p className="text-zinc-700 dark:text-zinc-300 mb-4">
          Google's Material Icons use ligatures - you type the icon name and the font displays the icon.
        </p>

        <CodeBlock
          title="Material Icons Setup & Usage"
          code={`<!-- 1. Include Material Icons -->
<link href="https://fonts.googleapis.com/icon?family=Material+Icons" 
      rel="stylesheet">

<!-- 2. Use icons with <span> -->
<span class="material-icons">home</span>
<span class="material-icons">favorite</span>
<span class="material-icons">settings</span>

<!-- 3. Icon variants -->
<span class="material-icons">home</span>              <!-- Filled (default) -->
<span class="material-icons-outlined">home</span>    <!-- Outlined -->
<span class="material-icons-round">home</span>       <!-- Rounded -->
<span class="material-icons-sharp">home</span>       <!-- Sharp -->
<span class="material-icons-two-tone">home</span>    <!-- Two tone -->

<!-- 4. Style with CSS -->
<style>
.material-icons {
  font-size: 36px;
  color: #4caf50;
  vertical-align: middle;
}

.icon-button {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 8px 16px;
  border: 1px solid #ddd;
  border-radius: 4px;
  cursor: pointer;
}

.icon-button:hover {
  background: #f5f5f5;
}
</style>

<!-- 5. Icon buttons -->
<button class="icon-button">
  <span class="material-icons">download</span>
  Download
</button>`}
        />
      </section>

      <section>
        <h2 className="text-2xl font-semibold text-zinc-900 dark:text-zinc-100 mb-4">Lucide React Icons (This Site)</h2>
        <p className="text-zinc-700 dark:text-zinc-300 mb-4">
          Lucide provides React components for each icon. Import and use like any React component.
        </p>

        <CodeBlock
          title="Lucide React Usage"
          code={`// 1. Install Lucide React
npm install lucide-react

// 2. Import icons
import { Home, Star, Heart, Settings, Mail, User } from 'lucide-react';

// 3. Use as React components
function MyComponent() {
  return (
    <div>
      {/* Basic usage */}
      <Home />
      
      {/* With Tailwind classes */}
      <Star className="w-6 h-6 text-yellow-500" />
      
      {/* Filled icon */}
      <Heart className="w-6 h-6 text-red-500 fill-red-500" />
      
      {/* Custom size and color */}
      <Settings className="w-8 h-8 text-blue-600" />
      
      {/* Animated */}
      <Mail className="w-6 h-6 text-green-500 animate-pulse" />
    </div>
  );
}

// 4. Icon button example
function IconButton({ icon: Icon, children, ...props }) {
  return (
    <button className="flex items-center gap-2 px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600" {...props}>
      <Icon className="w-5 h-5" />
      {children}
    </button>
  );
}

// Usage
<IconButton icon={Download}>Download File</IconButton>`}
        />

        <ExampleBox title="Lucide Icon Gallery">
          <div className="grid grid-cols-4 md:grid-cols-8 gap-6">
            {[
              { Icon: Home, name: 'Home' },
              { Icon: Star, name: 'Star' },
              { Icon: Heart, name: 'Heart' },
              { Icon: Settings, name: 'Settings' },
              { Icon: Mail, name: 'Mail' },
              { Icon: User, name: 'User' },
              { Icon: Download, name: 'Download' },
              { Icon: Search, name: 'Search' },
              { Icon: Plus, name: 'Plus' },
              { Icon: Check, name: 'Check' },
              { Icon: X, name: 'X' },
              { Icon: Menu, name: 'Menu' },
              { Icon: ChevronRight, name: 'Chevron' },
              { Icon: AlertCircle, name: 'Alert' },
              { Icon: Info, name: 'Info' },
              { Icon: Calendar, name: 'Calendar' },
            ].map(({ Icon, name }) => (
              <div key={name} className="text-center">
                <Icon className="w-8 h-8 mx-auto text-blue-600 dark:text-blue-400 mb-2" />
                <p className="text-xs text-zinc-600 dark:text-zinc-400">{name}</p>
              </div>
            ))}
          </div>
        </ExampleBox>
      </section>

      <section>
        <h2 className="text-2xl font-semibold text-zinc-900 dark:text-zinc-100 mb-4">Icon Styling & Sizes</h2>
        <p className="text-zinc-700 dark:text-zinc-300 mb-4">
          Control icon appearance with CSS classes for size, color, and effects.
        </p>

        <CodeBlock
          title="Icon Styling Techniques"
          code={`/* Size classes (Tailwind) */
.icon-xs { width: 16px; height: 16px; }   /* w-4 h-4 */
.icon-sm { width: 20px; height: 20px; }   /* w-5 h-5 */
.icon-md { width: 24px; height: 24px; }   /* w-6 h-6 */
.icon-lg { width: 32px; height: 32px; }   /* w-8 h-8 */
.icon-xl { width: 48px; height: 48px; }   /* w-12 h-12 */

/* Color classes */
.icon-primary { color: #3b82f6; }      /* text-blue-500 */
.icon-success { color: #10b981; }      /* text-green-500 */
.icon-warning { color: #f59e0b; }      /* text-amber-500 */
.icon-danger { color: #ef4444; }       /* text-red-500 */

/* Filled icons */
.icon-filled {
  fill: currentColor;  /* Use text color for fill */
}

/* Icon in circle */
.icon-circle {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 40px;
  height: 40px;
  border-radius: 50%;
  background: #3b82f6;
  color: white;
}

/* Icon animations */
.icon-spin {
  animation: spin 2s linear infinite;
}

.icon-pulse {
  animation: pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite;
}

.icon-bounce {
  animation: bounce 1s infinite;
}

@keyframes spin {
  from { transform: rotate(0deg); }
  to { transform: rotate(360deg); }
}`}
        />

        <ExampleBox title="Icon Size Examples">
          <div className="space-y-6">
            <div>
              <p className="text-sm font-semibold mb-4 text-zinc-700 dark:text-zinc-300">Different Sizes</p>
              <div className="flex gap-6 items-end">
                <div className="text-center">
                  <Star className="w-4 h-4 mx-auto text-blue-500 fill-blue-500 mb-1" />
                  <p className="text-xs dark:text-zinc-400">16px</p>
                </div>
                <div className="text-center">
                  <Star className="w-6 h-6 mx-auto text-blue-500 fill-blue-500 mb-1" />
                  <p className="text-xs dark:text-zinc-400">24px</p>
                </div>
                <div className="text-center">
                  <Star className="w-8 h-8 mx-auto text-blue-500 fill-blue-500 mb-1" />
                  <p className="text-xs dark:text-zinc-400">32px</p>
                </div>
                <div className="text-center">
                  <Star className="w-12 h-12 mx-auto text-blue-500 fill-blue-500 mb-1" />
                  <p className="text-xs dark:text-zinc-400">48px</p>
                </div>
                <div className="text-center">
                  <Star className="w-16 h-16 mx-auto text-blue-500 fill-blue-500 mb-1" />
                  <p className="text-xs dark:text-zinc-400">64px</p>
                </div>
              </div>
            </div>

            <div>
              <p className="text-sm font-semibold mb-4 text-zinc-700 dark:text-zinc-300">Color Variations</p>
              <div className="flex gap-6 items-center">
                <Heart className="w-10 h-10 text-red-500 fill-red-500" />
                <Heart className="w-10 h-10 text-pink-500 fill-pink-500" />
                <Heart className="w-10 h-10 text-purple-500 fill-purple-500" />
                <Heart className="w-10 h-10 text-blue-500 fill-blue-500" />
                <Heart className="w-10 h-10 text-green-500 fill-green-500" />
              </div>
            </div>

            <div>
              <p className="text-sm font-semibold mb-4 text-zinc-700 dark:text-zinc-300">Animated Icons</p>
              <div className="flex gap-6 items-center">
                <Settings className="w-10 h-10 text-blue-500 animate-spin" style={{ animationDuration: '3s' }} />
                <Heart className="w-10 h-10 text-red-500 fill-red-500 animate-pulse" />
                <TrendingUp className="w-10 h-10 text-green-500 animate-bounce" />
              </div>
            </div>
          </div>
        </ExampleBox>
      </section>

      <section>
        <h2 className="text-2xl font-semibold text-zinc-900 dark:text-zinc-100 mb-4">Practical Icon Patterns</h2>

        <ExampleBox title="Real-World Icon Usage">
          <div className="space-y-8">
            {/* Icon Buttons */}
            <div>
              <h4 className="font-semibold mb-4 text-zinc-700 dark:text-zinc-300">Icon Buttons</h4>
              <div className="flex gap-3 flex-wrap">
                <button className="flex items-center gap-2 px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors">
                  <Download className="w-5 h-5" />
                  Download
                </button>
                <button className="flex items-center gap-2 px-4 py-2 bg-green-500 text-white rounded-lg hover:bg-green-600 transition-colors">
                  <Check className="w-5 h-5" />
                  Confirm
                </button>
                <button className="flex items-center gap-2 px-4 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600 transition-colors">
                  <X className="w-5 h-5" />
                  Cancel
                </button>
                <button className="flex items-center gap-2 px-4 py-2 border border-zinc-300 dark:border-zinc-600 rounded-lg hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors dark:text-zinc-100">
                  <Settings className="w-5 h-5" />
                  Settings
                </button>
              </div>
            </div>

            {/* Icon-only Buttons */}
            <div>
              <h4 className="font-semibold mb-4 text-zinc-700 dark:text-zinc-300">Icon-Only Buttons</h4>
              <div className="flex gap-3">
                <button className="p-3 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors">
                  <Mail className="w-5 h-5" />
                </button>
                <button className="p-3 bg-green-500 text-white rounded-lg hover:bg-green-600 transition-colors">
                  <Heart className="w-5 h-5" />
                </button>
                <button className="p-3 bg-purple-500 text-white rounded-lg hover:bg-purple-600 transition-colors">
                  <Star className="w-5 h-5" />
                </button>
                <button className="p-3 border border-zinc-300 dark:border-zinc-600 rounded-lg hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors">
                  <Settings className="w-5 h-5 dark:text-zinc-100" />
                </button>
              </div>
            </div>

            {/* Alert Messages */}
            <div>
              <h4 className="font-semibold mb-4 text-zinc-700 dark:text-zinc-300">Alert Messages with Icons</h4>
              <div className="space-y-3">
                <div className="flex items-start gap-3 p-4 bg-blue-50 dark:bg-blue-950/30 border border-blue-200 dark:border-blue-800 rounded-lg">
                  <Info className="w-5 h-5 text-blue-500 flex-shrink-0 mt-0.5" />
                  <div>
                    <p className="font-semibold text-blue-900 dark:text-blue-300">Information</p>
                    <p className="text-sm text-blue-700 dark:text-blue-400">This is an informational message.</p>
                  </div>
                </div>
                <div className="flex items-start gap-3 p-4 bg-green-50 dark:bg-green-950/30 border border-green-200 dark:border-green-800 rounded-lg">
                  <Check className="w-5 h-5 text-green-500 flex-shrink-0 mt-0.5" />
                  <div>
                    <p className="font-semibold text-green-900 dark:text-green-300">Success</p>
                    <p className="text-sm text-green-700 dark:text-green-400">Your changes have been saved successfully.</p>
                  </div>
                </div>
                <div className="flex items-start gap-3 p-4 bg-red-50 dark:bg-red-950/30 border border-red-200 dark:border-red-800 rounded-lg">
                  <AlertCircle className="w-5 h-5 text-red-500 flex-shrink-0 mt-0.5" />
                  <div>
                    <p className="font-semibold text-red-900 dark:text-red-300">Error</p>
                    <p className="text-sm text-red-700 dark:text-red-400">Something went wrong. Please try again.</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Navigation */}
            <div>
              <h4 className="font-semibold mb-4 text-zinc-700 dark:text-zinc-300">Navigation with Icons</h4>
              <nav className="flex gap-1 border border-zinc-200 dark:border-zinc-700 rounded-lg p-1 bg-zinc-50 dark:bg-zinc-900">
                <a href="#" className="flex items-center gap-2 px-4 py-2 bg-white dark:bg-zinc-800 rounded shadow-sm text-sm font-medium dark:text-zinc-100">
                  <Home className="w-4 h-4" />
                  Home
                </a>
                <a href="#" className="flex items-center gap-2 px-4 py-2 hover:bg-zinc-100 dark:hover:bg-zinc-800 rounded text-sm dark:text-zinc-300">
                  <Calendar className="w-4 h-4" />
                  Calendar
                </a>
                <a href="#" className="flex items-center gap-2 px-4 py-2 hover:bg-zinc-100 dark:hover:bg-zinc-800 rounded text-sm dark:text-zinc-300">
                  <Mail className="w-4 h-4" />
                  Messages
                </a>
                <a href="#" className="flex items-center gap-2 px-4 py-2 hover:bg-zinc-100 dark:hover:bg-zinc-800 rounded text-sm dark:text-zinc-300">
                  <Settings className="w-4 h-4" />
                  Settings
                </a>
              </nav>
            </div>
          </div>
        </ExampleBox>
      </section>

      <section>
        <h2 className="text-2xl font-semibold text-zinc-900 dark:text-zinc-100 mb-4">Icon Accessibility</h2>
        <p className="text-zinc-700 dark:text-zinc-300 mb-4">
          Icons must be accessible to screen readers and keyboard users.
        </p>

        <CodeBlock
          title="Accessible Icon Patterns"
          code={`<!-- 1. Decorative icons (next to text) -->
<button>
  <i class="fas fa-download" aria-hidden="true"></i>
  Download
</button>
<!-- aria-hidden="true" tells screen readers to ignore the icon -->

<!-- 2. Icon-only buttons (need labels) -->
<button aria-label="Close dialog">
  <i class="fas fa-times" aria-hidden="true"></i>
</button>
<!-- aria-label provides text alternative -->

<!-- 3. Icons with title attribute -->
<i class="fas fa-info-circle" title="More information" aria-label="More information"></i>

<!-- 4. SVG icons with accessible titles -->
<svg aria-labelledby="icon-title" role="img">
  <title id="icon-title">Settings</title>
  <path d="..."/>
</svg>

<!-- 5. React icons with aria-label -->
<Settings aria-label="Open settings" />

<!-- 6. Icon in link -->
<a href="/profile" aria-label="View profile">
  <User className="w-6 h-6" aria-hidden="true" />
</a>`}
        />

        <InfoBox type="warning" title="Accessibility Requirements">
          <ul className="space-y-1">
            <li>• <strong>Decorative icons</strong> (with text): Use <code className="bg-orange-100 dark:bg-orange-900 px-2 py-1 rounded text-xs">aria-hidden="true"</code></li>
            <li>• <strong>Meaningful icons</strong> (standalone): Provide <code className="bg-orange-100 dark:bg-orange-900 px-2 py-1 rounded text-xs">aria-label</code> or visible text</li>
            <li>• <strong>Icon buttons</strong>: Always include accessible label</li>
            <li>• <strong>Color alone</strong>: Don't rely solely on color to convey meaning</li>
          </ul>
        </InfoBox>
      </section>

      <InfoBox type="success" title="Icon Best Practices">
        <ul className="space-y-2">
          <li>✓ <strong>Use consistent icon style</strong> - Don't mix Font Awesome with Material Icons</li>
          <li>✓ <strong>Choose appropriate size</strong> - 16-24px for inline, 32-48px for features</li>
          <li>✓ <strong>Provide accessible labels</strong> - Use aria-label or visible text</li>
          <li>✓ <strong>Use SVG for React projects</strong> - Better tree-shaking and bundle size</li>
          <li>✓ <strong>Optimize icon loading</strong> - Only load icons you use</li>
          <li>✓ <strong>Match icon weight to text</strong> - Outlined icons with regular text</li>
          <li>✓ <strong>Test icon clarity</strong> - Ensure icons are recognizable at small sizes</li>
          <li>✓ <strong>Consider dark mode</strong> - Ensure icon colors work in both themes</li>
        </ul>
      </InfoBox>
    </div>
  );
}
