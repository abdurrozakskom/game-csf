import { X } from 'lucide-react';

export default function ActionPanel({ alert, onAction, onClose }) {
  if (!alert) return null;

  const severityColors = {
    critical: 'text-danger border-danger',
    high: 'text-orange-500 border-orange-500',
    medium: 'text-info border-info',
    low: 'text-neon border-neon'
  };

  return (
    <div className="fixed inset-0 bg-black/80 z-50 flex items-center justify-center p-4">
      <div className="bg-cyber border border-gray-700 rounded-lg max-w-2xl w-full max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className={`p-4 border-b ${severityColors[alert.severity]} flex items-start justify-between`}>
          <div>
            <div className="text-xs uppercase font-mono opacity-70 mb-1">{alert.severity} THREAT</div>
            <h2 className="text-xl font-bold">{alert.title}</h2>
          </div>
          <button
            onClick={onClose}
            className="p-2 hover:bg-gray-800 rounded transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Log Lines */}
        <div className="p-4 bg-gray-900/50 border-b border-gray-800">
          <div className="font-mono text-sm space-y-2">
            {alert.logLines.map((line, i) => (
              <div key={i} className="text-neon/80 flex items-start gap-2">
                <span className="text-gray-600">{String(i + 1).padStart(2, '0')}</span>
                {line}
              </div>
            ))}
          </div>
        </div>

        {/* Options */}
        <div className="p-4">
          <div className="text-sm text-gray-400 mb-3 font-mono">SELECT MITIGATION:</div>
          <div className="grid gap-3">
            {alert.options.map((option, index) => (
              <button
                key={index}
                onClick={() => onAction(index)}
                className="p-4 text-left border border-gray-700 rounded 
                           hover:border-neon hover:bg-neon/5 
                           transition-all group"
              >
                <div className="flex items-start gap-3">
                  <span className="w-6 h-6 rounded-full border border-gray-600 
                                   flex items-center justify-center text-xs font-mono
                                   group-hover:border-neon group-hover:text-neon">
                    {String.fromCharCode(65 + index)}
                  </span>
                  <span className="flex-1">{option}</span>
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Timer Warning */}
        <div className="p-4 border-t border-gray-800">
          <div className={`text-center font-mono text-sm ${
            alert.timeLeft < 3 ? 'text-danger animate-pulse' : 'text-gray-400'
          }`}>
            TIME REMAINING: {Math.ceil(alert.timeLeft)}s
          </div>
        </div>
      </div>
    </div>
  );
}
