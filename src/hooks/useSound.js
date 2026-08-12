import { useCallback, useRef } from 'react';

export function useSound(muted) {
  const audioContextRef = useRef(null);

  const getAudioContext = useCallback(() => {
    if (!audioContextRef.current) {
      audioContextRef.current = new (window.AudioContext || window.webkitAudioContext)();
    }
    return audioContextRef.current;
  }, []);

  const playTone = useCallback((frequency, duration, type = 'sine', volume = 0.3) => {
    if (muted) return;
    
    try {
      const ctx = getAudioContext();
      const oscillator = ctx.createOscillator();
      const gainNode = ctx.createGain();
      
      oscillator.connect(gainNode);
      gainNode.connect(ctx.destination);
      
      oscillator.frequency.value = frequency;
      oscillator.type = type;
      
      gainNode.gain.setValueAtTime(volume, ctx.currentTime);
      gainNode.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + duration);
      
      oscillator.start(ctx.currentTime);
      oscillator.stop(ctx.currentTime + duration);
    } catch (e) {
      console.warn('Audio playback failed:', e);
    }
  }, [muted, getAudioContext]);

  const playAlert = useCallback(() => {
    playTone(880, 0.15, 'square', 0.2);
    setTimeout(() => playTone(660, 0.15, 'square', 0.2), 150);
  }, [playTone]);

  const playSuccess = useCallback(() => {
    playTone(523.25, 0.1, 'sine', 0.3);
    setTimeout(() => playTone(659.25, 0.1, 'sine', 0.3), 100);
    setTimeout(() => playTone(783.99, 0.2, 'sine', 0.3), 200);
  }, [playTone]);

  const playError = useCallback(() => {
    playTone(150, 0.3, 'sawtooth', 0.3);
    setTimeout(() => playTone(100, 0.4, 'sawtooth', 0.3), 250);
  }, [playTone]);

  const playTick = useCallback(() => {
    playTone(1200, 0.05, 'square', 0.1);
  }, [playTone]);

  const playGameOver = useCallback(() => {
    playTone(400, 0.3, 'sawtooth', 0.3);
    setTimeout(() => playTone(350, 0.3, 'sawtooth', 0.3), 300);
    setTimeout(() => playTone(300, 0.3, 'sawtooth', 0.3), 600);
    setTimeout(() => playTone(250, 0.5, 'sawtooth', 0.3), 900);
  }, [playTone]);

  const playVictory = useCallback(() => {
    playTone(523.25, 0.15, 'sine', 0.3);
    setTimeout(() => playTone(659.25, 0.15, 'sine', 0.3), 150);
    setTimeout(() => playTone(783.99, 0.15, 'sine', 0.3), 300);
    setTimeout(() => playTone(1046.50, 0.3, 'sine', 0.3), 450);
  }, [playTone]);

  return { playAlert, playSuccess, playError, playTick, playGameOver, playVictory };
}
