import { Shield, Trophy, RotateCcw, Home } from 'lucide-react';

export default function GameOverScreen({ score, accuracy, alertsHandled, rank, bestScore, onRestart, onMenu }) {
  const isNewBest = score >= bestScore && score > 0;

  return (
    <div className="min-h-screen flex items-center justify-center p-4 relative z-10">
      <div className="max-w-lg w-full text-center">
        {/* Header */}
        <div className="mb-8">
          <h1 className={`text-5xl font-bold mb-2 ${isNewBest ? 'text-neon animate-pulse' : 'text-danger'}`}>
            {isNewBest ? 'NEW BEST SCORE!' : 'SHIFT OVER'}
          </h1>
          <p className="text-gray-400">
            {isNewBest ? 'Outstanding work, Analyst!' : 'The network needs you...'}
          </p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 gap-4 mb-8">
          <div className="bg-cyber/50 border border-gray-700 rounded-lg p-4">
            <Trophy className="w-6 h-6 text-yellow-500 mx-auto mb-2" />
            <div className="text-3xl font-bold text-neon font-mono">{score.toLocaleString()}</div>
            <div className="text-xs text-gray-400">FINAL SCORE</div>
          </div>
          
          <div className="bg-cyber/50 border border-gray-700 rounded-lg p-4">
            <Shield className="w-6 h-6 text-info mx-auto mb-2" />
            <div className="text-3xl font-bold text-white font-mono">{rank}</div>
            <div className="text-xs text-gray-400">RANK ACHIEVED</div>
          </div>
          
          <div className="bg-cyber/50 border border-gray-700 rounded-lg p-4">
            <div className="text-3xl font-bold text-warning font-mono">{accuracy}%</div>
            <div className="text-xs text-gray-400">ACCURACY</div>
          </div>
          
          <div className="bg-cyber/50 border border-gray-700 rounded-lg p-4">
            <div className="text-3xl font-bold text-neon font-mono">{alertsHandled}</div>
            <div className="text-xs text-gray-400">ALERTS HANDLED</div>
          </div>
        </div>

        {/* Best Score Badge */}
        {isNewBest && (
          <div className="mb-8 bg-neon/10 border border-neon/50 rounded-lg p-4">
            <div className="text-neon font-bold">🏆 PERSONAL BEST 🏆</div>
            <div className="text-2xl font-mono text-neon">{score.toLocaleString()} points</div>
          </div>
        )}

        {/* Buttons */}
        <div className="flex gap-4">
          <button
            onClick={onRestart}
            className="flex-1 py-3 bg-neon text-cyber font-bold rounded-lg 
                       hover:bg-neon/90 transition-all flex items-center justify-center gap-2"
          >
            <RotateCcw className="w-5 h-5" />
            RESTART SHIFT
          </button>
          
          <button
            onClick={onMenu}
            className="flex-1 py-3 bg-gray-800 text-white font-bold rounded-lg 
                       hover:bg-gray-700 transition-all flex items-center justify-center gap-2"
          >
            <Home className="w-5 h-5" />
            MAIN MENU
          </button>
        </div>
      </div>
    </div>
  );
}
