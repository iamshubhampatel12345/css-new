import { useState } from 'react';
import { Check, Copy, Code2 } from 'lucide-react';
import { SyntaxHighlighter } from './SyntaxHighlighter';

interface CodeBlockProps {
  code: string;
  language?: string;
  title?: string;
}

export function CodeBlock({ code, language = 'css', title }: CodeBlockProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    await navigator.clipboard.writeText(code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  // Language badge colors
  const languageConfig: Record<string, { bg: string; text: string; border: string; icon: string }> = {
    css: { 
      bg: 'bg-blue-500/10', 
      text: 'text-blue-400', 
      border: 'border-blue-500/20',
      icon: '🎨'
    },
    html: { 
      bg: 'bg-orange-500/10', 
      text: 'text-orange-400', 
      border: 'border-orange-500/20',
      icon: '📄'
    },
    javascript: { 
      bg: 'bg-yellow-500/10', 
      text: 'text-yellow-400', 
      border: 'border-yellow-500/20',
      icon: '⚡'
    },
    js: { 
      bg: 'bg-yellow-500/10', 
      text: 'text-yellow-400', 
      border: 'border-yellow-500/20',
      icon: '⚡'
    },
  };

  const config = languageConfig[language.toLowerCase()] || {
    bg: 'bg-gray-500/10',
    text: 'text-gray-400',
    border: 'border-gray-500/20',
    icon: '📝'
  };

  return (
    <div className="my-8 group animate-in fade-in slide-in-from-bottom-4 duration-500">
      {/* Code Container */}
      <div className="rounded-2xl overflow-hidden border border-zinc-800/50 dark:border-zinc-700/50 shadow-2xl shadow-black/40 backdrop-blur-sm bg-gradient-to-br from-zinc-900/95 to-black/95 dark:from-zinc-950/95 dark:to-black hover:shadow-3xl hover:shadow-black/50 transition-all duration-300">
        {/* Header */}
        <div className="relative bg-gradient-to-r from-zinc-900 via-zinc-900 to-zinc-800 dark:from-black dark:via-zinc-950 dark:to-zinc-900 px-5 py-3.5 flex items-center justify-between border-b border-zinc-800/50 dark:border-zinc-800">
          {/* Left Side - Window Controls */}
          <div className="flex items-center gap-4">
            <div className="flex gap-2">
              <div className="w-3 h-3 rounded-full bg-red-500/90 hover:bg-red-500 transition-colors cursor-pointer shadow-lg shadow-red-500/30"></div>
              <div className="w-3 h-3 rounded-full bg-yellow-500/90 hover:bg-yellow-500 transition-colors cursor-pointer shadow-lg shadow-yellow-500/30"></div>
              <div className="w-3 h-3 rounded-full bg-green-500/90 hover:bg-green-500 transition-colors cursor-pointer shadow-lg shadow-green-500/30"></div>
            </div>
            
            {title && (
              <>
                <div className="w-px h-5 bg-zinc-700/50"></div>
                <div className="flex items-center gap-2">
                  <Code2 className="w-4 h-4 text-zinc-500" />
                  <span className="text-zinc-400 text-sm font-medium">{title}</span>
                </div>
              </>
            )}
          </div>
          
          {/* Right Side - Language Badge & Copy Button */}
          <div className="flex items-center gap-3">
            <div className={`flex items-center gap-2 px-3 py-1.5 rounded-lg border ${config.border} ${config.bg}`}>
              <span className="text-sm">{config.icon}</span>
              <span className={`text-xs font-bold tracking-wide ${config.text}`}>
                {language.toUpperCase()}
              </span>
            </div>
            
            <button
              onClick={handleCopy}
              className="flex items-center gap-2 px-3.5 py-1.5 bg-zinc-800/80 hover:bg-zinc-700 dark:bg-zinc-800 dark:hover:bg-zinc-700 text-zinc-300 hover:text-white rounded-lg transition-all duration-200 text-sm font-medium border border-zinc-700/50 hover:border-zinc-600 shadow-lg hover:shadow-xl active:scale-95"
              aria-label="Copy code"
            >
              {copied ? (
                <>
                  <Check className="w-4 h-4 text-green-400" />
                  <span className="text-green-400 font-semibold">Copied!</span>
                </>
              ) : (
                <>
                  <Copy className="w-4 h-4" />
                  <span>Copy Code</span>
                </>
              )}
            </button>
          </div>
        </div>

        {/* Code Content */}
        <div className="relative bg-[#0a0e14] dark:bg-[#05080d] overflow-x-auto">
          {/* Subtle gradient overlay */}
          <div className="absolute inset-0 bg-gradient-to-br from-blue-500/[0.02] via-transparent to-purple-500/[0.02] pointer-events-none"></div>
          
          <div className="relative px-6 py-5">
            <SyntaxHighlighter code={code} language={language} />
          </div>
        </div>
        
        {/* Bottom gradient line */}
        <div className="h-px bg-gradient-to-r from-transparent via-zinc-700/50 to-transparent"></div>
      </div>
    </div>
  );
}