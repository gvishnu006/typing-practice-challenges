// Note: In an actual implementation, Howler config goes here.
// For this environment without actual audio files available locally initially,
// we will implement a mock manager or Web Audio API fallback to avoid crashes.

class SoundSystem {
  constructor() {
    this.enabled = true;
    this.volume = 0.5;
    
    // We'll use Web Audio API oscillators for fallback beeps
    this.audioCtx = null;
  }

  init() {
    if (!this.audioCtx) {
      const AudioContext = window.AudioContext || window.webkitAudioContext;
      if (AudioContext) {
        this.audioCtx = new AudioContext();
      }
    }
  }

  setEnabled(val) {
    this.enabled = val;
  }

  setVolume(val) {
    this.volume = val;
  }

  _playTone(freq, type = 'sine', duration = 0.1) {
    if (!this.enabled || !this.audioCtx) return;
    
    if (this.audioCtx.state === 'suspended') {
      this.audioCtx.resume();
    }

    const osc = this.audioCtx.createOscillator();
    const gainNode = this.audioCtx.createGain();

    osc.type = type;
    osc.frequency.setValueAtTime(freq, this.audioCtx.currentTime);
    
    gainNode.gain.setValueAtTime(this.volume, this.audioCtx.currentTime);
    gainNode.gain.exponentialRampToValueAtTime(0.01, this.audioCtx.currentTime + duration);

    osc.connect(gainNode);
    gainNode.connect(this.audioCtx.destination);

    osc.start();
    osc.stop(this.audioCtx.currentTime + duration);
  }

  playKeypress() {
    // Soft high-pitched pop
    this._playTone(600, 'sine', 0.05);
  }

  playError() {
    // Low double beep
    this._playTone(200, 'sawtooth', 0.1);
    setTimeout(() => this._playTone(180, 'sawtooth', 0.15), 50);
  }

  playSuccess() {
    // Ascending major chord arpeggio effect
    this._playTone(440, 'sine', 0.2); // A
    setTimeout(() => this._playTone(554.37, 'sine', 0.2), 100); // C#
    setTimeout(() => this._playTone(659.25, 'sine', 0.4), 200); // E
  }

  playLevelUp() {
    this._playTone(523.25, 'square', 0.1); // C5
    setTimeout(() => this._playTone(659.25, 'square', 0.1), 100); // E5
    setTimeout(() => this._playTone(783.99, 'square', 0.1), 200); // G5
    setTimeout(() => this._playTone(1046.50, 'square', 0.4), 300); // C6
  }

  playCountdown() {
    this._playTone(440, 'triangle', 0.1);
  }
  
  playGo() {
    this._playTone(880, 'triangle', 0.3);
  }
}

export const soundManager = new SoundSystem();
