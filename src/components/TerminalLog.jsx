import { useEffect, useRef } from 'react';

export default function TerminalLog({ logs }) {
  const containerRef = useRef(null);

  useEffect(() => {
    if (containerRef.current) {
      containerRef.current.scrollTop = containerRef.current.scrollHeight;
    }
  }, [logs]);

  return (
    <div className="bg-cyber/80 border-t border-neon/20 p-3 font-mono text-xs h-32 overflow-y-auto" ref={containerRef}>
      <div className="text-gray-500 mb-2">=== SYSTEM LOG STREAM ===</div>
      {logs.map((log, i) => (
        <div 
          key={i} 
          className={`py-1 ${log.type === 'error' ? 'text-danger' : 
                         log.type === 'success' ? 'text-neon' : 
                         log.type === 'warning' ? 'text-warning' : 'text-gray-400'}`}
        >
          <span className="text-gray-600">[{log.time}]</span> {log.message}
        </div>
      ))}
      {logs.length === 0 && (
        <div className="text-gray-600 animate-pulse">Waiting for events...</div>
      )}
    </div>
  );
}
