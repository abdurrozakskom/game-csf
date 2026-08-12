import { Pause, Volume2, VolumeX, Shield, Target, TrendingUp } from 'lucide-react';

export default function StatsBar({ 
  score, 
  combo, 
  integrity, 
  reputation, 
  defcon,
  paused, 
  muted, 
  onPause, 
  onMute 
}) {
  const getDefconColor = (level) => {
    switch(level) {
      case 1: return 'text-danger border-danger shadow-danger/50';
      case 2: return 'text-orange-500 border-orange-500 shadow-orange-500/50';
      case 3: return 'text-warning border-warning shadow-warning/50';
      case 4: return 'text-info border-info shadow-info/50';
      default: return 'text-neon border-neon shadow-neon/50';
    }
  };

  const getMeterColor = (value, type = 'damage') => {
    if (value > 70) return 'bg-neon';
    if (value > 40) return 'bg-warning';
    return 'bg-danger';
  };

  return (
    <div className="fixed top-0 left-0 right-0 z-50 bg-cyber/95 border-b border-neon/30 px-4 py-3">
      <div className="max-w-7xl mx-auto flex items-center justify-between gap-4">
        {/* Left - Score & Combo */}
        <div className="flex items-center gap-6">
          <div className="flex items-center gap-2">
            <Target className="w-5 h-5 text-neon" />
            <div>
              <div className="text-xs text-gray-400 font-mono">SCORE</div>
              <div className="text-xl font-bold text-neon font-mono">{score.toLocaleString()}</div>
            </div>
          </div>
          
          {combo > 1 && (
            <div className="flex items-center gap-2 bg-neon/10 px-3 py-1 rounded border border-neon/30">
              <TrendingUp className="w-4 h-4 text-neon" />
              <div className="text-sm font-bold text-neon font-mono">x{combo} COMBO</div>
            </div>
          )}
        </div>

        {/* Center - Meters */}
        <div className="flex items-center gap-6 flex-1 max-w-xl">
          {/* Integrity */}
          <div className="flex-1">
            <div className="flex items-center justify-between mb-1">
              <span className="text-xs text-gray-400 font-mono flex items-center gap-1">
                <Shield className="w-3 h-3" /> INTEGRITY
              </span>
              <span className={`text-xs font-bold font-mono ${integrity > 50 ? 'text-neon' : 'text-danger'}`}>
                {integrity}%
              </span>
            </div>
            <div className="h-2 bg-gray-800 rounded-full overflow-hidden">
              <div 
                className={`h-full transition-all duration-300 ${getMeterColor(integrity)}`}
                style={{ width: `${integrity}%` }}
              />
            </div>
          </div>

          {/* Reputation */}
          <div className="flex-1">
            <div className="flex items-center justify-between mb-1">
              <span className="text-xs text-gray-400 font-mono">REPUTATION</span>
              <span className={`text-xs font-bold font-mono ${reputation > 50 ? 'text-neon' : 'text-danger'}`}>
                {reputation}%
              </span>
            </div>
            <div className="h-2 bg-gray-800 rounded-full overflow-hidden">
              <div 
                className={`h-full transition-all duration-300 ${getMeterColor(reputation)}`}
                style={{ width: `${reputation}%` }}
              />
            </div>
          </div>
        </div>

        {/* Right - DEFCON & Controls */}
        <div className="flex items-center gap-4">
          {/* DEFCON Badge */}
          <div className={`px-3 py-2 border-2 rounded font-bold font-mono ${getDefconColor(defcon)} shadow-lg`}>
            <div className="text-xs">DEFCON</div>
            <div className="text-xl leading-none">{defcon}</div>
          </div>

          {/* Pause Button */}
          <button
            onClick={onPause}
            className="p-2 rounded border border-gray-600 hover:border-neon text-gray-400 hover:text-neon transition-colors"
          >
            <Pause className="w-5 h-5" />
          </button>

          {/* Mute Toggle */}
          <button
            onClick={onMute}
            className="p-2 rounded border border-gray-600 hover:border-neon text-gray-400 hover:text-neon transition-colors"
          >
            {muted ? <VolumeX className="w-5 h-5" /> : <Volume2 className="w-5 h-5" />}
          </button>
        </div>
      </div>
    </div>
  );
}
