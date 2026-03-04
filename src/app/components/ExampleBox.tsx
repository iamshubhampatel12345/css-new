import { ReactNode } from 'react';
import { Lightbulb } from 'lucide-react';

interface ExampleBoxProps {
  title?: string;
  children: ReactNode;
}

export function ExampleBox({ title, children }: ExampleBoxProps) {
  return (
    <div className="my-6 rounded-xl overflow-hidden border border-zinc-200 dark:border-zinc-700 shadow-lg transition-colors">
      {title && (
        <div className="bg-gradient-to-r from-amber-50 to-orange-50 dark:from-amber-900/20 dark:to-orange-900/20 px-4 py-3 border-b border-amber-200 dark:border-amber-800/50">
          <div className="flex items-center gap-2">
            <Lightbulb className="w-4 h-4 text-amber-600 dark:text-amber-500" />
            <p className="text-sm font-semibold text-amber-900 dark:text-amber-400">{title}</p>
          </div>
        </div>
      )}
      <div className="p-6 bg-white dark:bg-zinc-900">
        {children}
      </div>
    </div>
  );
}