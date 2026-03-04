import { Link } from 'react-router';
import { BookOpen, Rocket, Target, Zap } from 'lucide-react';

export function HomePage() {
  return (
    <div className="space-y-12">
      {/* Hero Section */}
      <div className="text-center space-y-6 py-12">
        <h1 className="text-5xl font-bold text-zinc-900 dark:text-zinc-100">
          Master CSS with Interactive Examples
        </h1>
        <p className="text-xl text-zinc-600 dark:text-zinc-400 max-w-2xl mx-auto">
          Learn Cascading Style Sheets from the ground up with comprehensive tutorials,
          real-world examples, and hands-on practice.
        </p>
        <div className="flex gap-4 justify-center">
          <Link
            to="/introduction"
            className="px-6 py-3 bg-blue-600 dark:bg-blue-500 text-white rounded-lg hover:bg-blue-700 dark:hover:bg-blue-600 transition-colors font-medium"
          >
            Start Learning
          </Link>
          <Link
            to="/best-practices"
            className="px-6 py-3 bg-zinc-200 dark:bg-zinc-700 text-zinc-900 dark:text-zinc-100 rounded-lg hover:bg-zinc-300 dark:hover:bg-zinc-600 transition-colors font-medium"
          >
            Best Practices
          </Link>
        </div>
      </div>

      {/* Features */}
      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="p-6 bg-white dark:bg-zinc-800 rounded-xl border border-zinc-200 dark:border-zinc-700 transition-colors">
          <div className="w-12 h-12 bg-blue-100 dark:bg-blue-900/30 rounded-lg flex items-center justify-center mb-4">
            <BookOpen className="w-6 h-6 text-blue-600 dark:text-blue-400" />
          </div>
          <h3 className="font-semibold text-lg mb-2 dark:text-zinc-100">Comprehensive Coverage</h3>
          <p className="text-zinc-600 dark:text-zinc-400 text-sm">
            29 detailed topics covering everything from CSS basics to advanced concepts.
          </p>
        </div>

        <div className="p-6 bg-white dark:bg-zinc-800 rounded-xl border border-zinc-200 dark:border-zinc-700 transition-colors">
          <div className="w-12 h-12 bg-green-100 dark:bg-green-900/30 rounded-lg flex items-center justify-center mb-4">
            <Target className="w-6 h-6 text-green-600 dark:text-green-400" />
          </div>
          <h3 className="font-semibold text-lg mb-2 dark:text-zinc-100">Real-World Examples</h3>
          <p className="text-zinc-600 dark:text-zinc-400 text-sm">
            Practical examples that demonstrate how CSS is used in actual web development.
          </p>
        </div>

        <div className="p-6 bg-white dark:bg-zinc-800 rounded-xl border border-zinc-200 dark:border-zinc-700 transition-colors">
          <div className="w-12 h-12 bg-purple-100 dark:bg-purple-900/30 rounded-lg flex items-center justify-center mb-4">
            <Zap className="w-6 h-6 text-purple-600 dark:text-purple-400" />
          </div>
          <h3 className="font-semibold text-lg mb-2 dark:text-zinc-100">Interactive Code</h3>
          <p className="text-zinc-600 dark:text-zinc-400 text-sm">
            Copy any code snippet with one click and test it in your own projects.
          </p>
        </div>

        <div className="p-6 bg-white dark:bg-zinc-800 rounded-xl border border-zinc-200 dark:border-zinc-700 transition-colors">
          <div className="w-12 h-12 bg-orange-100 dark:bg-orange-900/30 rounded-lg flex items-center justify-center mb-4">
            <Rocket className="w-6 h-6 text-orange-600 dark:text-orange-400" />
          </div>
          <h3 className="font-semibold text-lg mb-2 dark:text-zinc-100">Modern Techniques</h3>
          <p className="text-zinc-600 dark:text-zinc-400 text-sm">
            Learn Flexbox, Grid, animations, and other modern CSS features.
          </p>
        </div>
      </div>

      {/* Topic Categories */}
      <div className="space-y-8">
        <h2 className="text-3xl font-bold text-zinc-900 dark:text-zinc-100">Learning Path</h2>

        <div className="space-y-6">
          <div className="bg-white dark:bg-zinc-800 rounded-xl border border-zinc-200 dark:border-zinc-700 p-6 transition-colors">
            <h3 className="font-semibold text-lg mb-4 text-blue-600 dark:text-blue-400">Fundamentals</h3>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
              <Link to="/introduction" className="text-zinc-700 dark:text-zinc-300 hover:text-blue-600 dark:hover:text-blue-400 transition-colors">
                → Introduction to CSS
              </Link>
              <Link to="/types" className="text-zinc-700 dark:text-zinc-300 hover:text-blue-600 dark:hover:text-blue-400 transition-colors">
                → Types of CSS
              </Link>
              <Link to="/selectors" className="text-zinc-700 dark:text-zinc-300 hover:text-blue-600 dark:hover:text-blue-400 transition-colors">
                → CSS Selectors
              </Link>
              <Link to="/colors" className="text-zinc-700 dark:text-zinc-300 hover:text-blue-600 dark:hover:text-blue-400 transition-colors">
                → CSS Colors
              </Link>
              <Link to="/units" className="text-zinc-700 dark:text-zinc-300 hover:text-blue-600 dark:hover:text-blue-400 transition-colors">
                → CSS Units
              </Link>
              <Link to="/box-model" className="text-zinc-700 dark:text-zinc-300 hover:text-blue-600 dark:hover:text-blue-400 transition-colors">
                → CSS Box Model
              </Link>
            </div>
          </div>

          <div className="bg-white dark:bg-zinc-800 rounded-xl border border-zinc-200 dark:border-zinc-700 p-6 transition-colors">
            <h3 className="font-semibold text-lg mb-4 text-green-600 dark:text-green-400">Styling & Layout</h3>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
              <Link to="/background" className="text-zinc-700 dark:text-zinc-300 hover:text-green-600 dark:hover:text-green-400 transition-colors">
                → Backgrounds
              </Link>
              <Link to="/borders" className="text-zinc-700 dark:text-zinc-300 hover:text-green-600 dark:hover:text-green-400 transition-colors">
                → Borders
              </Link>
              <Link to="/text" className="text-zinc-700 dark:text-zinc-300 hover:text-green-600 dark:hover:text-green-400 transition-colors">
                → Text Styling
              </Link>
              <Link to="/fonts" className="text-zinc-700 dark:text-zinc-300 hover:text-green-600 dark:hover:text-green-400 transition-colors">
                → Fonts
              </Link>
              <Link to="/display" className="text-zinc-700 dark:text-zinc-300 hover:text-green-600 dark:hover:text-green-400 transition-colors">
                → Display Properties
              </Link>
              <Link to="/position" className="text-zinc-700 dark:text-zinc-300 hover:text-green-600 dark:hover:text-green-400 transition-colors">
                → Positioning
              </Link>
            </div>
          </div>

          <div className="bg-white dark:bg-zinc-800 rounded-xl border border-zinc-200 dark:border-zinc-700 p-6 transition-colors">
            <h3 className="font-semibold text-lg mb-4 text-purple-600 dark:text-purple-400">Advanced Layout</h3>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
              <Link to="/flexbox" className="text-zinc-700 dark:text-zinc-300 hover:text-purple-600 dark:hover:text-purple-400 transition-colors">
                → Flexbox
              </Link>
              <Link to="/grid" className="text-zinc-700 dark:text-zinc-300 hover:text-purple-600 dark:hover:text-purple-400 transition-colors">
                → CSS Grid
              </Link>
              <Link to="/responsive" className="text-zinc-700 dark:text-zinc-300 hover:text-purple-600 dark:hover:text-purple-400 transition-colors">
                → Responsive Design
              </Link>
            </div>
          </div>

          <div className="bg-white dark:bg-zinc-800 rounded-xl border border-zinc-200 dark:border-zinc-700 p-6 transition-colors">
            <h3 className="font-semibold text-lg mb-4 text-orange-600 dark:text-orange-400">Dynamic Effects</h3>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
              <Link to="/transforms" className="text-zinc-700 dark:text-zinc-300 hover:text-orange-600 dark:hover:text-orange-400 transition-colors">
                → Transforms
              </Link>
              <Link to="/transitions" className="text-zinc-700 dark:text-zinc-300 hover:text-orange-600 dark:hover:text-orange-400 transition-colors">
                → Transitions
              </Link>
              <Link to="/animations" className="text-zinc-700 dark:text-zinc-300 hover:text-orange-600 dark:hover:text-orange-400 transition-colors">
                → Animations
              </Link>
              <Link to="/filters" className="text-zinc-700 dark:text-zinc-300 hover:text-orange-600 dark:hover:text-orange-400 transition-colors">
                → Filters
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* CTA */}
      <div className="relative overflow-hidden bg-gradient-to-r from-blue-600 via-blue-700 to-purple-600 rounded-2xl p-12 text-center text-white shadow-2xl">
        {/* Animated background elements */}
        <div className="absolute inset-0 opacity-20">
          <div className="absolute top-0 left-0 w-96 h-96 bg-white rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2"></div>
          <div className="absolute bottom-0 right-0 w-96 h-96 bg-purple-300 rounded-full blur-3xl translate-x-1/2 translate-y-1/2"></div>
        </div>
        
        <div className="relative z-10">
          <h2 className="text-4xl font-bold mb-4">Ready to Start Your CSS Journey?</h2>
          <p className="text-xl mb-8 opacity-95 max-w-2xl mx-auto">
            Dive into our comprehensive tutorials and become a CSS expert.
          </p>
          <Link
            to="/introduction"
            className="inline-flex items-center gap-2 px-8 py-4 bg-white text-blue-600 rounded-xl hover:bg-zinc-100 transition-all font-semibold shadow-xl hover:shadow-2xl hover:scale-105 active:scale-95"
          >
            Begin with Introduction
            <span className="text-xl">→</span>
          </Link>
        </div>
      </div>
    </div>
  );
}