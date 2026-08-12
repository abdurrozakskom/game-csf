import { useState, useEffect, useCallback } from 'react';
import { scenarios, getDefconLevel, getRankTitle } from './data/scenarios';
import { useLocalStorage } from './hooks/useLocalStorage';
import { useSound } from './hooks/useSound';
import MatrixRain from './components/MatrixRain';
import StartScreen from './components/StartScreen';
import GameOverScreen from './components/GameOverScreen';
import StatsBar from './components/StatsBar';
import AlertCard from './components/AlertCard';
import ActionPanel from './components/ActionPanel';
import TerminalLog from './components/TerminalLog';
import ExplanationToast from './components/ExplanationToast';

const DIFFICULTY_SETTINGS = {
  easy: { spawnRate: 8000, timer: 15, damageMult: 0.5 },
  normal: { spawnRate: 5000, timer: 12, damageMult: 1 },
  hard: { spawnRate: 3000, timer: 8, damageMult: 1.5 }
};

export default function App() {
  const [gameState, setGameState] = useState('menu'); // menu, playing, paused, gameover
  const [difficulty, setDifficulty] = useState('normal');
  const [bestScore, setBestScore] = useLocalStorage('soc-best-score', 0);
  
  // Game stats
  const [score, setScore] = useState(0);
  const [combo, setCombo] = useState(0);
  const [integrity, setIntegrity] = useState(100);
  const [reputation, setReputation] = useState(100);
  const [alertsHandled, setAlertsHandled] = useState(0);
  const [correctCount, setCorrectCount] = useState(0);
  
  // Game state
  const [alerts, setAlerts] = useState([]);
  const [selectedAlert, setSelectedAlert] = useState(null);
  const [logs, setLogs] = useState([]);
  const [muted, setMuted] = useState(false);
  const [explanation, setExplanation] = useState(null);
  const [shake, setShake] = useState(false);

  const { playAlert, playSuccess, playError, playTick, playGameOver } = useSound(muted);

  const addLog = useCallback((message, type = 'info') => {
    const time = new Date().toLocaleTimeString('en-US', { hour12: false });
    setLogs(prev => [...prev.slice(-49), { time, message, type }]);
  }, []);

  const startGame = useCallback((diff) => {
    setDifficulty(diff);
    setScore(0);
    setCombo(0);
    setIntegrity(100);
    setReputation(100);
    setAlertsHandled(0);
    setCorrectCount(0);
    setAlerts([]);
    setSelectedAlert(null);
    setLogs([]);
    setGameState('playing');
    addLog('=== SHIFT STARTED ===', 'success');
  }, [addLog]);

  const endGame = useCallback(() => {
    setGameState('gameover');
    playGameOver();
    if (score > bestScore) {
      setBestScore(score);
    }
    addLog('=== SHIFT ENDED ===', 'error');
  }, [score, bestScore, setBestScore, playGameOver, addLog]);

  // Spawn alerts
  useEffect(() => {
    if (gameState !== 'playing') return;

    const settings = DIFFICULTY_SETTINGS[difficulty];
    const defcon = getDefconLevel(score);
    const spawnMultiplier = 1 - (defcon - 1) * 0.15;
    const adjustedSpawnRate = settings.spawnRate * spawnMultiplier;

    const spawnInterval = setInterval(() => {
      if (alerts.length >= 5) return; // Max 5 concurrent alerts

      const scenario = scenarios[Math.floor(Math.random() * scenarios.length)];
      const adjustedTimer = settings.timer * spawnMultiplier;
      
      const newAlert = {
        ...scenario,
        instanceId: Date.now(),
        timeLeft: adjustedTimer,
        maxTime: adjustedTimer
      };

      setAlerts(prev => [...prev, newAlert]);
      playAlert();
      addLog(`ALERT: ${scenario.title}`, 'warning');
    }, adjustedSpawnRate);

    return () => clearInterval(spawnInterval);
  }, [gameState, difficulty, score, alerts.length, playAlert, addLog]);

  // Timer countdown
  useEffect(() => {
    if (gameState !== 'playing') return;

    const tickInterval = setInterval(() => {
      setAlerts(prev => {
        const updated = prev.map(alert => ({
          ...alert,
          timeLeft: alert.timeLeft - 0.1
        })).filter(alert => {
          if (alert.timeLeft <= 0) {
            // Timeout - apply damage
            const settings = DIFFICULTY_SETTINGS[difficulty];
            const damage = Math.round(alert.damageTimeout * settings.damageMult);
            setIntegrity(i => Math.max(0, i - damage));
            setReputation(r => Math.max(0, r - Math.round(damage * 0.5)));
            setCombo(0);
            setShake(true);
            setTimeout(() => setShake(false), 500);
            addLog(`TIMEOUT: ${alert.title} - ${damage}% integrity loss`, 'error');
            return false;
          }
          return true;
        });

        // Play tick sound for low timers
        const lowTimerAlert = updated.find(a => a.timeLeft > 0 && a.timeLeft < 3);
        if (lowTimerAlert && Math.random() > 0.7) {
          playTick();
        }

        return updated;
      });
    }, 100);

    return () => clearInterval(tickInterval);
  }, [gameState, difficulty, playTick, addLog]);

  // Check game over conditions
  useEffect(() => {
    if (gameState === 'playing') {
      if (integrity <= 0 || reputation <= 0) {
        endGame();
      }
    }
  }, [integrity, reputation, gameState, endGame]);

  const handleAlertClick = useCallback((alert) => {
    if (gameState === 'playing') {
      setSelectedAlert(alert);
    }
  }, [gameState]);

  const handleAction = useCallback((optionIndex) => {
    if (!selectedAlert) return;

    const isCorrect = optionIndex === selectedAlert.correctIndex;
    const settings = DIFFICULTY_SETTINGS[difficulty];

    if (isCorrect) {
      // Correct answer
      const basePoints = selectedAlert.severity === 'critical' ? 500 :
                         selectedAlert.severity === 'high' ? 300 :
                         selectedAlert.severity === 'medium' ? 150 : 75;
      const multiplier = 1 + (combo * 0.1);
      const points = Math.round(basePoints * multiplier);
      
      setScore(s => s + points);
      setCombo(c => c + 1);
      setCorrectCount(c => c + 1);
      playSuccess();
      addLog(`RESOLVED: ${selectedAlert.title} (+${points} pts)`, 'success');
    } else {
      // Wrong answer
      const damage = Math.round(selectedAlert.damageWrong * settings.damageMult);
      setIntegrity(i => Math.max(0, i - damage));
      setReputation(r => Math.max(0, r - Math.round(damage * 0.5)));
      setCombo(0);
      setShake(true);
      setTimeout(() => setShake(false), 500);
      playError();
      addLog(`WRONG ACTION: ${selectedAlert.title} (-${damage}% integrity)`, 'error');
    }

    setAlerts(prev => prev.filter(a => a.instanceId !== selectedAlert.instanceId));
    setAlertsHandled(h => h + 1);
    setSelectedAlert(null);
    
    // Show explanation
    setExplanation({ correct: isCorrect, text: selectedAlert.explanation });
    setTimeout(() => setExplanation(null), 4000);
  }, [selectedAlert, combo, difficulty, playSuccess, playError, addLog]);

  const handleClosePanel = useCallback(() => {
    setSelectedAlert(null);
  }, []);

  const togglePause = useCallback(() => {
    setGameState(prev => prev === 'playing' ? 'paused' : 
                 prev === 'paused' ? 'playing' : prev);
  }, []);

  const toggleMute = useCallback(() => {
    setMuted(m => !m);
  }, []);

  const restartGame = useCallback(() => {
    startGame(difficulty);
  }, [startGame, difficulty]);

  const goToMenu = useCallback(() => {
    setGameState('menu');
  }, []);

  // Calculate results
  const accuracy = alertsHandled > 0 ? Math.round((correctCount / alertsHandled) * 100) : 0;
  const defcon = getDefconLevel(score);
  const rank = getRankTitle(score);

  return (
    <div className={`min-h-screen bg-cyber text-white overflow-hidden ${shake ? 'animate-shake' : ''}`}>
      <MatrixRain />
      
      {/* CRT Scanline overlay */}
      <div className="fixed inset-0 pointer-events-none z-40" 
           style={{ 
             background: 'repeating-linear-gradient(0deg, transparent, transparent 2px, rgba(0,0,0,0.1) 2px, rgba(0,0,0,0.1) 4px)'
           }} />

      {gameState === 'menu' && (
        <StartScreen onStart={startGame} bestScore={bestScore} />
      )}

      {(gameState === 'playing' || gameState === 'paused') && (
        <>
          <StatsBar 
            score={score}
            combo={combo}
            integrity={integrity}
            reputation={reputation}
            defcon={defcon}
            paused={gameState === 'paused'}
            muted={muted}
            onPause={togglePause}
            onMute={toggleMute}
          />

          <div className="pt-20 pb-36 px-4 h-screen overflow-hidden">
            <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-4 h-full">
              {/* Threat Feed */}
              <div className="lg:col-span-2">
                <div className="bg-cyber/80 border border-neon/20 rounded-lg p-4 h-full overflow-y-auto">
                  <h2 className="text-neon font-bold mb-4 flex items-center gap-2">
                    <span className="w-2 h-2 bg-danger rounded-full animate-pulse" />
                    THREAT FEED
                  </h2>
                  
                  {alerts.length === 0 ? (
                    <div className="text-gray-600 text-center py-12">
                      <div className="animate-pulse">Monitoring... No active threats</div>
                    </div>
                  ) : (
                    alerts.map(alert => (
                      <AlertCard 
                        key={alert.instanceId}
                        alert={alert}
                        onClick={handleAlertClick}
                      />
                    ))
                  )}
                </div>
              </div>

              {/* Info Panel */}
              <div className="hidden lg:block">
                <div className="bg-cyber/80 border border-neon/20 rounded-lg p-4 h-full">
                  <h2 className="text-neon font-bold mb-4">SYSTEM STATUS</h2>
                  <div className="space-y-4 font-mono text-sm">
                    <div>
                      <div className="text-gray-500">DEFCON LEVEL</div>
                      <div className={`text-2xl font-bold ${
                        defcon === 1 ? 'text-danger' :
                        defcon === 2 ? 'text-orange-500' :
                        defcon === 3 ? 'text-warning' :
                        defcon === 4 ? 'text-info' : 'text-neon'
                      }`}>{defcon}</div>
                    </div>
                    <div>
                      <div className="text-gray-500">CURRENT RANK</div>
                      <div className="text-lg text-white">{rank}</div>
                    </div>
                    <div>
                      <div className="text-gray-500">DIFFICULTY</div>
                      <div className="text-lg text-white uppercase">{difficulty}</div>
                    </div>
                    <div className="pt-4 border-t border-gray-800">
                      <div className="text-gray-500 mb-2">QUICK REFERENCE</div>
                      <ul className="text-xs text-gray-400 space-y-1">
                        <li>• Click alerts to respond</li>
                        <li>• Build combos for bonus points</li>
                        <li>• Watch the timer bar</li>
                        <li>• Don't let meters hit 0%</li>
                      </ul>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <TerminalLog logs={logs} />

          {selectedAlert && (
            <ActionPanel 
              alert={selectedAlert}
              onAction={handleAction}
              onClose={handleClosePanel}
            />
          )}

          {explanation && (
            <ExplanationToast 
              correct={explanation.correct}
              explanation={explanation.text}
              onClose={() => setExplanation(null)}
            />
          )}

          {gameState === 'paused' && (
            <div className="fixed inset-0 bg-black/80 z-50 flex items-center justify-center">
              <div className="text-center">
                <h2 className="text-4xl font-bold text-neon mb-4">PAUSED</h2>
                <button
                  onClick={togglePause}
                  className="px-8 py-3 bg-neon text-cyber font-bold rounded-lg hover:bg-neon/90"
                >
                  RESUME
                </button>
              </div>
            </div>
          )}
        </>
      )}

      {gameState === 'gameover' && (
        <GameOverScreen 
          score={score}
          accuracy={accuracy}
          alertsHandled={alertsHandled}
          rank={rank}
          bestScore={bestScore}
          onRestart={restartGame}
          onMenu={goToMenu}
        />
      )}
    </div>
  );
}
