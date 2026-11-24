// Sintetizador de audio nativo Web Audio API con ritmo tropical y efectos de sonido
// No requiere descargas de archivos externos y funciona sin problemas de CORS

class TropicalSoundEngine {
  constructor() {
    this.ctx = null;
    this.isPlaying = false;
    this.timer = null;
    this.masterGain = null;
    this.step = 0;
  }

  init() {
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      this.ctx = new AudioCtx();
      this.masterGain = this.ctx.createGain();
      this.masterGain.gain.value = 0.12; // volumen suave y agradable
      this.masterGain.connect(this.ctx.destination);
    }
    if (this.ctx.state === 'suspended') {
      this.ctx.resume();
    }
  }

  // Melodía alegre y tropical inspirada en cumbia amazónica / son loretano
  playNote(freq, type = 'sine', duration = 0.22, gainLevel = 0.18, pan = 0) {
    if (!this.ctx || !this.isPlaying) return;

    try {
      const osc = this.ctx.createOscillator();
      const noteGain = this.ctx.createGain();

      osc.type = type; // 'sine' o 'triangle' para sonido de flauta o marimba de chonta
      osc.frequency.setValueAtTime(freq, this.ctx.currentTime);

      noteGain.gain.setValueAtTime(gainLevel, this.ctx.currentTime);
      noteGain.gain.exponentialRampToValueAtTime(0.001, this.ctx.currentTime + duration);

      osc.connect(noteGain);
      noteGain.connect(this.masterGain);

      osc.start();
      osc.stop(this.ctx.currentTime + duration);
    } catch (e) {
      console.warn('Audio note error', e);
    }
  }

  // Golpe suave de percusión amazónica (bombo y maraca)
  playPercussion(isDownbeat) {
    if (!this.ctx || !this.isPlaying) return;

    try {
      // Bombo suave
      if (isDownbeat) {
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();
        osc.frequency.setValueAtTime(110, this.ctx.currentTime);
        osc.frequency.exponentialRampToValueAtTime(45, this.ctx.currentTime + 0.18);
        gain.gain.setValueAtTime(0.25, this.ctx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.001, this.ctx.currentTime + 0.18);
        osc.connect(gain);
        gain.connect(this.masterGain);
        osc.start();
        osc.stop(this.ctx.currentTime + 0.18);
      } else {
        // Shaker / maraca
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(700, this.ctx.currentTime);
        gain.gain.setValueAtTime(0.05, this.ctx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.001, this.ctx.currentTime + 0.08);
        osc.connect(gain);
        gain.connect(this.masterGain);
        osc.start();
        osc.stop(this.ctx.currentTime + 0.08);
      }
    } catch (e) {
      // ignore
    }
  }

  start() {
    this.init();
    if (this.isPlaying) return;
    this.isPlaying = true;

    // Escala pentatónica tropical loretana (Frequencies en Hz: Do, Re, Mi, Sol, La, Do5)
    // C4, D4, E4, G4, A4, C5, D5, E5
    const melody = [
      523.25, // C5
      659.25, // E5
      783.99, // G5
      659.25, // E5
      587.33, // D5
      523.25, // C5
      440.00, // A4
      523.25, // C5
      392.00, // G4
      440.00, // A4
      523.25, // C5
      659.25, // E5
      587.33, // D5
      523.25, // C5
      392.00, // G4
      440.00  // A4
    ];

    const bass = [
      130.81, 130.81, 164.81, 196.00,
      174.61, 174.61, 196.00, 220.00
    ];

    const stepDuration = 220; // milisegundos por corchea (ritmo alegre y bailable)

    this.timer = setInterval(() => {
      if (!this.isPlaying) return;

      const noteFreq = melody[this.step % melody.length];
      const bassFreq = bass[Math.floor(this.step / 2) % bass.length];

      // Flauta / Marimba
      this.playNote(noteFreq, 'triangle', 0.20, 0.14);

      // Línea de bajo tropical
      if (this.step % 2 === 0) {
        this.playNote(bassFreq, 'sine', 0.32, 0.18);
      }

      // Percusión
      this.playPercussion(this.step % 4 === 0);

      this.step = (this.step + 1) % 64;
    }, stepDuration);
  }

  stop() {
    this.isPlaying = false;
    if (this.timer) {
      clearInterval(this.timer);
      this.timer = null;
    }
  }

  toggle() {
    if (this.isPlaying) {
      this.stop();
      return false;
    } else {
      this.start();
      return true;
    }
  }

  // Efecto de sonido: Moneda de 1 Sol cayendo / tintineo
  playCoinChime() {
    this.init();
    try {
      const now = this.ctx.currentTime;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();

      osc.type = 'sine';
      osc.frequency.setValueAtTime(987.77, now); // B5
      osc.frequency.exponentialRampToValueAtTime(1318.51, now + 0.08); // E6

      gain.gain.setValueAtTime(0.2, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.28);

      osc.connect(gain);
      gain.connect(this.masterGain);

      osc.start();
      osc.stop(now + 0.28);
    } catch (e) {
      // ignore
    }
  }

  // Efecto de sonido: Ruleta girando (tic tac)
  playTick() {
    this.init();
    try {
      const now = this.ctx.currentTime;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();

      osc.type = 'triangle';
      osc.frequency.setValueAtTime(800, now);
      gain.gain.setValueAtTime(0.08, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.04);

      osc.connect(gain);
      gain.connect(this.masterGain);

      osc.start();
      osc.stop(now + 0.04);
    } catch (e) {
      // ignore
    }
  }

  // Efecto de sonido: Fanfarria de premio o éxito
  playWinFanfare() {
    this.init();
    try {
      const chords = [523.25, 659.25, 783.99, 1046.50]; // Acorde mayor
      chords.forEach((freq, idx) => {
        setTimeout(() => {
          this.playNote(freq, 'triangle', 0.45, 0.22);
        }, idx * 110);
      });
    } catch (e) {
      // ignore
    }
  }
}

export const soundEngine = new TropicalSoundEngine();

