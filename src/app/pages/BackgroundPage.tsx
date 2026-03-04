import { CodeBlock } from '../components/CodeBlock';
import { ExampleBox } from '../components/ExampleBox';
import { InfoBox } from '../components/InfoBox';

export function BackgroundPage() {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-4xl font-bold text-zinc-900 dark:text-zinc-100 mb-4">CSS Background</h1>
        <p className="text-lg text-zinc-600 dark:text-zinc-400">
          Master background properties to create beautiful and engaging designs with colors, images, and gradients.
        </p>
      </div>

      <InfoBox type="info" title="Background Properties Overview">
        CSS background properties allow you to control the background of elements including colors, images, gradients, position, size, and repeat patterns. These properties are essential for creating visually appealing web designs.
      </InfoBox>

      <div className="bg-gradient-to-r from-purple-50 to-pink-50 dark:from-purple-950/30 dark:to-pink-950/30 border border-purple-200 dark:border-purple-800 rounded-xl p-6">
        <h3 className="text-xl font-semibold text-purple-900 dark:text-purple-300 mb-3">Definition</h3>
        <p className="text-zinc-700 dark:text-zinc-300 leading-relaxed">
          <strong className="text-purple-700 dark:text-purple-400">Background properties</strong> control the visual appearance behind an element's content. 
          You can use solid colors, images, gradients, or combinations to create stunning visual effects. All background properties are 
          <strong> non-inherited</strong>, meaning they don't cascade to child elements.
        </p>
      </div>

      {/* Background Color */}
      <section>
        <h2 className="text-2xl font-semibold text-zinc-900 dark:text-zinc-100 mb-4">Background Color</h2>
        <p className="text-zinc-700 dark:text-zinc-300 mb-4">
          The <code className="bg-zinc-200 dark:bg-zinc-700 px-2 py-1 rounded">background-color</code> property sets the background color of an element. It accepts color names, hex codes, RGB, RGBA, HSL, and HSLA values.
        </p>

        <CodeBlock
          title="Background Color Examples"
          code={`.box {\n  background-color: #3498db;\n}\n\n.transparent {\n  background-color: transparent;\n}\n\n.with-opacity {\n  background-color: rgba(52, 152, 219, 0.5);\n}\n\n.gradient-background {\n  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);\n}`}
        />

        <ExampleBox title="Background Color Demonstrations">
          <div className="grid md:grid-cols-3 gap-4">
            <div className="h-24 rounded-lg flex items-center justify-center text-white font-semibold shadow-lg" style={{ backgroundColor: '#3498db' }}>
              Solid Color
            </div>
            <div className="h-24 rounded-lg flex items-center justify-center border-2 border-zinc-300 dark:border-zinc-600 font-semibold dark:text-zinc-300" style={{ backgroundColor: 'transparent' }}>
              Transparent
            </div>
            <div className="h-24 rounded-lg flex items-center justify-center text-white font-semibold shadow-lg" style={{ backgroundColor: 'rgba(52, 152, 219, 0.5)' }}>
              With Opacity (50%)
            </div>
          </div>
        </ExampleBox>
      </section>

      {/* Background Image */}
      <section>
        <h2 className="text-2xl font-semibold text-zinc-900 dark:text-zinc-100 mb-4">Background Image</h2>
        <p className="text-zinc-700 dark:text-zinc-300 mb-4">
          The <code className="bg-zinc-200 dark:bg-zinc-700 px-2 py-1 rounded">background-image</code> property sets one or more background images for an element. It accepts URLs to images, gradients, and other CSS functions.
        </p>

        <CodeBlock
          title="Background Image Examples"
          code={`.hero {\n  background-image: url('hero-image.jpg');\n}\n\n.gradient {\n  background-image: linear-gradient(to right, #3498db, #2ecc71);\n}\n\n.multiple {\n  background-image: \n    url('pattern.png'),\n    linear-gradient(rgba(0,0,0,0.3), rgba(0,0,0,0.3));\n}`}
        />

        <ExampleBox title="Background Image Demonstrations">
          <div className="space-y-4">
            <div className="h-32 rounded-lg flex items-center justify-center text-white font-semibold text-xl" style={{ backgroundImage: 'linear-gradient(to right, #3498db, #2ecc71)' }}>
              Linear Gradient
            </div>
            <div className="h-32 rounded-lg flex items-center justify-center text-white font-semibold text-xl" style={{ backgroundImage: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)' }}>
              Diagonal Gradient
            </div>
            <div className="h-32 rounded-lg flex items-center justify-center text-white font-semibold text-xl" style={{ backgroundImage: 'radial-gradient(circle, #f093fb 0%, #f5576c 100%)' }}>
              Radial Gradient
            </div>
          </div>
        </ExampleBox>
      </section>

      {/* Background Repeat */}
      <section>
        <h2 className="text-2xl font-semibold text-zinc-900 dark:text-zinc-100 mb-4">Background Repeat</h2>
        <p className="text-zinc-700 dark:text-zinc-300 mb-4">
          The <code className="bg-zinc-200 dark:bg-zinc-700 px-2 py-1 rounded">background-repeat</code> property controls how background images are repeated. It can be set to repeat in both directions, horizontally, vertically, or not at all.
        </p>

        <CodeBlock
          title="Background Repeat Examples"
          code={`.repeat {\n  background-repeat: repeat;        /* Default - repeats both directions */\n}\n\n.no-repeat {\n  background-repeat: no-repeat;     /* Shows once */\n}\n\n.repeat-x {\n  background-repeat: repeat-x;      /* Repeats horizontally */\n}\n\n.repeat-y {\n  background-repeat: repeat-y;      /* Repeats vertically */\n}\n\n.space {\n  background-repeat: space;         /* Repeats with spacing */\n}\n\n.round {\n  background-repeat: round;         /* Repeats and scales to fit */\n}`}
        />

        <ExampleBox title="Background Repeat Demonstrations">
          <div className="grid md:grid-cols-2 gap-4">
            {[
              { name: 'no-repeat', value: 'no-repeat' },
              { name: 'repeat-x', value: 'repeat-x' },
              { name: 'repeat-y', value: 'repeat-y' },
              { name: 'repeat', value: 'repeat' },
            ].map(({ name, value }) => (
              <div key={name} className="border border-zinc-300 dark:border-zinc-600 rounded-lg overflow-hidden">
                <div className="bg-zinc-100 px-3 py-2 text-sm font-medium">{name}</div>
                <div 
                  className="h-40" 
                  style={{ 
                    backgroundImage: 'radial-gradient(circle, #3498db 2px, transparent 2px)',
                    backgroundSize: '20px 20px',
                    backgroundRepeat: value,
                    backgroundPosition: 'top left'
                  }}
                />
              </div>
            ))}
          </div>
        </ExampleBox>
      </section>

      {/* Background Position */}
      <section>
        <h2 className="text-2xl font-semibold text-zinc-900 dark:text-zinc-100 mb-4">Background Position</h2>
        <p className="text-zinc-700 dark:text-zinc-300 mb-4">
          The <code className="bg-zinc-200 dark:bg-zinc-700 px-2 py-1 rounded">background-position</code> property sets the starting position of a background image. It can be specified using keywords, percentages, or pixel values.
        </p>

        <CodeBlock
          title="Background Position Examples"
          code={`.top-left {\n  background-position: top left;\n  background-position: 0% 0%;        /* Same as above */\n}\n\n.center {\n  background-position: center;\n  background-position: 50% 50%;      /* Same as above */\n}\n\n.bottom-right {\n  background-position: bottom right;\n  background-position: 100% 100%;    /* Same as above */\n}\n\n.custom {\n  background-position: 20px 50px;    /* 20px from left, 50px from top */\n}`}
        />

        <ExampleBox title="Background Position Demonstrations">
          <div className="grid grid-cols-3 gap-3">
            {[
              { name: 'top left', value: 'top left' },
              { name: 'top center', value: 'top center' },
              { name: 'top right', value: 'top right' },
              { name: 'center left', value: 'center left' },
              { name: 'center', value: 'center' },
              { name: 'center right', value: 'center right' },
              { name: 'bottom left', value: 'bottom left' },
              { name: 'bottom center', value: 'bottom center' },
              { name: 'bottom right', value: 'bottom right' },
            ].map(({ name, value }) => (
              <div key={name} className="border border-zinc-300 dark:border-zinc-600 rounded overflow-hidden">
                <div className="bg-zinc-100 px-2 py-1 text-xs font-medium text-center">{name}</div>
                <div 
                  className="h-24 bg-zinc-50" 
                  style={{ 
                    backgroundImage: 'radial-gradient(circle, #3498db 8px, #2ecc71 8px, #2ecc71 12px, transparent 12px)',
                    backgroundRepeat: 'no-repeat',
                    backgroundPosition: value
                  }}
                />
              </div>
            ))}
          </div>
        </ExampleBox>
      </section>

      {/* Background Size */}
      <section>
        <h2 className="text-2xl font-semibold text-zinc-900 dark:text-zinc-100 mb-4">Background Size</h2>
        <p className="text-zinc-700 dark:text-zinc-300 mb-4">
          The <code className="bg-zinc-200 dark:bg-zinc-700 px-2 py-1 rounded">background-size</code> property specifies the size of background images. It can be set to auto, cover, contain, or specific dimensions.
        </p>

        <CodeBlock
          title="Background Size Examples"
          code={`.auto {\n  background-size: auto;            /* Original size */\n}\n\n.cover {\n  background-size: cover;           /* Cover entire area, may crop */\n}\n\n.contain {\n  background-size: contain;         /* Fit inside area, may show gaps */\n}\n\n.custom {\n  background-size: 50% 50%;         /* Width and height */\n  background-size: 200px 100px;     /* Specific dimensions */\n}`}
        />

        <ExampleBox title="Background Size Demonstrations">
          <div className="grid md:grid-cols-3 gap-4">
            {[
              { name: 'auto', value: 'auto' },
              { name: 'cover', value: 'cover' },
              { name: 'contain', value: 'contain' },
            ].map(({ name, value }) => (
              <div key={name} className="text-center">
                <div 
                  className="h-40 rounded-lg border border-zinc-300 dark:border-zinc-600 mb-2" 
                  style={{ 
                    backgroundImage: 'linear-gradient(45deg, #3498db 25%, transparent 25%, transparent 75%, #3498db 75%, #3498db), linear-gradient(45deg, #3498db 25%, transparent 25%, transparent 75%, #3498db 75%, #3498db)',
                    backgroundSize: value === 'auto' ? '20px 20px' : value,
                    backgroundPosition: '0 0, 10px 10px',
                    backgroundColor: '#ecf0f1'
                  }}
                />
                <p className="text-sm font-medium">{name}</p>
              </div>
            ))}
          </div>
        </ExampleBox>
      </section>

      {/* Background Attachment */}
      <section>
        <h2 className="text-2xl font-semibold text-zinc-900 dark:text-zinc-100 mb-4">Background Attachment</h2>
        <p className="text-zinc-700 dark:text-zinc-300 mb-4">
          The <code className="bg-zinc-200 dark:bg-zinc-700 px-2 py-1 rounded">background-attachment</code> property determines whether a background image scrolls with the page or stays fixed. It can be set to scroll, fixed, or local.
        </p>

        <CodeBlock
          title="Background Attachment Examples"
          code={`.scroll {\n  background-attachment: scroll;    /* Default - scrolls with element */\n}\n\n.fixed {\n  background-attachment: fixed;     /* Fixed relative to viewport */\n}\n\n.local {\n  background-attachment: local;     /* Scrolls with element's content */\n}\n\n/* Parallax effect */\n.parallax {\n  background-image: url('bg.jpg');\n  background-attachment: fixed;\n  background-position: center;\n  background-size: cover;\n}`}
        />

        <ExampleBox title="Background Attachment Demonstrations">
          <div className="space-y-4">
            <div className="h-32 overflow-y-scroll border border-zinc-300 dark:border-zinc-600 rounded-lg" style={{ backgroundImage: 'linear-gradient(to bottom, #3498db, #2ecc71)', backgroundAttachment: 'scroll' }}>
              <div className="h-64 p-4 text-white">
                <p className="font-semibold mb-2">background-attachment: scroll</p>
                <p className="text-sm">Scroll this box. The background scrolls with the content.</p>
              </div>
            </div>
            <div className="h-32 overflow-y-scroll border border-zinc-300 dark:border-zinc-600 rounded-lg relative" style={{ backgroundColor: '#ecf0f1' }}>
              <div className="absolute inset-0" style={{ backgroundImage: 'linear-gradient(to bottom, #3498db, #2ecc71)', backgroundAttachment: 'local' }} />
              <div className="relative h-64 p-4 text-white">
                <p className="font-semibold mb-2">background-attachment: local</p>
                <p className="text-sm">Scroll this box. The background stays fixed to the content.</p>
              </div>
            </div>
          </div>
        </ExampleBox>
      </section>

      {/* Multiple Backgrounds */}
      <section>
        <h2 className="text-2xl font-semibold text-zinc-900 dark:text-zinc-100 mb-4">Multiple Backgrounds</h2>
        <p className="text-zinc-700 dark:text-zinc-300 mb-4">
          CSS allows you to add multiple background images to an element, separated by commas. Each background can have its own properties for position, size, repeat, and attachment.
        </p>

        <CodeBlock
          title="Multiple Backgrounds Examples"
          code={`.multi-bg {\n  background-image:\n    url('pattern.png'),\n    linear-gradient(to bottom, rgba(0,0,0,0.3), rgba(0,0,0,0.7)),\n    url('photo.jpg');\n  background-position:\n    top left,\n    center,\n    center;\n  background-repeat:\n    repeat,\n    no-repeat,\n    no-repeat;\n  background-size:\n    50px 50px,\n    cover,\n    cover;\n}\n\n/* Shorthand for multiple backgrounds */\n.layered {\n  background:\n    url('top.png') top left / 100px 100px no-repeat,\n    linear-gradient(45deg, #3498db, #2ecc71);\n}`}
        />

        <ExampleBox title="Multiple Backgrounds Demonstrations">
          <div className="space-y-4">
            <div 
              className="h-48 rounded-lg flex items-center justify-center text-white text-xl font-semibold"
              style={{
                backgroundImage: 'linear-gradient(135deg, rgba(52,152,219,0.9), rgba(46,204,113,0.9)), repeating-linear-gradient(45deg, transparent, transparent 10px, rgba(255,255,255,.1) 10px, rgba(255,255,255,.1) 20px)',
              }}
            >
              Layered Backgrounds
            </div>
            <div 
              className="h-48 rounded-lg flex items-center justify-center text-white text-xl font-semibold"
              style={{
                backgroundImage: 'radial-gradient(circle at 20% 50%, rgba(255,255,255,0.3) 0%, transparent 50%), radial-gradient(circle at 80% 50%, rgba(255,255,255,0.3) 0%, transparent 50%), linear-gradient(to bottom right, #667eea, #764ba2)',
              }}
            >
              Multiple Gradients
            </div>
          </div>
        </ExampleBox>
      </section>

      {/* Background Shorthand */}
      <section>
        <h2 className="text-2xl font-semibold text-zinc-900 dark:text-zinc-100 mb-4">Background Shorthand Property</h2>
        <p className="text-zinc-700 dark:text-zinc-300 mb-4">
          The <code className="bg-zinc-200 dark:bg-zinc-700 px-2 py-1 rounded">background</code> property is a shorthand for setting all background properties at once. It can include color, image, position, size, repeat, and attachment.
        </p>

        <CodeBlock
          title="Background Shorthand Examples"
          code={`/* Order: color image position/size repeat attachment */\n.shorthand {\n  background: #3498db url('bg.jpg') center/cover no-repeat fixed;\n}\n\n/* Multiple values */\n.element {\n  background: \n    linear-gradient(rgba(0,0,0,0.5), rgba(0,0,0,0.5)),\n    url('image.jpg') center/cover no-repeat;\n}\n\n/* Separate properties (same result) */\n.element-long {\n  background-color: #3498db;\n  background-image: url('bg.jpg');\n  background-position: center;\n  background-size: cover;\n  background-repeat: no-repeat;\n  background-attachment: fixed;\n}`}
        />

        <ExampleBox title="Background Shorthand Demonstrations">
          <div className="space-y-3">
            <div className="h-24 rounded-lg flex items-center justify-center text-white font-semibold" style={{ background: '#e74c3c' }}>
              background: #e74c3c;
            </div>
            <div className="h-24 rounded-lg flex items-center justify-center text-white font-semibold" style={{ background: 'linear-gradient(45deg, #3498db, #2ecc71) center/cover no-repeat' }}>
              background: linear-gradient(45deg, #3498db, #2ecc71)
            </div>
            <div 
              className="h-24 rounded-lg flex items-center justify-center text-white font-semibold" 
              style={{ 
                background: 'repeating-linear-gradient(45deg, #606dbc, #606dbc 10px, #465298 10px, #465298 20px)'
              }}
            >
              Repeating Pattern
            </div>
          </div>
        </ExampleBox>
      </section>

      {/* Practical Examples */}
      <section>
        <h2 className="text-2xl font-semibold text-zinc-900 dark:text-zinc-100 mb-4">Practical Background Examples</h2>

        <CodeBlock
          title="Hero Section with Overlay"
          code={`.hero {\n  background: \n    linear-gradient(rgba(0, 0, 0, 0.5), rgba(0, 0, 0, 0.7)),\n    url('hero-image.jpg') center/cover no-repeat fixed;\n  min-height: 100vh;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  color: white;\n  text-align: center;\n}`}
        />

        <ExampleBox title="Hero Section Demo">
          <div 
            className="h-64 rounded-lg flex items-center justify-center text-white"
            style={{
              background: 'linear-gradient(rgba(0, 0, 0, 0.5), rgba(0, 0, 0, 0.7)), linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
              backgroundSize: 'cover',
              backgroundPosition: 'center'
            }}
          >
            <div className="text-center">
              <h2 className="text-4xl font-bold mb-4">Welcome to Our Site</h2>
              <p className="text-lg mb-6">Beautiful backgrounds make great first impressions</p>
              <button className="bg-white text-purple-600 px-6 py-3 rounded-lg font-semibold hover:bg-purple-50 transition-colors">
                Get Started
              </button>
            </div>
          </div>
        </ExampleBox>

        <CodeBlock
          title="Card with Gradient"
          code={`.card-gradient {\n  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);\n  border-radius: 12px;\n  padding: 30px;\n  color: white;\n  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.2);\n}`}
        />

        <ExampleBox title="Gradient Card Demo">
          <div className="grid md:grid-cols-2 gap-4">
            <div 
              className="rounded-xl p-8 text-white shadow-xl"
              style={{ background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)' }}
            >
              <h3 className="text-2xl font-bold mb-2">Purple Dream</h3>
              <p>A beautiful gradient card with shadows.</p>
            </div>
            <div 
              className="rounded-xl p-8 text-white shadow-xl"
              style={{ background: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)' }}
            >
              <h3 className="text-2xl font-bold mb-2">Pink Sunset</h3>
              <p>Another stunning gradient combination.</p>
            </div>
          </div>
        </ExampleBox>
      </section>
    </div>
  );
}