import { AlertTriangle, Clock } from 'lucide-react';

export default function AlertCard({ alert, onClick, onTimeout }) {
  const severityColors = {
    critical: 'border-danger bg-danger/10 text-danger',
    high: 'border-orange-500 bg-orange-500/10 text-orange-400',
    medium: 'border-info bg-info/10 text-info',
    low: 'border-neon bg-neon/10 text-neon'
  };

  const pulseClass = alert.severity === 'critical' ? 'animate-pulse-fast' : '';

  return (
    <div
      onClick={() => onClick(alert)}
      className={`relative p-4 mb-3 border-l-4 rounded cursor-pointer 
                  transition-all hover:scale-[1.02] hover:shadow-lg
                  ${severityColors[alert.severity]} ${pulseClass}`}
    >
      {/* Timer Bar */}
      <div className="absolute bottom-0 left-0 right-0 h-1 bg-gray-800">
        <div 
          className={`h-full transition-all duration-100 ease-linear ${
            alert.timeLeft < 3 ? 'bg-danger animate-pulse' : 'bg-neon'
          }`}
          style={{ width: `${(alert.timeLeft / alert.maxTime) * 100}%` }}
        />
      </div>

      {/* Content */}
      <div className="flex items-start gap-3 pr-4">
        <AlertTriangle className={`w-5 h-5 flex-shrink-0 mt-0.5 ${
          alert.severity === 'critical' ? 'text-danger' :
          alert.severity === 'high' ? 'text-orange-500' :
          alert.severity === 'medium' ? 'text-info' : 'text-neon'
        }`} />
        
        <div className="flex-1 min-w-0">
          <h3 className="font-bold text-sm truncate">{alert.title}</h3>
          <div className="flex items-center gap-2 mt-1 text-xs opacity-70">
            <span className="uppercase font-mono">{alert.severity}</span>
            <span className="flex items-center gap-1">
              <Clock className="w-3 h-3" />
              {Math.ceil(alert.timeLeft)}s
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
