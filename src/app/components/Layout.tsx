import { Outlet, Link, useLocation } from 'react-router';
import { Menu, X, Code2, Moon, Sun } from 'lucide-react';
import { useState } from 'react';
import { useTheme } from '../contexts/ThemeContext';

const navItems = [
  { path: '/', label: 'Home', icon: '🏠' },
  { path: '/introduction', label: 'Introduction to CSS', icon: '📚' },
  { path: '/types', label: 'Types of CSS', icon: '📝' },
  { path: '/selectors', label: 'CSS Selectors', icon: '🎯' },
  { path: '/colors', label: 'CSS Colors', icon: '🎨' },
  { path: '/units', label: 'CSS Units', icon: '📏' },
  { path: '/background', label: 'CSS Background', icon: '🖼️' },
  { path: '/borders', label: 'CSS Borders', icon: '⬜' },
  { path: '/margin', label: 'CSS Margin', icon: '📐' },
  { path: '/padding', label: 'CSS Padding', icon: '📦' },
  { path: '/box-model', label: 'CSS Box Model', icon: '📊' },
  { path: '/width-height', label: 'Width & Height', icon: '📐' },
  { path: '/text', label: 'CSS Text', icon: '✍️' },
  { path: '/fonts', label: 'CSS Fonts', icon: '🔤' },
  { path: '/icons', label: 'CSS Icons', icon: '⭐' },
  { path: '/links', label: 'CSS Links', icon: '🔗' },
  { path: '/lists', label: 'CSS Lists', icon: '📋' },
  { path: '/tables', label: 'CSS Tables', icon: '📊' },
  { path: '/display', label: 'CSS Display', icon: '👁️' },
  { path: '/position', label: 'CSS Position', icon: '📍' },
  { path: '/float', label: 'Float & Clear', icon: '🎈' },
  { path: '/flexbox', label: 'CSS Flexbox', icon: '📱' },
  { path: '/grid', label: 'CSS Grid', icon: '▦' },
  { path: '/responsive', label: 'Responsive Design', icon: '💻' },
  { path: '/transforms', label: 'CSS Transforms', icon: '🔄' },
  { path: '/transitions', label: 'CSS Transitions', icon: '⚡' },
  { path: '/animations', label: 'CSS Animations', icon: '🎬' },
  { path: '/variables', label: 'CSS Variables', icon: '🔧' },
  { path: '/functions', label: 'CSS Functions', icon: '⚙️' },
  { path: '/filters', label: 'CSS Filters', icon: '🎭' },
  { path: '/best-practices', label: 'Best Practices', icon: '✅' },
];

export function Layout() {
  const location = useLocation();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const { theme, toggleTheme } = useTheme();

  return (
    <div className="min-h-screen bg-gradient-to-br from-zinc-50 via-blue-50/30 to-purple-50/30 dark:from-zinc-900 dark:via-zinc-900 dark:to-zinc-900 transition-colors">
      {/* Header */}
      <header className="bg-white dark:bg-zinc-800 border-b border-zinc-200 dark:border-zinc-700 fixed top-0 left-0 right-0 z-50 transition-colors">
        <div className="px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <button
              onClick={() => setSidebarOpen(!sidebarOpen)}
              className="lg:hidden p-2 hover:bg-zinc-100 dark:hover:bg-zinc-700 rounded-lg transition-colors"
            >
              {sidebarOpen ? <X className="w-5 h-5 dark:text-zinc-100" /> : <Menu className="w-5 h-5 dark:text-zinc-100" />}
            </button>
            <Link to="/" className="flex items-center gap-2">
              <Code2 className="w-6 h-6 text-blue-600 dark:text-blue-400" />
              <span className="font-bold text-xl text-zinc-900 dark:text-zinc-100">CSS Learning Hub</span>
            </Link>
          </div>
          <div className="flex items-center gap-4">
            <div className="hidden md:block text-sm text-zinc-600 dark:text-zinc-400">
              Master CSS from Basics to Advanced
            </div>
            <button
              onClick={toggleTheme}
              className="p-2 hover:bg-zinc-100 dark:hover:bg-zinc-700 rounded-lg transition-colors"
              aria-label="Toggle theme"
            >
              {theme === 'light' ? (
                <Moon className="w-5 h-5 text-zinc-700 dark:text-zinc-300" />
              ) : (
                <Sun className="w-5 h-5 text-zinc-300" />
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Sidebar */}
      <aside
        className={`fixed left-0 top-16 bottom-0 w-72 bg-white dark:bg-zinc-800 border-r border-zinc-200 dark:border-zinc-700 overflow-y-auto transition-all duration-300 z-40 ${
          sidebarOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'
        }`}
      >
        <nav className="p-4">
          <ul className="space-y-1">
            {navItems.map((item) => (
              <li key={item.path}>
                <Link
                  to={item.path}
                  onClick={() => setSidebarOpen(false)}
                  className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-all ${
                    location.pathname === item.path
                      ? 'bg-blue-50 dark:bg-blue-900/30 text-blue-700 dark:text-blue-400 font-medium'
                      : 'text-zinc-700 dark:text-zinc-300 hover:bg-zinc-100 dark:hover:bg-zinc-700'
                  }`}
                >
                  <span className="text-lg">{item.icon}</span>
                  <span className="text-sm">{item.label}</span>
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </aside>

      {/* Overlay */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-30 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Main Content */}
      <main className="lg:ml-72 pt-16">
        <div className="max-w-5xl mx-auto px-4 py-8">
          <Outlet />
        </div>
      </main>
    </div>
  );
}