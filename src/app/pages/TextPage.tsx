import { CodeBlock } from '../components/CodeBlock';
import { ExampleBox } from '../components/ExampleBox';
import { InfoBox } from '../components/InfoBox';

export function TextPage() {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-4xl font-bold text-zinc-900 dark:text-zinc-100 mb-4">CSS Text Properties</h1>
        <p className="text-lg text-zinc-600 dark:text-zinc-400">
          Style and format text content with alignment, decoration, transformation, spacing, shadows, and overflow properties.
        </p>
      </div>

      <InfoBox type="info" title="Text Styling Overview">
        CSS provides extensive text styling capabilities beyond just fonts and colors. Control alignment, add decorations, transform case, adjust spacing, create shadows, and handle text overflow. These properties are essential for typography and readability.
      </InfoBox>

      <div className="bg-gradient-to-r from-emerald-50 to-teal-50 dark:from-emerald-950/30 dark:to-teal-950/30 border border-emerald-200 dark:border-emerald-800 rounded-xl p-6">
        <h3 className="text-xl font-semibold text-emerald-900 dark:text-emerald-300 mb-3">Definition</h3>
        <p className="text-zinc-700 dark:text-zinc-300 leading-relaxed">
          <strong className="text-emerald-700 dark:text-emerald-400">CSS Text Properties</strong> control how text is displayed and formatted within elements. 
          These properties affect alignment (horizontal and vertical), decoration (underlines, strikethroughs), transformation (uppercase, lowercase), 
          spacing (between letters, words, and lines), shadows (for visual effects), and overflow behavior (ellipsis, clipping). 
          Combined with font properties, they provide complete typographic control.
        </p>
      </div>

      {/* Text Alignment */}
      <section>
        <h2 className="text-2xl font-semibold text-zinc-900 dark:text-zinc-100 mb-4">Text Alignment</h2>
        <p className="text-zinc-700 dark:text-zinc-300 mb-4">
          The <code className="bg-zinc-200 dark:bg-zinc-700 px-2 py-1 rounded">text-align</code> property controls the horizontal alignment of text within its container. 
          It's one of the most commonly used text properties.
        </p>

        <CodeBlock
          title="Text Alignment Options"
          code={`/* Horizontal alignment */
.left {
  text-align: left;      /* Default for LTR languages */
}

.center {
  text-align: center;    /* Center text */
}

.right {
  text-align: right;     /* Right align */
}

.justify {
  text-align: justify;   /* Spread across full width */
}

/* Special values */
.start {
  text-align: start;     /* Logical value (depends on direction) */
}

.end {
  text-align: end;       /* Logical value (depends on direction) */
}

/* Vertical alignment (for table cells) */
.vertical {
  vertical-align: top;      /* top, middle, bottom, baseline */
}`}
        />

        <ExampleBox title="Text Alignment Demonstrations">
          <div className="space-y-4">
            <div className="bg-zinc-100 dark:bg-zinc-800 p-4 rounded border-l-4 border-blue-500">
              <p className="text-left dark:text-zinc-100 font-semibold">text-align: left</p>
              <p className="text-left dark:text-zinc-300 text-sm">This text is aligned to the left edge. Default for most Western languages.</p>
            </div>

            <div className="bg-zinc-100 dark:bg-zinc-800 p-4 rounded border-l-4 border-green-500">
              <p className="text-center dark:text-zinc-100 font-semibold">text-align: center</p>
              <p className="text-center dark:text-zinc-300 text-sm">This text is centered within its container. Great for headings and standalone text.</p>
            </div>

            <div className="bg-zinc-100 dark:bg-zinc-800 p-4 rounded border-l-4 border-purple-500">
              <p className="text-right dark:text-zinc-100 font-semibold">text-align: right</p>
              <p className="text-right dark:text-zinc-300 text-sm">This text is aligned to the right edge. Useful for numbers and RTL languages.</p>
            </div>

            <div className="bg-zinc-100 dark:bg-zinc-800 p-4 rounded border-l-4 border-orange-500">
              <p className="text-justify dark:text-zinc-100 font-semibold mb-2">text-align: justify</p>
              <p className="text-justify dark:text-zinc-300 text-sm">
                Justified text spreads content across the full width by adjusting spacing between words. 
                This creates clean, aligned edges on both left and right sides, similar to newspaper columns. 
                However, it can create awkward spacing with short lines or narrow containers.
              </p>
            </div>
          </div>
        </ExampleBox>
      </section>

      {/* Text Decoration */}
      <section>
        <h2 className="text-2xl font-semibold text-zinc-900 dark:text-zinc-100 mb-4">Text Decoration</h2>
        <p className="text-zinc-700 dark:text-zinc-300 mb-4">
          The <code className="bg-zinc-200 dark:bg-zinc-700 px-2 py-1 rounded">text-decoration</code> property adds lines to text: underlines, overlines, and line-throughs. 
          You can also control the style, color, and thickness of these decorations.
        </p>

        <CodeBlock
          title="Text Decoration Properties"
          code={`/* Basic decorations */
.underline {
  text-decoration: underline;        /* Line below text */
}

.overline {
  text-decoration: overline;         /* Line above text */
}

.line-through {
  text-decoration: line-through;     /* Line through text */
}

.none {
  text-decoration: none;             /* Remove decoration (e.g., from links) */
}

/* Advanced decorations */
.styled-underline {
  text-decoration: underline wavy red;  /* style and color */
}

.custom-decoration {
  text-decoration-line: underline;
  text-decoration-style: dotted;     /* solid, double, dotted, dashed, wavy */
  text-decoration-color: #3498db;
  text-decoration-thickness: 2px;
}

/* Multiple decorations */
.multiple {
  text-decoration: underline overline;
}

/* Underline offset */
.offset-underline {
  text-decoration: underline;
  text-underline-offset: 5px;       /* Distance from text */
}`}
        />

        <ExampleBox title="Text Decoration Gallery">
          <div className="space-y-6 bg-white dark:bg-zinc-800 p-6 rounded-lg">
            <div>
              <h4 className="font-semibold mb-3 text-zinc-700 dark:text-zinc-300">Basic Decorations</h4>
              <div className="space-y-2">
                <p className="underline dark:text-zinc-100 text-lg">Underlined text</p>
                <p className="overline dark:text-zinc-100 text-lg">Overlined text</p>
                <p className="line-through dark:text-zinc-100 text-lg">Line-through text (strikethrough)</p>
                <a href="#" className="text-blue-600 dark:text-blue-400 no-underline text-lg">Link without underline (text-decoration: none)</a>
              </div>
            </div>

            <div>
              <h4 className="font-semibold mb-3 text-zinc-700 dark:text-zinc-300">Styled Decorations</h4>
              <div className="space-y-3">
                <p className="dark:text-zinc-100 text-lg" style={{ textDecoration: 'underline wavy red' }}>
                  Wavy red underline
                </p>
                <p className="dark:text-zinc-100 text-lg" style={{ textDecoration: 'underline dotted blue', textDecorationThickness: '3px' }}>
                  Dotted blue underline (thick)
                </p>
                <p className="dark:text-zinc-100 text-lg" style={{ textDecoration: 'underline double green' }}>
                  Double green underline
                </p>
                <p className="dark:text-zinc-100 text-lg" style={{ textDecoration: 'underline solid purple', textUnderlineOffset: '8px', textDecorationThickness: '2px' }}>
                  Underline with offset
                </p>
              </div>
            </div>

            <div>
              <h4 className="font-semibold mb-3 text-zinc-700 dark:text-zinc-300">Multiple Decorations</h4>
              <p className="dark:text-zinc-100 text-xl" style={{ textDecoration: 'underline overline' }}>
                Both underline and overline
              </p>
            </div>
          </div>
        </ExampleBox>
      </section>

      {/* Text Transform */}
      <section>
        <h2 className="text-2xl font-semibold text-zinc-900 dark:text-zinc-100 mb-4">Text Transformation</h2>
        <p className="text-zinc-700 dark:text-zinc-300 mb-4">
          The <code className="bg-zinc-200 dark:bg-zinc-700 px-2 py-1 rounded">text-transform</code> property changes the capitalization of text without altering the HTML content. 
          Perfect for consistent styling of headings and labels.
        </p>

        <CodeBlock
          title="Text Transform Options"
          code={`/* Transform cases */
.uppercase {
  text-transform: uppercase;    /* ALL CAPS */
}

.lowercase {
  text-transform: lowercase;    /* all lowercase */
}

.capitalize {
  text-transform: capitalize;   /* Capitalize Each Word */
}

.none {
  text-transform: none;         /* Original case */
}

/* Common use cases */
.heading {
  text-transform: uppercase;
  letter-spacing: 2px;          /* Often combined */
}

.button-text {
  text-transform: uppercase;
  font-weight: 600;
}

.title {
  text-transform: capitalize;
}`}
        />

        <ExampleBox title="Text Transform Demonstrations">
          <div className="space-y-6 bg-white dark:bg-zinc-800 p-6 rounded-lg">
            <div className="grid md:grid-cols-2 gap-4">
              <div className="bg-blue-50 dark:bg-blue-950/30 p-4 rounded border-l-4 border-blue-500">
                <p className="text-sm font-semibold mb-2 text-blue-700 dark:text-blue-400">Input: "hello world"</p>
                <p className="uppercase text-xl font-bold dark:text-zinc-100">hello world</p>
                <p className="text-xs text-zinc-600 dark:text-zinc-400 mt-1">text-transform: uppercase</p>
              </div>

              <div className="bg-green-50 dark:bg-green-950/30 p-4 rounded border-l-4 border-green-500">
                <p className="text-sm font-semibold mb-2 text-green-700 dark:text-green-400">Input: "HELLO WORLD"</p>
                <p className="lowercase text-xl font-bold dark:text-zinc-100">HELLO WORLD</p>
                <p className="text-xs text-zinc-600 dark:text-zinc-400 mt-1">text-transform: lowercase</p>
              </div>

              <div className="bg-purple-50 dark:bg-purple-950/30 p-4 rounded border-l-4 border-purple-500">
                <p className="text-sm font-semibold mb-2 text-purple-700 dark:text-purple-400">Input: "hello world css"</p>
                <p className="capitalize text-xl font-bold dark:text-zinc-100">hello world css</p>
                <p className="text-xs text-zinc-600 dark:text-zinc-400 mt-1">text-transform: capitalize</p>
              </div>

              <div className="bg-orange-50 dark:bg-orange-950/30 p-4 rounded border-l-4 border-orange-500">
                <p className="text-sm font-semibold mb-2 text-orange-700 dark:text-orange-400">Input: "Hello World"</p>
                <p className="text-xl font-bold dark:text-zinc-100" style={{ textTransform: 'none' }}>Hello World</p>
                <p className="text-xs text-zinc-600 dark:text-zinc-400 mt-1">text-transform: none (original)</p>
              </div>
            </div>

            <div>
              <h4 className="font-semibold mb-3 text-zinc-700 dark:text-zinc-300">Practical Examples</h4>
              <div className="space-y-3">
                <button className="bg-blue-600 text-white px-6 py-3 rounded-lg uppercase font-semibold tracking-wide hover:bg-blue-700 transition-colors">
                  button text
                </button>
                <h3 className="uppercase text-2xl font-bold tracking-wider dark:text-zinc-100" style={{ letterSpacing: '3px' }}>
                  section heading
                </h3>
                <p className="capitalize text-lg dark:text-zinc-100">
                  this is a capitalized title for each word
                </p>
              </div>
            </div>
          </div>
        </ExampleBox>
      </section>

      {/* Text Spacing */}
      <section>
        <h2 className="text-2xl font-semibold text-zinc-900 dark:text-zinc-100 mb-4">Text Spacing</h2>
        <p className="text-zinc-700 dark:text-zinc-300 mb-4">
          Control spacing between letters, words, and lines to improve readability and create visual effects. 
          Proper spacing is crucial for professional typography.
        </p>

        <CodeBlock
          title="Text Spacing Properties"
          code={`/* Letter spacing (tracking) */
.letter-spaced {
  letter-spacing: 2px;      /* Space between characters */
  letter-spacing: 0.1em;    /* Relative spacing */
  letter-spacing: -1px;     /* Negative allowed */
}

/* Word spacing */
.word-spaced {
  word-spacing: 5px;        /* Space between words */
  word-spacing: 0.2em;
}

/* Line height (leading) */
.line-height {
  line-height: 1.6;         /* Unitless (recommended) */
  line-height: 24px;        /* Fixed height */
  line-height: 150%;        /* Percentage */
}

/* Text indent (first line) */
.indented {
  text-indent: 30px;        /* Indent first line */
  text-indent: 2em;
  text-indent: -20px;       /* Negative (hanging indent) */
}

/* White space control */
.preserve {
  white-space: pre;         /* Preserve whitespace */
  white-space: nowrap;      /* No line breaks */
  white-space: pre-wrap;    /* Preserve, but wrap */
}

/* Combining for typography */
.beautiful-text {
  line-height: 1.8;
  letter-spacing: 0.3px;
  word-spacing: 2px;
}`}
        />

        <ExampleBox title="Text Spacing Demonstrations">
          <div className="space-y-8">
            <div>
              <h4 className="font-semibold mb-4 text-zinc-700 dark:text-zinc-300">Letter Spacing (Tracking)</h4>
              <div className="space-y-3 bg-white dark:bg-zinc-800 p-4 rounded">
                <p className="dark:text-zinc-100" style={{ letterSpacing: '-1px' }}>
                  Tight spacing (letter-spacing: -1px)
                </p>
                <p className="dark:text-zinc-100" style={{ letterSpacing: '0' }}>
                  Normal spacing (letter-spacing: 0)
                </p>
                <p className="dark:text-zinc-100" style={{ letterSpacing: '2px' }}>
                  Wide spacing (letter-spacing: 2px)
                </p>
                <p className="dark:text-zinc-100 text-2xl font-bold uppercase" style={{ letterSpacing: '5px' }}>
                  Very Wide (letter-spacing: 5px)
                </p>
              </div>
            </div>

            <div>
              <h4 className="font-semibold mb-4 text-zinc-700 dark:text-zinc-300">Word Spacing</h4>
              <div className="space-y-3 bg-white dark:bg-zinc-800 p-4 rounded">
                <p className="dark:text-zinc-100">
                  Normal word spacing looks like this
                </p>
                <p className="dark:text-zinc-100" style={{ wordSpacing: '10px' }}>
                  Increased word spacing looks like this
                </p>
                <p className="dark:text-zinc-100" style={{ wordSpacing: '20px' }}>
                  Much wider word spacing looks like this
                </p>
              </div>
            </div>

            <div>
              <h4 className="font-semibold mb-4 text-zinc-700 dark:text-zinc-300">Line Height (Leading)</h4>
              <div className="grid md:grid-cols-3 gap-4">
                <div className="bg-red-50 dark:bg-red-950/30 p-4 rounded">
                  <p className="text-sm font-semibold mb-2 text-red-700 dark:text-red-400">Tight (1.2)</p>
                  <p className="dark:text-zinc-100 text-sm" style={{ lineHeight: '1.2' }}>
                    This paragraph has tight line spacing. The lines are close together, which can make long text harder to read.
                  </p>
                </div>
                <div className="bg-green-50 dark:bg-green-950/30 p-4 rounded">
                  <p className="text-sm font-semibold mb-2 text-green-700 dark:text-green-400">Normal (1.6)</p>
                  <p className="dark:text-zinc-100 text-sm" style={{ lineHeight: '1.6' }}>
                    This paragraph has normal line spacing. It's comfortable to read and is recommended for body text.
                  </p>
                </div>
                <div className="bg-blue-50 dark:bg-blue-950/30 p-4 rounded">
                  <p className="text-sm font-semibold mb-2 text-blue-700 dark:text-blue-400">Loose (2.0)</p>
                  <p className="dark:text-zinc-100 text-sm" style={{ lineHeight: '2.0' }}>
                    This paragraph has loose line spacing. Lines are far apart, creating an airy, spacious feel.
                  </p>
                </div>
              </div>
            </div>

            <div>
              <h4 className="font-semibold mb-4 text-zinc-700 dark:text-zinc-300">Text Indent</h4>
              <div className="space-y-4 bg-white dark:bg-zinc-800 p-4 rounded">
                <div>
                  <p className="text-sm font-semibold mb-2 text-zinc-600 dark:text-zinc-400">Standard Indent (30px)</p>
                  <p className="dark:text-zinc-100" style={{ textIndent: '30px' }}>
                    This paragraph has a first-line indent of 30 pixels. This is commonly used in books and articles to indicate new paragraphs. 
                    Subsequent lines are not indented, only the first line.
                  </p>
                </div>
                <div>
                  <p className="text-sm font-semibold mb-2 text-zinc-600 dark:text-zinc-400">Hanging Indent (-20px with padding)</p>
                  <p className="dark:text-zinc-100 pl-5" style={{ textIndent: '-20px' }}>
                    This paragraph has a hanging indent where the first line sticks out to the left. 
                    Commonly used for bullet points and bibliographies.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </ExampleBox>

        <InfoBox type="tip" title="Line Height Best Practice">
          <ul className="space-y-1">
            <li>• Use <strong>unitless values</strong> for line-height (e.g., 1.6 instead of 24px)</li>
            <li>• Unitless values scale proportionally with font size</li>
            <li>• Recommended: 1.4-1.6 for body text, 1.2-1.3 for headings</li>
            <li>• Larger line-height improves readability for long-form content</li>
          </ul>
        </InfoBox>
      </section>

      {/* Text Shadow */}
      <section>
        <h2 className="text-2xl font-semibold text-zinc-900 dark:text-zinc-100 mb-4">Text Shadow</h2>
        <p className="text-zinc-700 dark:text-zinc-300 mb-4">
          The <code className="bg-zinc-200 dark:bg-zinc-700 px-2 py-1 rounded">text-shadow</code> property adds shadow effects to text. 
          You can create subtle depth, dramatic effects, or glowing text with multiple shadows.
        </p>

        <CodeBlock
          title="Text Shadow Syntax"
          code={`/* Syntax: offset-x offset-y blur-radius color */
.simple-shadow {
  text-shadow: 2px 2px 4px rgba(0, 0, 0, 0.5);
  /* x: 2px right, y: 2px down, blur: 4px, color: semi-transparent black */
}

/* No blur */
.sharp-shadow {
  text-shadow: 3px 3px 0 #000;
}

/* Glow effect */
.glow {
  text-shadow: 0 0 10px #fff, 0 0 20px #3498db, 0 0 30px #3498db;
}

/* Multiple shadows */
.layered {
  text-shadow: 
    2px 2px 0 #000,
    4px 4px 0 #666,
    6px 6px 0 #999;
}

/* Outline effect */
.outline {
  text-shadow:
    -1px -1px 0 #000,
    1px -1px 0 #000,
    -1px 1px 0 #000,
    1px 1px 0 #000;
}

/* 3D effect */
.three-d {
  text-shadow:
    1px 1px 0 #ccc,
    2px 2px 0 #ccc,
    3px 3px 0 #ccc,
    4px 4px 0 #ccc,
    5px 5px 0 #ccc,
    6px 6px 10px rgba(0, 0, 0, 0.4);
}`}
        />

        <ExampleBox title="Text Shadow Gallery">
          <div className="space-y-8 bg-gradient-to-br from-zinc-900 to-zinc-800 p-8 rounded-lg">
            <div>
              <p className="text-sm font-semibold mb-4 text-zinc-400">Subtle Shadow</p>
              <h3 className="text-4xl text-white font-bold" style={{ textShadow: '2px 2px 4px rgba(0,0,0,0.8)' }}>
                Elegant Shadow
              </h3>
            </div>

            <div>
              <p className="text-sm font-semibold mb-4 text-zinc-400">Sharp Shadow (No Blur)</p>
              <h3 className="text-4xl text-white font-bold" style={{ textShadow: '4px 4px 0 #3498db' }}>
                Sharp & Bold
              </h3>
            </div>

            <div>
              <p className="text-sm font-semibold mb-4 text-zinc-400">Glowing Text</p>
              <h3 className="text-4xl text-white font-bold" style={{ textShadow: '0 0 10px #fff, 0 0 20px #3498db, 0 0 30px #3498db, 0 0 40px #3498db' }}>
                Neon Glow
              </h3>
            </div>

            <div>
              <p className="text-sm font-semibold mb-4 text-zinc-400">Multiple Layered Shadows</p>
              <h3 className="text-4xl text-white font-bold" style={{ textShadow: '3px 3px 0 #e74c3c, 6px 6px 0 #f39c12, 9px 9px 0 #f1c40f' }}>
                Layered Effect
              </h3>
            </div>

            <div>
              <p className="text-sm font-semibold mb-4 text-zinc-400">3D Text</p>
              <h3 className="text-5xl font-bold" style={{ 
                color: '#e74c3c',
                textShadow: '1px 1px 0 #c0392b, 2px 2px 0 #c0392b, 3px 3px 0 #c0392b, 4px 4px 0 #c0392b, 5px 5px 0 #c0392b, 6px 6px 10px rgba(0,0,0,0.6)'
              }}>
                3D TEXT
              </h3>
            </div>

            <div>
              <p className="text-sm font-semibold mb-4 text-zinc-400">Text Outline</p>
              <h3 className="text-4xl font-bold" style={{ 
                color: '#fff',
                textShadow: '-2px -2px 0 #000, 2px -2px 0 #000, -2px 2px 0 #000, 2px 2px 0 #000'
              }}>
                Outlined Text
              </h3>
            </div>

            <div>
              <p className="text-sm font-semibold mb-4 text-zinc-400">Colorful Glow</p>
              <h3 className="text-4xl text-white font-bold" style={{ textShadow: '0 0 5px #fff, 0 0 10px #ff00de, 0 0 20px #ff00de, 0 0 30px #ff00de' }}>
                Vibrant Glow
              </h3>
            </div>
          </div>
        </ExampleBox>
      </section>

      {/* Text Overflow */}
      <section>
        <h2 className="text-2xl font-semibold text-zinc-900 dark:text-zinc-100 mb-4">Text Overflow & White Space</h2>
        <p className="text-zinc-700 dark:text-zinc-300 mb-4">
          Control how text behaves when it doesn't fit in its container. 
          Use <code className="bg-zinc-200 dark:bg-zinc-700 px-2 py-1 rounded">text-overflow</code>, 
          <code className="bg-zinc-200 dark:bg-zinc-700 px-2 py-1 rounded mx-1">overflow</code>, and 
          <code className="bg-zinc-200 dark:bg-zinc-700 px-2 py-1 rounded mx-1">white-space</code> together.
        </p>

        <CodeBlock
          title="Text Overflow Properties"
          code={`/* Ellipsis (...) for overflow text */
.ellipsis {
  white-space: nowrap;       /* Prevent wrapping */
  overflow: hidden;          /* Hide overflow */
  text-overflow: ellipsis;   /* Show ... */
}

/* Line clamp (multi-line ellipsis) */
.line-clamp-2 {
  display: -webkit-box;
  -webkit-line-clamp: 2;     /* Number of lines */
  -webkit-box-orient: vertical;
  overflow: hidden;
}

/* White space control */
.preserve {
  white-space: pre;          /* Preserve whitespace & newlines */
}

.nowrap {
  white-space: nowrap;       /* No line breaks */
}

.pre-wrap {
  white-space: pre-wrap;     /* Preserve whitespace, allow wrapping */
}

.pre-line {
  white-space: pre-line;     /* Preserve newlines only */
}

/* Word breaking */
.break-word {
  word-break: break-word;    /* Break long words */
  overflow-wrap: break-word; /* Alternative property */
}

.break-all {
  word-break: break-all;     /* Break anywhere */
}`}
        />

        <ExampleBox title="Text Overflow Demonstrations">
          <div className="space-y-6">
            <div>
              <h4 className="font-semibold mb-3 text-zinc-700 dark:text-zinc-300">Single-Line Ellipsis</h4>
              <div className="bg-white dark:bg-zinc-800 border border-zinc-300 dark:border-zinc-600 rounded p-4" style={{ maxWidth: '300px' }}>
                <p className="font-semibold mb-2 dark:text-zinc-100">Normal (wraps):</p>
                <p className="dark:text-zinc-300 mb-4">
                  This is a very long text that will wrap to multiple lines normally
                </p>
                <p className="font-semibold mb-2 dark:text-zinc-100">With Ellipsis:</p>
                <p className="dark:text-zinc-300 whitespace-nowrap overflow-hidden text-ellipsis">
                  This is a very long text that will show ellipsis when it overflows
                </p>
              </div>
            </div>

            <div>
              <h4 className="font-semibold mb-3 text-zinc-700 dark:text-zinc-300">Multi-Line Clamp (2 lines)</h4>
              <div className="bg-white dark:bg-zinc-800 border border-zinc-300 dark:border-zinc-600 rounded p-4" style={{ maxWidth: '400px' }}>
                <p 
                  className="dark:text-zinc-300"
                  style={{
                    display: '-webkit-box',
                    WebkitLineClamp: 2,
                    WebkitBoxOrient: 'vertical',
                    overflow: 'hidden'
                  }}
                >
                  This is a longer paragraph that demonstrates multi-line text clamping. 
                  The text will be truncated after two lines with an ellipsis. 
                  Any additional content beyond the second line will be hidden completely.
                  You won't see this part of the text.
                </p>
              </div>
            </div>

            <div>
              <h4 className="font-semibold mb-3 text-zinc-700 dark:text-zinc-300">White Space Options</h4>
              <div className="grid md:grid-cols-2 gap-4">
                <div className="bg-zinc-100 dark:bg-zinc-800 p-4 rounded">
                  <p className="text-sm font-semibold mb-2 text-zinc-600 dark:text-zinc-400">white-space: nowrap</p>
                  <p className="dark:text-zinc-300 whitespace-nowrap overflow-auto text-sm">
                    This text will not wrap to a new line no matter how long it gets
                  </p>
                </div>
                <div className="bg-zinc-100 dark:bg-zinc-800 p-4 rounded">
                  <p className="text-sm font-semibold mb-2 text-zinc-600 dark:text-zinc-400">white-space: pre-wrap</p>
                  <p className="dark:text-zinc-300 whitespace-pre-wrap text-sm">This   text    preserves    spaces
and newlines
but still wraps</p>
                </div>
              </div>
            </div>

            <div>
              <h4 className="font-semibold mb-3 text-zinc-700 dark:text-zinc-300">Word Breaking</h4>
              <div className="grid md:grid-cols-2 gap-4">
                <div className="bg-white dark:bg-zinc-800 border border-zinc-300 dark:border-zinc-600 rounded p-4" style={{ maxWidth: '200px' }}>
                  <p className="text-sm font-semibold mb-2 text-zinc-600 dark:text-zinc-400">Normal (overflow)</p>
                  <p className="dark:text-zinc-300 text-sm">
                    Supercalifragilisticexpialidocious
                  </p>
                </div>
                <div className="bg-white dark:bg-zinc-800 border border-zinc-300 dark:border-zinc-600 rounded p-4" style={{ maxWidth: '200px' }}>
                  <p className="text-sm font-semibold mb-2 text-zinc-600 dark:text-zinc-400">word-break: break-word</p>
                  <p className="dark:text-zinc-300 text-sm break-words">
                    Supercalifragilisticexpialidocious
                  </p>
                </div>
              </div>
            </div>
          </div>
        </ExampleBox>
      </section>

      {/* Practical Examples */}
      <section>
        <h2 className="text-2xl font-semibold text-zinc-900 dark:text-zinc-100 mb-4">Practical Text Styling Examples</h2>

        <ExampleBox title="Real-World Text Patterns">
          <div className="space-y-8">
            {/* Article Heading */}
            <div>
              <h4 className="font-semibold mb-4 text-zinc-700 dark:text-zinc-300">Article Heading</h4>
              <div className="bg-white dark:bg-zinc-800 p-6 rounded-lg border border-zinc-200 dark:border-zinc-700">
                <h2 className="text-3xl font-bold mb-2 uppercase tracking-wide dark:text-zinc-100" style={{ letterSpacing: '2px' }}>
                  Article Title
                </h2>
                <p className="text-zinc-500 dark:text-zinc-400 text-sm">
                  By Author Name • March 4, 2026
                </p>
              </div>
            </div>

            {/* Card Title with Ellipsis */}
            <div>
              <h4 className="font-semibold mb-4 text-zinc-700 dark:text-zinc-300">Card with Text Overflow</h4>
              <div className="bg-white dark:bg-zinc-800 rounded-lg shadow-md overflow-hidden" style={{ maxWidth: '300px' }}>
                <div className="p-6">
                  <h3 className="font-semibold text-lg mb-2 whitespace-nowrap overflow-hidden text-ellipsis dark:text-zinc-100">
                    This is a very long card title that gets truncated
                  </h3>
                  <p 
                    className="text-sm text-zinc-600 dark:text-zinc-400"
                    style={{
                      display: '-webkit-box',
                      WebkitLineClamp: 3,
                      WebkitBoxOrient: 'vertical',
                      overflow: 'hidden'
                    }}
                  >
                    This is the card description that will be clamped to three lines maximum. 
                    Any text beyond three lines will be hidden with an ellipsis. 
                    This helps maintain consistent card heights in a grid layout.
                  </p>
                </div>
              </div>
            </div>

            {/* Quote Block */}
            <div>
              <h4 className="font-semibold mb-4 text-zinc-700 dark:text-zinc-300">Styled Quote</h4>
              <blockquote className="border-l-4 border-blue-500 pl-6 py-4 bg-blue-50 dark:bg-blue-950/30 rounded-r">
                <p className="text-xl italic dark:text-zinc-100" style={{ lineHeight: '1.8', letterSpacing: '0.3px' }}>
                  "Typography is the craft of endowing human language with a durable visual form."
                </p>
                <p className="text-sm text-zinc-600 dark:text-zinc-400 mt-3">— Robert Bringhurst</p>
              </blockquote>
            </div>

            {/* Button Group */}
            <div>
              <h4 className="font-semibold mb-4 text-zinc-700 dark:text-zinc-300">Buttons with Text Transform</h4>
              <div className="flex flex-wrap gap-3">
                <button className="bg-blue-600 text-white px-6 py-3 rounded-lg uppercase font-semibold tracking-wide hover:bg-blue-700 transition-colors text-sm">
                  Primary Action
                </button>
                <button className="border-2 border-blue-600 text-blue-600 dark:text-blue-400 dark:border-blue-400 px-6 py-3 rounded-lg uppercase font-semibold tracking-wide hover:bg-blue-50 dark:hover:bg-blue-950/20 transition-colors text-sm">
                  Secondary
                </button>
              </div>
            </div>
          </div>
        </ExampleBox>
      </section>

      <InfoBox type="success" title="Text Styling Best Practices">
        <ul className="space-y-2">
          <li>✓ <strong>Use text-align: center for headings</strong> - Creates visual focus</li>
          <li>✓ <strong>Remove link underlines sparingly</strong> - Underlines aid usability</li>
          <li>✓ <strong>Combine uppercase with letter-spacing</strong> - Improves readability</li>
          <li>✓ <strong>Use line-height: 1.5-1.8 for body text</strong> - Enhances readability</li>
          <li>✓ <strong>Apply text-overflow: ellipsis for long titles</strong> - Prevents layout breaking</li>
          <li>✓ <strong>Use subtle text-shadows</strong> - Heavy shadows reduce readability</li>
          <li>✓ <strong>Be consistent with text-transform</strong> - Don't mix cases randomly</li>
          <li>✓ <strong>Test text-overflow on mobile</strong> - Ensure content is accessible</li>
        </ul>
      </InfoBox>
    </div>
  );
}
