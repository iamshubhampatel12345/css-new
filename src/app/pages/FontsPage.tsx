import { CodeBlock } from '../components/CodeBlock';
import { ExampleBox } from '../components/ExampleBox';
import { InfoBox } from '../components/InfoBox';

export function FontsPage() {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-4xl font-bold text-zinc-900 dark:text-zinc-100 mb-4">CSS Fonts</h1>
        <p className="text-lg text-zinc-600 dark:text-zinc-400">
          Control typography with font family, size, weight, style, and variant properties to create beautiful, readable text.
        </p>
      </div>

      <InfoBox type="info" title="Typography Fundamentals">
        Font properties are the foundation of web typography. They control typeface selection, text size, weight (thickness), style (italic/normal), and special variants. Good typography improves readability, establishes visual hierarchy, and reinforces your design's personality.
      </InfoBox>

      <div className="bg-gradient-to-r from-indigo-50 to-blue-50 dark:from-indigo-950/30 dark:to-blue-950/30 border border-indigo-200 dark:border-indigo-800 rounded-xl p-6">
        <h3 className="text-xl font-semibold text-indigo-900 dark:text-indigo-300 mb-3">Definition</h3>
        <p className="text-zinc-700 dark:text-zinc-300 leading-relaxed">
          <strong className="text-indigo-700 dark:text-indigo-400">CSS Font Properties</strong> control the visual appearance of text characters. 
          Font-family selects the typeface, font-size controls character height, font-weight adjusts thickness, font-style enables italics, 
          and font-variant provides special effects like small-caps. Together, these properties give you complete control over typography, 
          enabling you to create readable, accessible, and visually appealing text across all devices.
        </p>
      </div>

      {/* Font Family */}
      <section>
        <h2 className="text-2xl font-semibold text-zinc-900 dark:text-zinc-100 mb-4">Font Family</h2>
        <p className="text-zinc-700 dark:text-zinc-300 mb-4">
          The <code className="bg-zinc-200 dark:bg-zinc-700 px-2 py-1 rounded">font-family</code> property specifies which typeface to use. 
          Always provide fallbacks in case the primary font isn't available, ending with a generic family (serif, sans-serif, monospace).
        </p>

        <CodeBlock
          title="Font Family Syntax"
          code={`/* System fonts (web-safe) */
.serif {
  font-family: Georgia, 'Times New Roman', Times, serif;
}

.sans-serif {
  font-family: Arial, Helvetica, sans-serif;
}

.monospace {
  font-family: 'Courier New', Courier, monospace;
}

/* Modern system font stack */
.system {
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', 
               Roboto, Oxygen, Ubuntu, sans-serif;
}

/* Custom web fonts */
.custom {
  font-family: 'Roboto', Arial, sans-serif;
}

/* Multiple word font names need quotes */
.quoted {
  font-family: "Open Sans", sans-serif;
}

/* Generic font families (fallback) */
.generic {
  font-family: serif;        /* Fonts with serifs */
  font-family: sans-serif;   /* Clean, modern fonts */
  font-family: monospace;    /* Fixed-width fonts */
  font-family: cursive;      /* Handwriting style */
  font-family: fantasy;      /* Decorative fonts */
}`}
        />

        <ExampleBox title="Font Family Gallery">
          <div className="space-y-6">
            <div>
              <h4 className="font-semibold mb-3 text-zinc-700 dark:text-zinc-300">Serif Fonts (Traditional)</h4>
              <div className="space-y-3 bg-white dark:bg-zinc-800 p-6 rounded-lg">
                <p className="text-2xl dark:text-zinc-100" style={{ fontFamily: 'Georgia, serif' }}>
                  Georgia - Elegant serif font
                </p>
                <p className="text-2xl dark:text-zinc-100" style={{ fontFamily: '"Times New Roman", Times, serif' }}>
                  Times New Roman - Classic serif
                </p>
                <p className="text-sm text-zinc-600 dark:text-zinc-400">
                  Serifs are small lines at the ends of letters. Good for body text in print and formal designs.
                </p>
              </div>
            </div>

            <div>
              <h4 className="font-semibold mb-3 text-zinc-700 dark:text-zinc-300">Sans-Serif Fonts (Modern)</h4>
              <div className="space-y-3 bg-white dark:bg-zinc-800 p-6 rounded-lg">
                <p className="text-2xl dark:text-zinc-100" style={{ fontFamily: 'Arial, Helvetica, sans-serif' }}>
                  Arial - Clean and readable
                </p>
                <p className="text-2xl dark:text-zinc-100" style={{ fontFamily: 'Verdana, Geneva, sans-serif' }}>
                  Verdana - Designed for screens
                </p>
                <p className="text-2xl dark:text-zinc-100" style={{ fontFamily: '-apple-system, BlinkMacSystemFont, sans-serif' }}>
                  System Font - Native OS font
                </p>
                <p className="text-sm text-zinc-600 dark:text-zinc-400">
                  Sans-serif fonts have no decorative strokes. Perfect for web, modern designs, and UI elements.
                </p>
              </div>
            </div>

            <div>
              <h4 className="font-semibold mb-3 text-zinc-700 dark:text-zinc-300">Monospace Fonts (Code)</h4>
              <div className="space-y-3 bg-white dark:bg-zinc-800 p-6 rounded-lg">
                <p className="text-xl dark:text-zinc-100" style={{ fontFamily: '"Courier New", Courier, monospace' }}>
                  Courier New - Fixed-width font
                </p>
                <p className="text-xl dark:text-zinc-100" style={{ fontFamily: 'Monaco, "Lucida Console", monospace' }}>
                  Monaco - Popular for code
                </p>
                <p className="text-sm text-zinc-600 dark:text-zinc-400">
                  All characters have the same width. Essential for code, tables, and ASCII art.
                </p>
              </div>
            </div>
          </div>
        </ExampleBox>

        <InfoBox type="tip" title="Font Stack Best Practices">
          <ul className="space-y-1">
            <li>• Always provide <strong>fallback fonts</strong> in order of preference</li>
            <li>• End with a <strong>generic family</strong> (serif, sans-serif, monospace)</li>
            <li>• Use quotes for <strong>multi-word font names</strong>: "Times New Roman"</li>
            <li>• Consider using <strong>system font stacks</strong> for faster loading</li>
            <li>• Test fallbacks to ensure readable alternatives</li>
          </ul>
        </InfoBox>
      </section>

      {/* Font Size */}
      <section>
        <h2 className="text-2xl font-semibold text-zinc-900 dark:text-zinc-100 mb-4">Font Size</h2>
        <p className="text-zinc-700 dark:text-zinc-300 mb-4">
          The <code className="bg-zinc-200 dark:bg-zinc-700 px-2 py-1 rounded">font-size</code> property controls text size. 
          Use relative units (rem, em) for scalability and accessibility, or absolute units (px) for precise control.
        </p>

        <CodeBlock
          title="Font Size Units & Examples"
          code={`/* Absolute units (fixed size) */
.pixels {
  font-size: 16px;           /* Pixels - precise but not scalable */
}

/* Relative units (recommended) */
.rem {
  font-size: 1rem;           /* Relative to root (html) font size */
  font-size: 1.5rem;         /* 1.5 × root font size (usually 24px) */
}

.em {
  font-size: 1.2em;          /* Relative to parent font size */
  /* Note: em compounds with nested elements! */
}

/* Percentage */
.percent {
  font-size: 120%;           /* 120% of parent font size */
}

/* Viewport units (responsive) */
.viewport {
  font-size: 5vw;            /* 5% of viewport width */
  font-size: 3vh;            /* 3% of viewport height */
}

/* Keywords */
.keywords {
  font-size: small;          /* xx-small, x-small, small, medium, large, x-large, xx-large */
  font-size: smaller;        /* Relative to parent */
  font-size: larger;         /* Relative to parent */
}

/* Responsive font sizing */
.responsive {
  font-size: clamp(1rem, 2vw + 1rem, 3rem);
  /* min: 1rem, preferred: 2vw + 1rem, max: 3rem */
}

/* Common scale */
.h1 { font-size: 2.5rem; }   /* 40px */
.h2 { font-size: 2rem; }     /* 32px */
.h3 { font-size: 1.75rem; }  /* 28px */
.h4 { font-size: 1.5rem; }   /* 24px */
.h5 { font-size: 1.25rem; }  /* 20px */
.h6 { font-size: 1rem; }     /* 16px */
.body { font-size: 1rem; }   /* 16px */
.small { font-size: 0.875rem; } /* 14px */`}
        />

        <ExampleBox title="Font Size Demonstrations">
          <div className="space-y-8">
            <div>
              <h4 className="font-semibold mb-4 text-zinc-700 dark:text-zinc-300">Absolute Sizes (Pixels)</h4>
              <div className="space-y-2 bg-white dark:bg-zinc-800 p-6 rounded-lg">
                <p className="dark:text-zinc-100" style={{ fontSize: '12px' }}>12px - Small text</p>
                <p className="dark:text-zinc-100" style={{ fontSize: '14px' }}>14px - Small-medium text</p>
                <p className="dark:text-zinc-100" style={{ fontSize: '16px' }}>16px - Base/body text</p>
                <p className="dark:text-zinc-100" style={{ fontSize: '20px' }}>20px - Large text</p>
                <p className="dark:text-zinc-100" style={{ fontSize: '24px' }}>24px - Heading text</p>
                <p className="dark:text-zinc-100" style={{ fontSize: '32px' }}>32px - Large heading</p>
                <p className="dark:text-zinc-100" style={{ fontSize: '48px' }}>48px - Hero text</p>
              </div>
            </div>

            <div>
              <h4 className="font-semibold mb-4 text-zinc-700 dark:text-zinc-300">Relative Sizes (REM)</h4>
              <div className="space-y-2 bg-white dark:bg-zinc-800 p-6 rounded-lg">
                <p className="dark:text-zinc-100" style={{ fontSize: '0.75rem' }}>0.75rem (12px) - Small</p>
                <p className="dark:text-zinc-100" style={{ fontSize: '0.875rem' }}>0.875rem (14px) - Small-medium</p>
                <p className="dark:text-zinc-100" style={{ fontSize: '1rem' }}>1rem (16px) - Base size</p>
                <p className="dark:text-zinc-100" style={{ fontSize: '1.25rem' }}>1.25rem (20px) - Medium-large</p>
                <p className="dark:text-zinc-100" style={{ fontSize: '1.5rem' }}>1.5rem (24px) - Large</p>
                <p className="dark:text-zinc-100" style={{ fontSize: '2rem' }}>2rem (32px) - Extra large</p>
                <p className="dark:text-zinc-100" style={{ fontSize: '3rem' }}>3rem (48px) - Hero</p>
              </div>
            </div>

            <div>
              <h4 className="font-semibold mb-4 text-zinc-700 dark:text-zinc-300">Typography Scale</h4>
              <div className="space-y-3 bg-white dark:bg-zinc-800 p-6 rounded-lg">
                <h1 className="dark:text-zinc-100" style={{ fontSize: '2.5rem', fontWeight: 'bold' }}>Heading 1 (2.5rem)</h1>
                <h2 className="dark:text-zinc-100" style={{ fontSize: '2rem', fontWeight: 'bold' }}>Heading 2 (2rem)</h2>
                <h3 className="dark:text-zinc-100" style={{ fontSize: '1.75rem', fontWeight: 'bold' }}>Heading 3 (1.75rem)</h3>
                <h4 className="dark:text-zinc-100" style={{ fontSize: '1.5rem', fontWeight: 'bold' }}>Heading 4 (1.5rem)</h4>
                <h5 className="dark:text-zinc-100" style={{ fontSize: '1.25rem', fontWeight: 'bold' }}>Heading 5 (1.25rem)</h5>
                <h6 className="dark:text-zinc-100" style={{ fontSize: '1rem', fontWeight: 'bold' }}>Heading 6 (1rem)</h6>
                <p className="dark:text-zinc-300" style={{ fontSize: '1rem' }}>Body text (1rem) - Lorem ipsum dolor sit amet</p>
                <p className="dark:text-zinc-400" style={{ fontSize: '0.875rem' }}>Small text (0.875rem) - Supporting information</p>
              </div>
            </div>
          </div>
        </ExampleBox>

        <InfoBox type="warning" title="Font Size Accessibility">
          <ul className="space-y-1">
            <li>• <strong>Never use font-size below 14px</strong> for body text (accessibility issue)</li>
            <li>• <strong>Use rem instead of px</strong> - allows users to adjust text size in browser</li>
            <li>• <strong>Avoid em for font-size</strong> - compounds with nesting (1.2em × 1.2em = 1.44em)</li>
            <li>• Set base font-size on html element, use rem for everything else</li>
          </ul>
        </InfoBox>
      </section>

      {/* Font Weight */}
      <section>
        <h2 className="text-2xl font-semibold text-zinc-900 dark:text-zinc-100 mb-4">Font Weight</h2>
        <p className="text-zinc-700 dark:text-zinc-300 mb-4">
          The <code className="bg-zinc-200 dark:bg-zinc-700 px-2 py-1 rounded">font-weight</code> property controls the thickness or boldness of text. 
          Values range from 100 (thin) to 900 (black), with 400 as normal and 700 as bold.
        </p>

        <CodeBlock
          title="Font Weight Values"
          code={`/* Numeric values (100-900) */
.thin { font-weight: 100; }       /* Thin/Hairline */
.extra-light { font-weight: 200; } /* Extra Light */
.light { font-weight: 300; }       /* Light */
.normal { font-weight: 400; }      /* Normal/Regular (default) */
.medium { font-weight: 500; }      /* Medium */
.semi-bold { font-weight: 600; }   /* Semi Bold */
.bold { font-weight: 700; }        /* Bold */
.extra-bold { font-weight: 800; }  /* Extra Bold */
.black { font-weight: 900; }       /* Black/Heavy */

/* Keyword values */
.keyword-normal { font-weight: normal; }  /* Same as 400 */
.keyword-bold { font-weight: bold; }      /* Same as 700 */
.bolder { font-weight: bolder; }          /* Relative to parent */
.lighter { font-weight: lighter; }        /* Relative to parent */

/* Common use cases */
.heading {
  font-weight: 700;  /* Bold for emphasis */
}

.body {
  font-weight: 400;  /* Normal for readability */
}

.subtle {
  font-weight: 300;  /* Light for secondary text */
}

/* Note: Not all fonts support all weights! */
/* Check if your font family has the weight available */`}
        />

        <ExampleBox title="Font Weight Scale">
          <div className="space-y-6">
            <div className="bg-white dark:bg-zinc-800 p-6 rounded-lg">
              <h4 className="font-semibold mb-4 text-zinc-700 dark:text-zinc-300">Complete Weight Scale (100-900)</h4>
              <div className="space-y-2">
                {[
                  { weight: 100, name: 'Thin/Hairline' },
                  { weight: 200, name: 'Extra Light' },
                  { weight: 300, name: 'Light' },
                  { weight: 400, name: 'Normal/Regular' },
                  { weight: 500, name: 'Medium' },
                  { weight: 600, name: 'Semi Bold' },
                  { weight: 700, name: 'Bold' },
                  { weight: 800, name: 'Extra Bold' },
                  { weight: 900, name: 'Black/Heavy' }
                ].map(({ weight, name }) => (
                  <p key={weight} className="text-2xl dark:text-zinc-100" style={{ fontWeight: weight }}>
                    {weight} - {name}
                  </p>
                ))}
              </div>
            </div>

            <div className="grid md:grid-cols-3 gap-4">
              <div className="bg-blue-50 dark:bg-blue-950/30 p-6 rounded-lg border-l-4 border-blue-500">
                <p className="text-sm font-semibold mb-2 text-blue-700 dark:text-blue-400">Light Weights</p>
                <p className="text-xl dark:text-zinc-100" style={{ fontWeight: 300 }}>
                  300 - Perfect for large headings
                </p>
              </div>
              <div className="bg-green-50 dark:bg-green-950/30 p-6 rounded-lg border-l-4 border-green-500">
                <p className="text-sm font-semibold mb-2 text-green-700 dark:text-green-400">Normal Weight</p>
                <p className="text-xl dark:text-zinc-100" style={{ fontWeight: 400 }}>
                  400 - Body text default
                </p>
              </div>
              <div className="bg-purple-50 dark:bg-purple-950/30 p-6 rounded-lg border-l-4 border-purple-500">
                <p className="text-sm font-semibold mb-2 text-purple-700 dark:text-purple-400">Bold Weights</p>
                <p className="text-xl dark:text-zinc-100" style={{ fontWeight: 700 }}>
                  700 - Emphasis & headings
                </p>
              </div>
            </div>
          </div>
        </ExampleBox>
      </section>

      {/* Font Style */}
      <section>
        <h2 className="text-2xl font-semibold text-zinc-900 dark:text-zinc-100 mb-4">Font Style</h2>
        <p className="text-zinc-700 dark:text-zinc-300 mb-4">
          The <code className="bg-zinc-200 dark:bg-zinc-700 px-2 py-1 rounded">font-style</code> property specifies italic or oblique text styles, 
          commonly used for emphasis, citations, and foreign words.
        </p>

        <CodeBlock
          title="Font Style Options"
          code={`/* Font style values */
.normal {
  font-style: normal;    /* Default, upright text */
}

.italic {
  font-style: italic;    /* Cursive, slanted version (designed) */
}

.oblique {
  font-style: oblique;   /* Slanted version (algorithmically tilted) */
}

.oblique-angle {
  font-style: oblique 15deg;  /* Custom slant angle */
}

/* Common use cases */
em, cite, i {
  font-style: italic;    /* Emphasis and citations */
}

.quote {
  font-style: italic;
  color: #666;
}

.reset-italic {
  font-style: normal;    /* Remove inherited italic */
}`}
        />

        <ExampleBox title="Font Style Demonstrations">
          <div className="space-y-6 bg-white dark:bg-zinc-800 p-6 rounded-lg">
            <div>
              <p className="text-sm font-semibold mb-2 text-zinc-600 dark:text-zinc-400">font-style: normal</p>
              <p className="text-xl dark:text-zinc-100" style={{ fontStyle: 'normal' }}>
                This is normal, upright text - the default style
              </p>
            </div>

            <div>
              <p className="text-sm font-semibold mb-2 text-zinc-600 dark:text-zinc-400">font-style: italic</p>
              <p className="text-xl dark:text-zinc-100" style={{ fontStyle: 'italic' }}>
                This is italic text - designed cursive version
              </p>
            </div>

            <div>
              <p className="text-sm font-semibold mb-2 text-zinc-600 dark:text-zinc-400">font-style: oblique</p>
              <p className="text-xl dark:text-zinc-100" style={{ fontStyle: 'oblique' }}>
                This is oblique text - algorithmically slanted
              </p>
            </div>

            <div className="bg-zinc-100 dark:bg-zinc-700 p-4 rounded">
              <p className="text-sm font-semibold mb-2 text-zinc-600 dark:text-zinc-300">Practical Usage</p>
              <p className="dark:text-zinc-100">
                Use <em className="italic">italic text</em> for emphasis, <cite className="italic">citations</cite>, 
                and <span className="italic">foreign words like café or résumé</span>.
              </p>
            </div>
          </div>
        </ExampleBox>
      </section>

      {/* Font Variant */}
      <section>
        <h2 className="text-2xl font-semibold text-zinc-900 dark:text-zinc-100 mb-4">Font Variant</h2>
        <p className="text-zinc-700 dark:text-zinc-300 mb-4">
          The <code className="bg-zinc-200 dark:bg-zinc-700 px-2 py-1 rounded">font-variant</code> property enables special typographic features, 
          most commonly small-caps where lowercase letters appear as smaller uppercase letters.
        </p>

        <CodeBlock
          title="Font Variant Properties"
          code={`/* Small caps */
.small-caps {
  font-variant: small-caps;  /* Lowercase → small uppercase */
}

.normal {
  font-variant: normal;      /* Default */
}

/* Advanced variants (modern) */
.variants {
  font-variant-caps: small-caps;
  font-variant-numeric: oldstyle-nums;
  font-variant-numeric: tabular-nums;    /* Fixed-width numbers */
  font-variant-ligatures: common-ligatures;
}

/* Common use case */
.acronym {
  font-variant: small-caps;
  letter-spacing: 1px;
}`}
        />

        <ExampleBox title="Font Variant Examples">
          <div className="space-y-6 bg-white dark:bg-zinc-800 p-6 rounded-lg">
            <div>
              <p className="text-sm font-semibold mb-2 text-zinc-600 dark:text-zinc-400">Normal Text</p>
              <p className="text-2xl dark:text-zinc-100">
                The Quick Brown Fox Jumps Over the Lazy Dog
              </p>
            </div>

            <div>
              <p className="text-sm font-semibold mb-2 text-zinc-600 dark:text-zinc-400">Small-Caps (font-variant: small-caps)</p>
              <p className="text-2xl dark:text-zinc-100" style={{ fontVariant: 'small-caps' }}>
                The Quick Brown Fox Jumps Over the Lazy Dog
              </p>
            </div>

            <div className="bg-zinc-100 dark:bg-zinc-700 p-4 rounded">
              <p className="text-sm font-semibold mb-3 text-zinc-600 dark:text-zinc-300">Practical Usage</p>
              <p className="dark:text-zinc-100 mb-2">
                <span style={{ fontVariant: 'small-caps', letterSpacing: '1px' }}>css</span> stands for Cascading Style Sheets
              </p>
              <p className="dark:text-zinc-100">
                <span style={{ fontVariant: 'small-caps', letterSpacing: '1px' }}>html</span> is the markup language for web pages
              </p>
            </div>
          </div>
        </ExampleBox>
      </section>

      {/* Web Fonts */}
      <section>
        <h2 className="text-2xl font-semibold text-zinc-900 dark:text-zinc-100 mb-4">Web Fonts (Google Fonts)</h2>
        <p className="text-zinc-700 dark:text-zinc-300 mb-4">
          Web fonts allow you to use custom typefaces beyond system fonts. Google Fonts provides free, high-quality fonts that are easy to integrate.
        </p>

        <CodeBlock
          title="Using Google Fonts"
          language="html"
          code={`<!-- Step 1: Add to HTML <head> -->
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Roboto:wght@300;400;700&display=swap" rel="stylesheet">

<!-- Step 2: Use in CSS -->
<style>
  body {
    font-family: 'Roboto', Arial, sans-serif;
  }
  
  h1 {
    font-family: 'Roboto', sans-serif;
    font-weight: 700;
  }
</style>

/* Alternative: @import in CSS (slower) */
@import url('https://fonts.googleapis.com/css2?family=Roboto:wght@300;400;700&display=swap');

/* Custom font with @font-face */
@font-face {
  font-family: 'MyCustomFont';
  src: url('/fonts/my-font.woff2') format('woff2'),
       url('/fonts/my-font.woff') format('woff');
  font-weight: normal;
  font-style: normal;
  font-display: swap;  /* Show fallback while loading */
}`}
        />

        <div className="bg-blue-50 dark:bg-blue-950/30 border border-blue-200 dark:border-blue-800 rounded-lg p-6">
          <h4 className="font-semibold mb-3 text-blue-900 dark:text-blue-300">Google Fonts Resources</h4>
          <p className="text-zinc-700 dark:text-zinc-300 mb-3">
            Visit <a href="https://fonts.google.com" target="_blank" rel="noopener noreferrer" className="text-blue-600 dark:text-blue-400 underline font-semibold">fonts.google.com</a> to browse 1000+ free fonts.
          </p>
          <p className="text-sm text-zinc-600 dark:text-zinc-400">
            Popular choices: Roboto, Open Sans, Lato, Montserrat, Poppins, Inter, Playfair Display, Merriweather
          </p>
        </div>

        <InfoBox type="tip" title="Web Font Performance Tips">
          <ul className="space-y-1">
            <li>• <strong>Limit font weights</strong> - Only load weights you'll actually use (e.g., 400, 700)</li>
            <li>• <strong>Use font-display: swap</strong> - Shows fallback text while loading</li>
            <li>• <strong>Preconnect to font CDNs</strong> - Speeds up font loading</li>
            <li>• <strong>Subset fonts</strong> - Include only characters you need</li>
            <li>• <strong>Self-host critical fonts</strong> - More control and faster for frequent visitors</li>
          </ul>
        </InfoBox>
      </section>

      {/* Font Shorthand */}
      <section>
        <h2 className="text-2xl font-semibold text-zinc-900 dark:text-zinc-100 mb-4">Font Shorthand Property</h2>
        <p className="text-zinc-700 dark:text-zinc-300 mb-4">
          The <code className="bg-zinc-200 dark:bg-zinc-700 px-2 py-1 rounded">font</code> shorthand combines multiple font properties in one declaration. 
          Size and family are required; style, variant, and weight are optional.
        </p>

        <CodeBlock
          title="Font Shorthand Syntax"
          code={`/* Syntax: font-style font-variant font-weight font-size/line-height font-family */

/* Minimum (size and family required) */
.minimum {
  font: 16px Arial, sans-serif;
}

/* With line-height */
.with-lineheight {
  font: 16px/1.5 Arial, sans-serif;
  /* font-size: 16px, line-height: 1.5 */
}

/* Full shorthand */
.full {
  font: italic small-caps bold 18px/1.6 Georgia, serif;
}

/* Equivalent to: */
.longhand {
  font-style: italic;
  font-variant: small-caps;
  font-weight: bold;
  font-size: 18px;
  line-height: 1.6;
  font-family: Georgia, serif;
}

/* System font keywords */
.system {
  font: caption;     /* System caption font */
  font: icon;        /* System icon font */
  font: menu;        /* System menu font */
  font: message-box; /* System message box font */
  font: status-bar;  /* System status bar font */
}

/* ⚠️ Shorthand resets all font properties not specified! */
.danger {
  font-weight: 700;
  font: 16px Arial;  /* Resets font-weight to normal (400) */
}`}
        />

        <ExampleBox title="Font Shorthand Examples">
          <div className="space-y-6 bg-white dark:bg-zinc-800 p-6 rounded-lg">
            <div>
              <p className="text-sm font-semibold mb-2 text-zinc-600 dark:text-zinc-400">font: 20px Arial, sans-serif</p>
              <p className="dark:text-zinc-100" style={{ font: '20px Arial, sans-serif' }}>
                Minimum shorthand with size and family
              </p>
            </div>

            <div>
              <p className="text-sm font-semibold mb-2 text-zinc-600 dark:text-zinc-400">font: bold 24px/1.5 Georgia, serif</p>
              <p className="dark:text-zinc-100" style={{ font: 'bold 24px/1.5 Georgia, serif' }}>
                Bold text with line-height
              </p>
            </div>

            <div>
              <p className="text-sm font-semibold mb-2 text-zinc-600 dark:text-zinc-400">font: italic small-caps 700 22px/1.6 "Times New Roman", serif</p>
              <p className="dark:text-zinc-100" style={{ font: 'italic small-caps 700 22px/1.6 "Times New Roman", serif' }}>
                Full shorthand with all properties
              </p>
            </div>
          </div>
        </ExampleBox>

        <InfoBox type="warning" title="Shorthand Gotcha">
          Using the font shorthand <strong>resets all font properties</strong> that aren't explicitly specified. 
          If you set font-weight: 700 separately, then use font: 16px Arial, the weight will reset to normal (400).
          Use shorthand carefully or stick to individual properties.
        </InfoBox>
      </section>

      {/* Practical Examples */}
      <section>
        <h2 className="text-2xl font-semibold text-zinc-900 dark:text-zinc-100 mb-4">Practical Font Examples</h2>

        <ExampleBox title="Real-World Typography Patterns">
          <div className="space-y-8">
            {/* Headings */}
            <div>
              <h4 className="font-semibold mb-4 text-zinc-700 dark:text-zinc-300">Heading Hierarchy</h4>
              <div className="bg-white dark:bg-zinc-800 p-6 rounded-lg space-y-3">
                <h1 className="dark:text-zinc-100" style={{ fontSize: '2.5rem', fontWeight: '700', lineHeight: '1.2' }}>
                  Main Heading (2.5rem, 700)
                </h1>
                <h2 className="dark:text-zinc-100" style={{ fontSize: '2rem', fontWeight: '600', lineHeight: '1.3' }}>
                  Sub Heading (2rem, 600)
                </h2>
                <h3 className="dark:text-zinc-100" style={{ fontSize: '1.5rem', fontWeight: '600', lineHeight: '1.4' }}>
                  Section Heading (1.5rem, 600)
                </h3>
                <p className="dark:text-zinc-300" style={{ fontSize: '1rem', fontWeight: '400', lineHeight: '1.6' }}>
                  Body text (1rem, 400, line-height: 1.6) - Lorem ipsum dolor sit amet, consectetur adipiscing elit.
                </p>
              </div>
            </div>

            {/* Article */}
            <div>
              <h4 className="font-semibold mb-4 text-zinc-700 dark:text-zinc-300">Article Typography</h4>
              <article className="bg-white dark:bg-zinc-800 p-8 rounded-lg max-w-2xl">
                <h1 className="text-4xl font-bold mb-2 dark:text-zinc-100" style={{ fontFamily: 'Georgia, serif' }}>
                  The Art of Typography
                </h1>
                <p className="text-zinc-500 dark:text-zinc-400 mb-6" style={{ fontSize: '0.875rem' }}>
                  Published on March 4, 2026 • 5 min read
                </p>
                <p className="text-lg leading-relaxed mb-4 dark:text-zinc-300" style={{ fontFamily: 'Georgia, serif', lineHeight: '1.8' }}>
                  Typography is the art and technique of arranging type to make written language legible, readable, and appealing.
                </p>
                <p className="leading-relaxed dark:text-zinc-300" style={{ fontFamily: 'Georgia, serif', lineHeight: '1.7' }}>
                  Good typography establishes visual hierarchy, guides the reader's eye, and enhances the overall reading experience. 
                  It combines technical precision with artistic sensibility.
                </p>
              </article>
            </div>

            {/* UI Components */}
            <div>
              <h4 className="font-semibold mb-4 text-zinc-700 dark:text-zinc-300">UI Component Typography</h4>
              <div className="space-y-4">
                <button 
                  className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition-colors"
                  style={{ fontSize: '0.875rem', fontWeight: '600', letterSpacing: '0.5px', textTransform: 'uppercase' }}
                >
                  Primary Button
                </button>
                
                <div className="bg-blue-50 dark:bg-blue-950/30 border-l-4 border-blue-500 p-4 rounded-r">
                  <h3 className="font-semibold text-blue-900 dark:text-blue-300 mb-1" style={{ fontSize: '1rem' }}>
                    Information Alert
                  </h3>
                  <p className="text-sm text-blue-700 dark:text-blue-400" style={{ lineHeight: '1.5' }}>
                    This is an informational message with appropriate typography for readability.
                  </p>
                </div>

                <div className="flex items-center gap-2">
                  <span className="bg-green-600 text-white px-3 py-1 rounded-full text-xs font-semibold">
                    New
                  </span>
                  <span className="bg-blue-600 text-white px-3 py-1 rounded-full text-xs font-semibold">
                    Featured
                  </span>
                  <span className="bg-purple-600 text-white px-3 py-1 rounded-full text-xs font-semibold">
                    Premium
                  </span>
                </div>
              </div>
            </div>
          </div>
        </ExampleBox>
      </section>

      <InfoBox type="success" title="Font Best Practices">
        <ul className="space-y-2">
          <li>✓ <strong>Use system font stacks</strong> - Faster loading and native feel</li>
          <li>✓ <strong>Limit to 2-3 font families</strong> - Too many fonts hurt performance and design</li>
          <li>✓ <strong>Use rem for font-size</strong> - Better accessibility and scalability</li>
          <li>✓ <strong>Set base font-size on html</strong> - Usually 16px, use rem elsewhere</li>
          <li>✓ <strong>Provide font fallbacks</strong> - Always end with generic family</li>
          <li>✓ <strong>Load only needed weights</strong> - 400 (normal) and 700 (bold) usually sufficient</li>
          <li>✓ <strong>Use font-display: swap</strong> - Prevents invisible text while loading</li>
          <li>✓ <strong>Test font rendering</strong> - Fonts look different across OS and browsers</li>
        </ul>
      </InfoBox>
    </div>
  );
}
