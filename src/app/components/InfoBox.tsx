import { ReactNode } from 'react';
import { Info, AlertTriangle, CheckCircle, Sparkles } from 'lucide-react';

interface InfoBoxProps {
  type?: 'info' | 'warning' | 'success' | 'tip';
  title?: string;
  children: ReactNode;
}

export function InfoBox({ type = 'info', title, children }: InfoBoxProps) {
  const styles = {
    info: {
      border: 'border-blue-200 dark:border-blue-800/50',
      bg: 'bg-blue-50 dark:bg-blue-900/20',
      icon: <Info className="w-5 h-5 text-blue-600 dark:text-blue-400" />,
      titleColor: 'text-blue-900 dark:text-blue-400',
      textColor: 'text-blue-800 dark:text-blue-300',
    },
    warning: {
      border: 'border-orange-200 dark:border-orange-800/50',
      bg: 'bg-orange-50 dark:bg-orange-900/20',
      icon: <AlertTriangle className="w-5 h-5 text-orange-600 dark:text-orange-400" />,
      titleColor: 'text-orange-900 dark:text-orange-400',
      textColor: 'text-orange-800 dark:text-orange-300',
    },
    success: {
      border: 'border-green-200 dark:border-green-800/50',
      bg: 'bg-green-50 dark:bg-green-900/20',
      icon: <CheckCircle className="w-5 h-5 text-green-600 dark:text-green-400" />,
      titleColor: 'text-green-900 dark:text-green-400',
      textColor: 'text-green-800 dark:text-green-300',
    },
    tip: {
      border: 'border-purple-200 dark:border-purple-800/50',
      bg: 'bg-purple-50 dark:bg-purple-900/20',
      icon: <Sparkles className="w-5 h-5 text-purple-600 dark:text-purple-400" />,
      titleColor: 'text-purple-900 dark:text-purple-400',
      textColor: 'text-purple-800 dark:text-purple-300',
    },
  };

  const currentStyle = styles[type];

  return (
    <div className={`my-6 rounded-xl border ${currentStyle.border} ${currentStyle.bg} p-4 transition-colors`}>
      <div className="flex gap-3">
        <div className="flex-shrink-0 mt-0.5">
          {currentStyle.icon}
        </div>
        <div className="flex-1">
          {title && (
            <h4 className={`font-semibold mb-2 ${currentStyle.titleColor}`}>
              {title}
            </h4>
          )}
          <div className={`text-sm ${currentStyle.textColor}`}>
            {children}
          </div>
        </div>
      </div>
    </div>
  );
}
