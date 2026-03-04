import { CodeBlock } from '../components/CodeBlock';
import { ExampleBox } from '../components/ExampleBox';
import { InfoBox } from '../components/InfoBox';

export function AnimationsPage() {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-4xl font-bold text-zinc-900 dark:text-zinc-100 mb-4">CSS Animations</h1>
        <p className="text-lg text-zinc-600 dark:text-zinc-400">
          Create complex, multi-step animations with @keyframes and animation properties for engaging user experiences.
        </p>
      </div>

      <InfoBox type="info" title="Animations Overview">
        CSS animations use @keyframes to define animation sequences with multiple steps. Unlike transitions (which only animate between two states), animations can have complex, multi-stage sequences that run automatically. Control timing, duration, direction, and repetition with animation properties.
      </InfoBox>

      <div className="bg-gradient-to-r from-fuchsia-50 to-pink-50 dark:from-fuchsia-950/30 dark:to-pink-950/30 border border-fuchsia-200 dark:border-fuchsia-800 rounded-xl p-6">
        <h3 className="text-xl font-semibold text-fuchsia-900 dark:text-fuchsia-300 mb-3">Definition</h3>
        <p className="text-zinc-700 dark:text-zinc-300 leading-relaxed">
          <strong className="text-fuchsia-700 dark:text-fuchsia-400">CSS Animations</strong> create complex motion sequences using <strong>@keyframes</strong> rules that define intermediate steps.
          The <strong>animation</strong> property applies keyframe animations to elements with control over:
          <strong>animation-name</strong> (which keyframes), <strong>animation-duration</strong> (how long),
          <strong>animation-timing-function</strong> (easing), <strong>animation-delay</strong> (when to start),
          <strong>animation-iteration-count</strong> (how many times), <strong>animation-direction</strong> (forward/reverse/alternate),
          and <strong>animation-fill-mode</strong> (state before/after). Unlike transitions, animations run automatically without triggers.
        </p>
      </div>

      <section>
        <h2 className="text-2xl font-semibold text-zinc-900 dark:text-zinc-100 mb-4">@keyframes Rule</h2>
        <p className="text-zinc-700 dark:text-zinc-300 mb-4">
          Define animation sequences using @keyframes with percentage milestones or from/to keywords.
        </p>

        <CodeBlock
          title="@keyframes Syntax"
          code={`/* Basic from/to syntax */
@keyframes fadeIn {
  from {
    opacity: 0;
  }
  to {
    opacity: 1;
  }
}

/* Percentage syntax (more control) */
@keyframes slideAndFade {
  0% {
    transform: translateX(-100%);
    opacity: 0;
  }
  50% {
    opacity: 1;
  }
  100% {
    transform: translateX(0);
    opacity: 1;
  }
}

/* Multiple properties at each step */
@keyframes complexAnimation {
  0% {
    transform: scale(1) rotate(0deg);
    background-color: blue;
    border-radius: 0%;
  }
  50% {
    transform: scale(1.5) rotate(180deg);
    background-color: red;
    border-radius: 50%;
  }
  100% {
    transform: scale(1) rotate(360deg);
    background-color: blue;
    border-radius: 0%;
  }
}

/* Multiple keyframes at same percentage */
@keyframes bounce {
  0%, 100% {
    transform: translateY(0);
  }
  50% {
    transform: translateY(-30px);
  }
}

/* Name your keyframes descriptively */
@keyframes pulseGlow {
  0%, 100% {
    box-shadow: 0 0 5px rgba(59, 130, 246, 0.5);
  }
  50% {
    box-shadow: 0 0 20px rgba(59, 130, 246, 1);
  }
}`}
        />

        <ExampleBox title="@keyframes Examples">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <p className="text-sm font-semibold mb-3 text-zinc-700 dark:text-zinc-300">Fade In</p>
              <div className="bg-blue-500 text-white p-6 rounded-lg text-center font-bold animate-[fadeIn_2s_ease-in_infinite]">
                <style>{`
                  @keyframes fadeIn {
                    from { opacity: 0; }
                    to { opacity: 1; }
                  }
                `}</style>
                Fading In
              </div>
            </div>

            <div>
              <p className="text-sm font-semibold mb-3 text-zinc-700 dark:text-zinc-300">Slide In</p>
              <div className="bg-green-500 text-white p-6 rounded-lg text-center font-bold animate-[slideIn_2s_ease-out_infinite]">
                <style>{`
                  @keyframes slideIn {
                    from { transform: translateX(-100%); }
                    to { transform: translateX(0); }
                  }
                `}</style>
                Sliding In
              </div>
            </div>

            <div>
              <p className="text-sm font-semibold mb-3 text-zinc-700 dark:text-zinc-300">Bounce</p>
              <div className="bg-purple-500 text-white p-6 rounded-lg text-center font-bold inline-block animate-[bounce_1s_ease-in-out_infinite]">
                <style>{`
                  @keyframes bounce {
                    0%, 100% { transform: translateY(0); }
                    50% { transform: translateY(-20px); }
                  }
                `}</style>
                Bouncing
              </div>
            </div>

            <div>
              <p className="text-sm font-semibold mb-3 text-zinc-700 dark:text-zinc-300">Pulse</p>
              <div className="bg-pink-500 text-white p-6 rounded-lg text-center font-bold animate-[pulse_1.5s_ease-in-out_infinite]">
                <style>{`
                  @keyframes pulse {
                    0%, 100% { transform: scale(1); }
                    50% { transform: scale(1.05); }
                  }
                `}</style>
                Pulsing
              </div>
            </div>
          </div>
        </ExampleBox>
      </section>

      <section>
        <h2 className="text-2xl font-semibold text-zinc-900 dark:text-zinc-100 mb-4">Animation Properties</h2>
        <p className="text-zinc-700 dark:text-zinc-300 mb-4">
          Control how animations behave with individual animation properties or the shorthand.
        </p>

        <CodeBlock
          title="Animation Property Reference"
          code={`/* Individual properties */
.animated-element {
  animation-name: slideIn;              /* Which @keyframes to use */
  animation-duration: 2s;               /* How long animation takes */
  animation-timing-function: ease-out;  /* Easing function */
  animation-delay: 0.5s;                /* Wait before starting */
  animation-iteration-count: 3;         /* How many times (or 'infinite') */
  animation-direction: normal;          /* normal | reverse | alternate | alternate-reverse */
  animation-fill-mode: forwards;        /* none | forwards | backwards | both */
  animation-play-state: running;        /* running | paused */
}

/* Shorthand syntax */
/* animation: name duration timing-function delay iteration-count direction fill-mode; */

.shorthand {
  animation: slideIn 2s ease-out 0.5s infinite alternate forwards;
}

/* Multiple animations */
.multi-animation {
  animation: 
    slideIn 2s ease-out,
    fadeIn 1s ease-in,
    bounce 1.5s ease-in-out infinite;
}

/* Animation timing functions */
.timing {
  animation-timing-function: linear;           /* Constant speed */
  animation-timing-function: ease;             /* Slow-fast-slow */
  animation-timing-function: ease-in;          /* Slow start */
  animation-timing-function: ease-out;         /* Slow end */
  animation-timing-function: ease-in-out;      /* Slow start & end */
  animation-timing-function: cubic-bezier(0.68, -0.55, 0.265, 1.55);
  animation-timing-function: steps(4, end);    /* Discrete steps */
}

/* Iteration count */
.iterations {
  animation-iteration-count: 1;       /* Once (default) */
  animation-iteration-count: 3;       /* 3 times */
  animation-iteration-count: infinite; /* Forever */
}

/* Direction */
.directions {
  animation-direction: normal;            /* Play forward */
  animation-direction: reverse;           /* Play backward */
  animation-direction: alternate;         /* Forward, then backward, repeat */
  animation-direction: alternate-reverse; /* Backward, then forward, repeat */
}

/* Fill mode (state before/after animation) */
.fill-modes {
  animation-fill-mode: none;      /* Default state before/after */
  animation-fill-mode: forwards;  /* Keep final state */
  animation-fill-mode: backwards; /* Apply first keyframe before start */
  animation-fill-mode: both;      /* Both forwards and backwards */
}`}
        />

        <ExampleBox title="Animation Duration Examples">
          <div className="space-y-4">
            {[
              { duration: '0.5s', label: 'Fast (0.5s)' },
              { duration: '1s', label: 'Medium (1s)' },
              { duration: '2s', label: 'Slow (2s)' },
              { duration: '3s', label: 'Very Slow (3s)' }
            ].map(({ duration, label }) => (
              <div key={duration}>
                <p className="text-sm mb-2 text-zinc-600 dark:text-zinc-400">{label}</p>
                <div 
                  className="bg-blue-500 text-white p-4 rounded-lg text-center font-bold"
                  style={{ animation: `slideRight ${duration} ease-in-out infinite` }}
                >
                  <style>{`
                    @keyframes slideRight {
                      from { transform: translateX(0); }
                      to { transform: translateX(100px); }
                    }
                  `}</style>
                  Animating →
                </div>
              </div>
            ))}
          </div>
        </ExampleBox>
      </section>

      <section>
        <h2 className="text-2xl font-semibold text-zinc-900 dark:text-zinc-100 mb-4">Animation Direction</h2>
        <p className="text-zinc-700 dark:text-zinc-300 mb-4">
          Control whether animations play forward, backward, or alternate between directions.
        </p>

        <CodeBlock
          title="Animation Direction Values"
          code={`/* normal - Play forward (0% → 100%) */
.normal {
  animation: slide 2s linear infinite normal;
}

/* reverse - Play backward (100% → 0%) */
.reverse {
  animation: slide 2s linear infinite reverse;
}

/* alternate - Forward, then backward, repeat */
.alternate {
  animation: slide 2s linear infinite alternate;
  /* Plays: 0%→100% then 100%→0%, repeat */
}

/* alternate-reverse - Backward, then forward, repeat */
.alternate-reverse {
  animation: slide 2s linear infinite alternate-reverse;
  /* Plays: 100%→0% then 0%→100%, repeat */
}`}
        />

        <ExampleBox title="Direction Comparison">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <p className="text-sm font-semibold mb-3 text-zinc-700 dark:text-zinc-300">normal (forward)</p>
              <div className="bg-blue-500 text-white p-4 rounded-lg text-center font-bold animate-[slideAcross_2s_linear_infinite_normal]">
                <style>{`
                  @keyframes slideAcross {
                    from { transform: translateX(0); }
                    to { transform: translateX(150px); }
                  }
                `}</style>
                →
              </div>
            </div>

            <div>
              <p className="text-sm font-semibold mb-3 text-zinc-700 dark:text-zinc-300">reverse (backward)</p>
              <div className="bg-green-500 text-white p-4 rounded-lg text-center font-bold animate-[slideAcross_2s_linear_infinite_reverse]">
                ←
              </div>
            </div>

            <div>
              <p className="text-sm font-semibold mb-3 text-zinc-700 dark:text-zinc-300">alternate (back & forth)</p>
              <div className="bg-purple-500 text-white p-4 rounded-lg text-center font-bold animate-[slideAcross_2s_linear_infinite_alternate]">
                ↔
              </div>
            </div>

            <div>
              <p className="text-sm font-semibold mb-3 text-zinc-700 dark:text-zinc-300">alternate-reverse</p>
              <div className="bg-pink-500 text-white p-4 rounded-lg text-center font-bold animate-[slideAcross_2s_linear_infinite_alternate-reverse]">
                ↔
              </div>
            </div>
          </div>
        </ExampleBox>
      </section>

      <section>
        <h2 className="text-2xl font-semibold text-zinc-900 dark:text-zinc-100 mb-4">Animation Fill Mode</h2>
        <p className="text-zinc-700 dark:text-zinc-300 mb-4">
          Fill mode controls what styles apply before and after the animation runs.
        </p>

        <CodeBlock
          title="Fill Mode Behavior"
          code={`@keyframes slideIn {
  from {
    transform: translateX(-100%);
    opacity: 0;
  }
  to {
    transform: translateX(0);
    opacity: 1;
  }
}

/* none (default) - No styles before/after */
.fill-none {
  animation: slideIn 2s ease-out none;
  /* Before: original styles */
  /* During: animated */
  /* After: back to original styles */
}

/* forwards - Keep final keyframe styles */
.fill-forwards {
  animation: slideIn 2s ease-out forwards;
  /* Before: original styles */
  /* During: animated */
  /* After: stays at 'to' state (opacity: 1, translateX(0)) */
}

/* backwards - Apply first keyframe during delay */
.fill-backwards {
  animation: slideIn 2s ease-out 1s backwards;
  /* Before delay: applies 'from' state immediately */
  /* During: animated */
  /* After: back to original styles */
}

/* both - Apply both forwards and backwards */
.fill-both {
  animation: slideIn 2s ease-out 1s both;
  /* Before delay: applies 'from' state */
  /* During: animated */
  /* After: stays at 'to' state */
}`}
        />

        <div className="bg-blue-50 dark:bg-blue-950/30 border border-blue-200 dark:border-blue-800 rounded-lg p-6">
          <h4 className="font-semibold text-blue-900 dark:text-blue-300 mb-3">When to Use Fill Modes</h4>
          <ul className="space-y-2 text-sm text-zinc-700 dark:text-zinc-300">
            <li>• <strong>forwards</strong> - Keep final animation state (most common)</li>
            <li>• <strong>backwards</strong> - Apply starting state during delay</li>
            <li>• <strong>both</strong> - For animations with delays that should keep final state</li>
            <li>• <strong>none</strong> - Default, animation doesn't affect non-animated state</li>
          </ul>
        </div>
      </section>

      <section>
        <h2 className="text-2xl font-semibold text-zinc-900 dark:text-zinc-100 mb-4">Common Animation Patterns</h2>

        <ExampleBox title="Popular Animation Effects">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {/* Spin */}
            <div className="text-center">
              <p className="text-sm font-semibold mb-3 text-zinc-700 dark:text-zinc-300">Spin</p>
              <div className="flex justify-center">
                <div className="w-16 h-16 border-4 border-blue-500 border-t-transparent rounded-full animate-[spin_1s_linear_infinite]">
                  <style>{`
                    @keyframes spin {
                      to { transform: rotate(360deg); }
                    }
                  `}</style>
                </div>
              </div>
            </div>

            {/* Ping */}
            <div className="text-center">
              <p className="text-sm font-semibold mb-3 text-zinc-700 dark:text-zinc-300">Ping</p>
              <div className="flex justify-center">
                <div className="relative w-16 h-16 flex items-center justify-center">
                  <span className="absolute inline-flex h-full w-full rounded-full bg-green-400 animate-[ping_1s_ease-in-out_infinite]"></span>
                  <style>{`
                    @keyframes ping {
                      75%, 100% {
                        transform: scale(2);
                        opacity: 0;
                      }
                    }
                  `}</style>
                  <span className="relative inline-flex rounded-full h-8 w-8 bg-green-500"></span>
                </div>
              </div>
            </div>

            {/* Shake */}
            <div className="text-center">
              <p className="text-sm font-semibold mb-3 text-zinc-700 dark:text-zinc-300">Shake</p>
              <div className="bg-red-500 text-white p-4 rounded-lg inline-block font-bold animate-[shake_0.5s_ease-in-out_infinite]">
                <style>{`
                  @keyframes shake {
                    0%, 100% { transform: translateX(0); }
                    25% { transform: translateX(-10px); }
                    75% { transform: translateX(10px); }
                  }
                `}</style>
                Error!
              </div>
            </div>

            {/* Wiggle */}
            <div className="text-center">
              <p className="text-sm font-semibold mb-3 text-zinc-700 dark:text-zinc-300">Wiggle</p>
              <div className="bg-purple-500 text-white p-4 rounded-lg inline-block font-bold animate-[wiggle_1s_ease-in-out_infinite]">
                <style>{`
                  @keyframes wiggle {
                    0%, 100% { transform: rotate(0deg); }
                    25% { transform: rotate(-5deg); }
                    75% { transform: rotate(5deg); }
                  }
                `}</style>
                👋
              </div>
            </div>

            {/* Heartbeat */}
            <div className="text-center">
              <p className="text-sm font-semibold mb-3 text-zinc-700 dark:text-zinc-300">Heartbeat</p>
              <div className="text-5xl animate-[heartbeat_1s_ease-in-out_infinite]">
                <style>{`
                  @keyframes heartbeat {
                    0%, 100% { transform: scale(1); }
                    25% { transform: scale(1.1); }
                    50% { transform: scale(1); }
                  }
                `}</style>
                ❤️
              </div>
            </div>

            {/* Float */}
            <div className="text-center">
              <p className="text-sm font-semibold mb-3 text-zinc-700 dark:text-zinc-300">Float</p>
              <div className="bg-cyan-500 text-white p-4 rounded-lg inline-block font-bold animate-[float_3s_ease-in-out_infinite]">
                <style>{`
                  @keyframes float {
                    0%, 100% { transform: translateY(0); }
                    50% { transform: translateY(-15px); }
                  }
                `}</style>
                Floating
              </div>
            </div>
          </div>
        </ExampleBox>
      </section>

      <section>
        <h2 className="text-2xl font-semibold text-zinc-900 dark:text-zinc-100 mb-4">Practical Animation Examples</h2>

        <ExampleBox title="Real-World Animations">
          <div className="space-y-8">
            {/* Loading Spinner */}
            <div>
              <h4 className="font-semibold mb-4 text-zinc-700 dark:text-zinc-300">Loading Spinner</h4>
              <div className="flex gap-6 items-center">
                <div className="w-12 h-12 border-4 border-blue-200 dark:border-blue-900 border-t-blue-600 dark:border-t-blue-400 rounded-full animate-[spin_1s_linear_infinite]"></div>
                <div className="flex gap-2">
                  {[0, 0.1, 0.2].map((delay, i) => (
                    <div 
                      key={i}
                      className="w-3 h-3 bg-blue-600 dark:bg-blue-400 rounded-full animate-[bounce_1s_ease-in-out_infinite]"
                      style={{ animationDelay: `${delay}s` }}
                    ></div>
                  ))}
                </div>
              </div>
            </div>

            {/* Notification Badge */}
            <div>
              <h4 className="font-semibold mb-4 text-zinc-700 dark:text-zinc-300">Notification Badge</h4>
              <div className="relative inline-block">
                <div className="bg-blue-600 text-white px-6 py-3 rounded-lg font-semibold">
                  Messages
                </div>
                <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs font-bold px-2 py-1 rounded-full animate-[pulse_2s_ease-in-out_infinite]">
                  3
                </span>
              </div>
            </div>

            {/* Skeleton Loader */}
            <div>
              <h4 className="font-semibold mb-4 text-zinc-700 dark:text-zinc-300">Skeleton Loader</h4>
              <div className="space-y-3">
                <div className="h-4 bg-zinc-200 dark:bg-zinc-700 rounded animate-[pulse_1.5s_ease-in-out_infinite]"></div>
                <div className="h-4 bg-zinc-200 dark:bg-zinc-700 rounded animate-[pulse_1.5s_ease-in-out_infinite]" style={{ animationDelay: '0.1s' }}></div>
                <div className="h-4 bg-zinc-200 dark:bg-zinc-700 rounded w-2/3 animate-[pulse_1.5s_ease-in-out_infinite]" style={{ animationDelay: '0.2s' }}></div>
              </div>
            </div>

            {/* Progress Bar */}
            <div>
              <h4 className="font-semibold mb-4 text-zinc-700 dark:text-zinc-300">Animated Progress Bar</h4>
              <div className="w-full bg-zinc-200 dark:bg-zinc-700 rounded-full h-4 overflow-hidden">
                <div className="h-full bg-gradient-to-r from-blue-500 to-purple-500 rounded-full animate-[progressBar_2s_ease-out_forwards]">
                  <style>{`
                    @keyframes progressBar {
                      from { width: 0%; }
                      to { width: 75%; }
                    }
                  `}</style>
                </div>
              </div>
            </div>
          </div>
        </ExampleBox>
      </section>

      <section>
        <h2 className="text-2xl font-semibold text-zinc-900 dark:text-zinc-100 mb-4">Performance Tips</h2>

        <CodeBlock
          title="Optimizing Animations"
          code={`/* ✅ GOOD - GPU accelerated properties */
@keyframes optimized {
  from {
    transform: translateX(0);    /* GPU accelerated */
    opacity: 0;                  /* GPU accelerated */
  }
  to {
    transform: translateX(100px);
    opacity: 1;
  }
}

/* ❌ BAD - Triggers layout recalculation */
@keyframes notOptimized {
  from {
    left: 0;           /* Triggers layout */
    width: 100px;      /* Triggers layout */
    margin-left: 0;    /* Triggers layout */
  }
  to {
    left: 100px;
    width: 200px;
    margin-left: 50px;
  }
}

/* Use will-change for complex animations */
.complex-animation {
  will-change: transform, opacity;
  /* Browser prepares for animation */
}

/* Remove will-change after animation */
.complex-animation.done {
  will-change: auto;
}

/* Prefer transform over position */
/* ✅ Good */ transform: translateX(100px);
/* ❌ Bad  */ left: 100px;

/* Prefer opacity over visibility */
/* ✅ Good */ opacity: 0;
/* ❌ Bad  */ visibility: hidden;`}
        />

        <InfoBox type="warning" title="Animation Performance">
          Only animate properties that are GPU-accelerated for smooth 60fps animations:
          <ul className="mt-3 space-y-1">
            <li>• ✅ <strong>transform</strong> - translate, rotate, scale, skew</li>
            <li>• ✅ <strong>opacity</strong> - fading effects</li>
            <li>• ❌ Avoid animating: width, height, top, left, margin, padding</li>
            <li>• ❌ Color animations are OK but less performant than transform/opacity</li>
          </ul>
        </InfoBox>
      </section>

      <InfoBox type="success" title="Animation Best Practices">
        <ul className="space-y-2">
          <li>✓ <strong>Use transform and opacity</strong> - GPU accelerated, 60fps performance</li>
          <li>✓ <strong>Keep animations subtle</strong> - Don't distract from content</li>
          <li>✓ <strong>Use appropriate duration</strong> - 200-500ms for UI, longer for complex effects</li>
          <li>✓ <strong>Respect prefers-reduced-motion</strong> - Disable for accessibility</li>
          <li>✓ <strong>Use animation-fill-mode: forwards</strong> - Keep final state</li>
          <li>✓ <strong>Name keyframes descriptively</strong> - fadeIn, slideUp, not anim1</li>
          <li>✓ <strong>Test on real devices</strong> - Ensure smooth performance</li>
          <li>✓ <strong>Avoid infinite animations on page load</strong> - Can be annoying</li>
          <li>✓ <strong>Use animations purposefully</strong> - Enhance UX, don't just add motion</li>
          <li>✓ <strong>Consider battery life</strong> - Constant animations drain mobile batteries</li>
        </ul>
      </InfoBox>
    </div>
  );
}
