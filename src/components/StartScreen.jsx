import { useState, useEffect } from 'react';
import { Shield, AlertTriangle, Zap, Play } from 'lucide-react';

export default function StartScreen({ onStart, bestScore }) {
  const [difficulty, setDifficulty] = useState('normal');
  const [bootText, setBootText] = useState([]);
  const bootLines = [
    '> INITIALIZING SOC TERMINAL...',
    '> LOADING SECURITY PROTOCOLS...',
    '> CONNECTING TO SIEM...',
    '> THREAT INTELLIGENCE FEED: ACTIVE',
    '> DEFCON STATUS: 5',
    '> WELCOME, ANALYST.',
    '> AWAITING ORDERS...'
  ];

  useEffect(() => {
    let currentIndex = 0;
    const interval = setInterval(() => {
      if (currentIndex < bootLines.length) {
        setBootText(prev => [...prev, bootLines[currentIndex]]);
        currentIndex++;
      } else {
        clearInterval(interval);
      }
    }, 300);
    return () => clearInterval(interval);
  }, []);

  const difficultySettings = {
    easy: { spawnRate: 8000, timer: 15, damageMult: 0.5, label: 'Easy - Training Mode' },
    normal: { spawnRate: 5000, timer: 12, damageMult: 1, label: 'Normal - Night Shift' },
    hard: { spawnRate: 3000, timer: 8, damageMult: 1.5, label: 'Hard - Under Siege' }
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4 relative z-10">
      <div className="max-w-2xl w-full">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="flex items-center justify-center gap-3 mb-4">
            <Shield className="w-12 h-12 text-neon" />
            <h1 className="text-4xl md:text-5xl font-bold text-neon tracking-wider">
              CYBERSEC SOC SIMULATOR
            </h1>
          </div>
          <p className="text-gray-400 text-lg">Defend the network. Protect the company.</p>
        </div>

        {/* Boot Terminal */}
        <div className="bg-cyber border border-neon/30 rounded-lg p-4 mb-6 font-mono text-sm h-48 overflow-y-auto">
          {bootText.map((line, i) => (
            <div key={i} className="text-neon/80">{line}</div>
          ))}
          <span className="animate-pulse text-neon">_</span>
        </div>

        {/* Best Score */}
        {bestScore > 0 && (
          <div className="text-center mb-6">
            <div className="inline-block bg-neon/10 border border-neon/30 px-6 py-2 rounded">
              <span className="text-gray-400">BEST SCORE:</span>
              <span className="text-neon font-bold ml-2">{bestScore.toLocaleString()}</span>
            </div>
          </div>
        )}

        {/* Difficulty Selection */}
        <div className="mb-6">
          <label className="block text-gray-400 mb-3 font-mono">SELECT DIFFICULTY:</label>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
            {Object.entries(difficultySettings).map(([key, setting]) => (
              <button
                key={key}
                onClick={() => setDifficulty(key)}
                className={`p-4 border rounded-lg transition-all ${
                  difficulty === key
                    ? 'border-neon bg-neon/10 text-neon'
                    : 'border-gray-700 bg-cyber/50 text-gray-400 hover:border-neon/50'
                }`}
              >
                <div className="font-bold mb-1">{setting.label}</div>
                <div className="text-xs opacity-70">
                  Spawn: {setting.spawnRate/1000}s | Timer: {setting.timer}s
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* How to Play */}
        <div className="bg-cyber/50 border border-gray-700 rounded-lg p-4 mb-6">
          <h3 className="text-neon font-bold mb-3 flex items-center gap-2">
            <Zap className="w-4 h-4" /> HOW TO PLAY
          </h3>
          <ul className="text-gray-400 text-sm space-y-2 font-mono">
            <li className="flex items-start gap-2">
              <AlertTriangle className="w-4 h-4 text-warning mt-0.5 flex-shrink-0" />
              <span>Security alerts will appear in the threat feed on the left</span>
            </li>
            <li className="flex items-start gap-2">
              <AlertTriangle className="w-4 h-4 text-warning mt-0.5 flex-shrink-0" />
              <span>Click an alert to see mitigation options - choose wisely!</span>
            </li>
            <li className="flex items-start gap-2">
              <AlertTriangle className="w-4 h-4 text-warning mt-0.5 flex-shrink-0" />
              <span>Correct answers build combo multipliers for bonus points</span>
            </li>
            <li className="flex items-start gap-2">
              <AlertTriangle className="w-4 h-4 text-warning mt-0.5 flex-shrink-0" />
              <span>Don't let Network Integrity or Reputation reach 0%</span>
            </li>
          </ul>
        </div>

        {/* Start Button */}
        <button
          onClick={() => onStart(difficulty)}
          className="w-full py-4 bg-neon text-cyber font-bold text-xl rounded-lg 
                     hover:bg-neon/90 transition-all flex items-center justify-center gap-2
                     shadow-lg shadow-neon/20"
        >
          <Play className="w-6 h-6" />
          START SHIFT
        </button>
      </div>
    </div>
  );
}
