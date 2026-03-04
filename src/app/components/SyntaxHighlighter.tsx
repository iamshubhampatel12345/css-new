interface SyntaxHighlighterProps {
  code: string;
  language: string;
}

export function SyntaxHighlighter({ code, language }: SyntaxHighlighterProps) {
  const highlightCSS = (code: string) => {
    const lines = code.split('\n');
    return lines.map((line, lineIndex) => {
      let highlighted = line
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;');
      
      // Store original for empty line check
      const original = highlighted.trim();
      
      // Skip highlighting for empty lines
      if (!original) {
        return (
          <div key={lineIndex} className="table-row group hover:bg-white/5">
            <span className="table-cell text-right pr-6 py-0.5 select-none text-gray-600 dark:text-gray-600 font-mono text-xs w-12 group-hover:text-gray-500">
              {lineIndex + 1}
            </span>
            <span className="table-cell py-0.5 pr-4">&nbsp;</span>
          </div>
        );
      }
      
      // Apply syntax highlighting in careful order
      const tokens: Array<{ start: number; end: number; html: string }> = [];
      
      // 1. Comments (highest priority)
      const commentRegex = /\/\*[\s\S]*?\*\//g;
      let match;
      while ((match = commentRegex.exec(highlighted)) !== null) {
        tokens.push({
          start: match.index,
          end: match.index + match[0].length,
          html: `<span class="text-gray-500 italic">${match[0]}</span>`
        });
      }
      
      // 2. Strings
      const stringRegex = /(['"])((?:\\.|(?!\1).)*?)\1/g;
      while ((match = stringRegex.exec(highlighted)) !== null) {
        // Check if this overlaps with a comment
        const overlaps = tokens.some(t => 
          (match.index >= t.start && match.index < t.end) ||
          (match.index + match[0].length > t.start && match.index + match[0].length <= t.end)
        );
        if (!overlaps) {
          tokens.push({
            start: match.index,
            end: match.index + match[0].length,
            html: `<span class="text-green-400">${match[0]}</span>`
          });
        }
      }
      
      // Sort tokens by start position
      tokens.sort((a, b) => a.start - b.start);
      
      // Build highlighted line
      let result = '';
      let lastIndex = 0;
      
      for (const token of tokens) {
        // Add text before token
        const before = highlighted.substring(lastIndex, token.start);
        result += highlightCSSBasic(before);
        // Add token
        result += token.html;
        lastIndex = token.end;
      }
      
      // Add remaining text
      result += highlightCSSBasic(highlighted.substring(lastIndex));
      
      return (
        <div key={lineIndex} className="table-row group hover:bg-white/5">
          <span className="table-cell text-right pr-6 py-0.5 select-none text-gray-600 dark:text-gray-600 font-mono text-xs w-12 group-hover:text-gray-500">
            {lineIndex + 1}
          </span>
          <span
            className="table-cell py-0.5 pr-4"
            dangerouslySetInnerHTML={{ __html: result }}
          />
        </div>
      );
    });
  };
  
  const highlightCSSBasic = (text: string): string => {
    if (!text) return text;
    
    let result = text;
    
    // CSS Property-value pairs
    result = result.replace(
      /\b([a-z-]+)(\s*)(:)(\s*)([^;}\n]+)/g,
      (_match, prop, space1, colon, space2, value) => {
        const highlightedValue = value
          .replace(/\b(\d+\.?\d*)(px|em|rem|%|vh|vw|deg|s|ms|fr)?\b/g, 
            '<span class="text-purple-400">$1</span><span class="text-purple-300">$2</span>')
          .replace(/(#[0-9a-fA-F]{3,8})/g, '<span class="text-pink-400">$1</span>')
          .replace(/\b(none|auto|inherit|initial|unset|flex|grid|block|inline|inline-block|absolute|relative|fixed|sticky|bold|normal|italic|center|left|right|top|bottom|middle|hidden|visible|scroll|pointer|default|wrap|nowrap|column|row|space-between|space-around|space-evenly|baseline|stretch|transparent|solid|dashed|dotted|double|ease|ease-in|ease-out|ease-in-out|linear|infinite|forwards|backwards|both|alternate|reverse|uppercase|lowercase|capitalize|underline|line-through|white|black)\b/gi, 
            '<span class="text-orange-300">$1</span>');
        
        return `<span class="text-blue-400">${prop}</span>${space1}<span class="text-gray-500">${colon}</span>${space2}${highlightedValue}`;
      }
    );
    
    // Selectors
    result = result.replace(/([.#][a-zA-Z0-9_-]+)/g, '<span class="text-amber-300">$1</span>');
    
    // Pseudo-classes
    result = result.replace(/(::?[a-z-]+)/g, '<span class="text-sky-400">$1</span>');
    
    // At-rules
    result = result.replace(/(@[a-z-]+)/g, '<span class="text-pink-400">$1</span>');
    
    // Braces and punctuation
    result = result.replace(/([{}();,])/g, '<span class="text-gray-400">$1</span>');
    
    // !important
    result = result.replace(/(!important)/g, '<span class="text-red-400">$1</span>');
    
    return result;
  };

  const highlightHTML = (code: string) => {
    const lines = code.split('\n');
    return lines.map((line, lineIndex) => {
      let highlighted = line
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;');
      
      const original = highlighted.trim();
      if (!original) {
        return (
          <div key={lineIndex} className="table-row group hover:bg-white/5">
            <span className="table-cell text-right pr-6 py-0.5 select-none text-gray-600 dark:text-gray-600 font-mono text-xs w-12 group-hover:text-gray-500">
              {lineIndex + 1}
            </span>
            <span className="table-cell py-0.5 pr-4">&nbsp;</span>
          </div>
        );
      }
      
      // Comments
      highlighted = highlighted.replace(
        /(&lt;!--[\s\S]*?--&gt;)/g,
        '<span class="text-gray-500 italic">$1</span>'
      );
      
      // DOCTYPE
      highlighted = highlighted.replace(
        /(&lt;!DOCTYPE[^&gt;]*&gt;)/gi,
        '<span class="text-gray-500">$1</span>'
      );
      
      // HTML tags with attributes
      highlighted = highlighted.replace(
        /(&lt;\/?)([a-z0-9]+)((?:\s+[a-z-]+(?:\s*=\s*(?:&quot;[^&quot;]*&quot;|'[^']*'))?)*?)(\s*\/?&gt;)/gi,
        (_match, open, tag, attrs, close) => {
          let result = `${open}<span class="text-pink-400">${tag}</span>`;
          
          if (attrs) {
            const highlightedAttrs = attrs.replace(
              /([a-z-]+)(\s*=\s*)(&quot;|')([^&quot;']*)\3/gi,
              '<span class="text-yellow-300">$1</span>$2<span class="text-green-400">$3$4$3</span>'
            );
            result += highlightedAttrs;
          }
          
          result += `<span class="text-gray-500">${close}</span>`;
          return result;
        }
      );
      
      return (
        <div key={lineIndex} className="table-row group hover:bg-white/5">
          <span className="table-cell text-right pr-6 py-0.5 select-none text-gray-600 dark:text-gray-600 font-mono text-xs w-12 group-hover:text-gray-500">
            {lineIndex + 1}
          </span>
          <span
            className="table-cell py-0.5 pr-4"
            dangerouslySetInnerHTML={{ __html: highlighted }}
          />
        </div>
      );
    });
  };

  const highlightJavaScript = (code: string) => {
    const lines = code.split('\n');
    return lines.map((line, lineIndex) => {
      let highlighted = line
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;');
      
      const original = highlighted.trim();
      if (!original) {
        return (
          <div key={lineIndex} className="table-row group hover:bg-white/5">
            <span className="table-cell text-right pr-6 py-0.5 select-none text-gray-600 dark:text-gray-600 font-mono text-xs w-12 group-hover:text-gray-500">
              {lineIndex + 1}
            </span>
            <span className="table-cell py-0.5 pr-4">&nbsp;</span>
          </div>
        );
      }
      
      // Comments
      highlighted = highlighted.replace(
        /(\/\/.*$)/g,
        '<span class="text-gray-500 italic">$1</span>'
      );
      highlighted = highlighted.replace(
        /(\/\*[\s\S]*?\*\/)/g,
        '<span class="text-gray-500 italic">$1</span>'
      );
      
      // Strings (before keywords to avoid replacing inside strings)
      highlighted = highlighted.replace(
        /(&quot;(?:\\.|[^&quot;\\])*&quot;|'(?:\\.|[^'\\])*'|`(?:\\.|[^`\\])*`)/g,
        '<span class="text-green-400">$1</span>'
      );
      
      // Keywords
      highlighted = highlighted.replace(
        /\b(const|let|var|function|return|if|else|for|while|do|switch|case|break|continue|class|extends|import|export|from|default|async|await|try|catch|finally|throw|new|this|super|static|typeof|instanceof|void|delete|in|of|with|yield|true|false|null|undefined)\b/g,
        '<span class="text-purple-400">$1</span>'
      );
      
      // Numbers
      highlighted = highlighted.replace(
        /\b(\d+\.?\d*)\b/g,
        '<span class="text-orange-400">$1</span>'
      );
      
      // Function names
      highlighted = highlighted.replace(
        /\b([a-zA-Z_$][a-zA-Z0-9_$]*)(\s*)(\()/g,
        '<span class="text-yellow-400">$1</span>$2<span class="text-gray-500">$3</span>'
      );
      
      return (
        <div key={lineIndex} className="table-row group hover:bg-white/5">
          <span className="table-cell text-right pr-6 py-0.5 select-none text-gray-600 dark:text-gray-600 font-mono text-xs w-12 group-hover:text-gray-500">
            {lineIndex + 1}
          </span>
          <span
            className="table-cell py-0.5 pr-4"
            dangerouslySetInnerHTML={{ __html: highlighted }}
          />
        </div>
      );
    });
  };

  const renderHighlighted = () => {
    switch (language.toLowerCase()) {
      case 'css':
        return highlightCSS(code);
      case 'html':
        return highlightHTML(code);
      case 'javascript':
      case 'js':
        return highlightJavaScript(code);
      default:
        return code.split('\n').map((line, lineIndex) => (
          <div key={lineIndex} className="table-row group hover:bg-white/5">
            <span className="table-cell text-right pr-6 py-0.5 select-none text-gray-600 dark:text-gray-600 font-mono text-xs w-12 group-hover:text-gray-500">
              {lineIndex + 1}
            </span>
            <span className="table-cell py-0.5 pr-4 text-gray-300">{line || '\u00A0'}</span>
          </div>
        ));
    }
  };

  return (
    <div className="table w-full font-mono text-[13px] leading-relaxed">
      {renderHighlighted()}
    </div>
  );
}