/* Penguin Panic v2.0 — Procedural 16-Bit Web Audio Chiptune SFX Synthesizer */
(function () {
  'use strict';

  var ctx = null;
  var muted = false;
  var noiseBuffer = null;

  function ensureContext() {
    if (muted) return null;
    if (!ctx) {
      var AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return null;
      try {
        ctx = new AudioCtx();
      } catch (e) {
        return null;
      }
    }
    if (ctx && ctx.state === 'suspended') {
      try {
        ctx.resume();
      } catch (e) {
        // Ignore autoplay lock before user gesture
      }
    }
    return ctx;
  }

  function getNoiseBuffer(ac) {
    if (noiseBuffer && noiseBuffer.sampleRate === ac.sampleRate) return noiseBuffer;
    var length = Math.floor(ac.sampleRate * 0.8);
    var buffer = ac.createBuffer(1, length, ac.sampleRate);
    var data = buffer.getChannelData(0);
    // 16-bit LFSR-flavored crunchy noise
    var lfsr = 0xace1;
    for (var i = 0; i < length; i++) {
      var bit = ((lfsr >> 0) ^ (lfsr >> 2) ^ (lfsr >> 3) ^ (lfsr >> 5)) & 1;
      lfsr = (lfsr >> 1) | (bit << 15);
      data[i] = ((lfsr & 0xff) / 127.5) - 1;
    }
    noiseBuffer = buffer;
    return buffer;
  }

  function playTone(opts) {
    var ac = ensureContext();
    if (!ac) return;
    var now = ac.currentTime + (opts.delay || 0);
    var dur = opts.duration || 0.1;
    var osc = ac.createOscillator();
    var gain = ac.createGain();
    osc.type = opts.type || 'square';
    osc.frequency.setValueAtTime(opts.freq || 440, now);
    if (opts.freqMid) {
      osc.frequency.exponentialRampToValueAtTime(Math.max(20, opts.freqMid), now + dur * (opts.midAt || 0.45));
    }
    if (opts.freqEnd && opts.freqEnd !== opts.freq) {
      if (opts.linear) {
        osc.frequency.linearRampToValueAtTime(opts.freqEnd, now + dur);
      } else {
        osc.frequency.exponentialRampToValueAtTime(Math.max(20, opts.freqEnd), now + dur);
      }
    }
    var vol = opts.volume !== undefined ? opts.volume : 0.12;
    var attack = opts.attack || 0.004;
    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.linearRampToValueAtTime(vol, now + attack);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + dur);

    if (opts.filterFreq) {
      var flt = ac.createBiquadFilter();
      flt.type = opts.filterType || 'bandpass';
      flt.frequency.setValueAtTime(opts.filterFreq, now);
      if (opts.filterQ) flt.Q.setValueAtTime(opts.filterQ, now);
      osc.connect(flt);
      flt.connect(gain);
    } else {
      osc.connect(gain);
    }
    gain.connect(ac.destination);
    osc.start(now);
    osc.stop(now + dur + 0.02);
  }

  function playNoise(opts) {
    var ac = ensureContext();
    if (!ac) return;
    var now = ac.currentTime + (opts.delay || 0);
    var dur = opts.duration || 0.12;
    var src = ac.createBufferSource();
    src.buffer = getNoiseBuffer(ac);

    var filter = ac.createBiquadFilter();
    filter.type = opts.filterType || 'bandpass';
    filter.frequency.setValueAtTime(opts.freq || 1200, now);
    if (opts.freqEnd) {
      filter.frequency.exponentialRampToValueAtTime(Math.max(40, opts.freqEnd), now + dur);
    }
    if (opts.q) filter.Q.setValueAtTime(opts.q, now);

    var gain = ac.createGain();
    var vol = opts.volume !== undefined ? opts.volume : 0.14;
    var attack = opts.attack || 0.004;
    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.linearRampToValueAtTime(vol, now + attack);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + dur);

    src.connect(filter);
    filter.connect(gain);
    gain.connect(ac.destination);
    src.start(now);
    src.stop(now + dur + 0.02);
  }

  var PenguinAudio = {
    unlock: function () {
      ensureContext();
    },

    isMuted: function () {
      return muted;
    },

    setMuted: function (value) {
      muted = !!value;
      return muted;
    },

    toggleMute: function () {
      muted = !muted;
      if (!muted) {
        ensureContext();
        this.uiMove();
      }
      return muted;
    },

    weapon: function (id) {
      switch (id) {
        case 0: // Pulse — crisp sci-fi energy bolt
          playTone({ type: 'square', freq: 940, freqEnd: 290, duration: 0.085, volume: 0.10 });
          playTone({ type: 'triangle', freq: 490, freqEnd: 180, duration: 0.06, volume: 0.08 });
          break;
        case 1: // Rapid — snappy SMG pop
          playTone({ type: 'square', freq: 660, freqEnd: 225, duration: 0.045, volume: 0.09 });
          playNoise({ filterType: 'highpass', freq: 1800, duration: 0.038, volume: 0.09 });
          break;
        case 2: // Heavy Gun — deep magnum cannon
          playTone({ type: 'sawtooth', freq: 270, freqEnd: 54, duration: 0.18, volume: 0.16 });
          playTone({ type: 'square', freq: 165, freqEnd: 44, duration: 0.16, volume: 0.12 });
          playNoise({ filterType: 'lowpass', freq: 1500, freqEnd: 260, duration: 0.16, volume: 0.19 });
          break;
        case 3: // Railgun — piercing electric discharge
          playTone({ type: 'sawtooth', freq: 1720, freqEnd: 205, duration: 0.23, volume: 0.14 });
          playTone({ type: 'square', freq: 1160, freqEnd: 135, duration: 0.20, volume: 0.10, delay: 0.015 });
          playNoise({ filterType: 'bandpass', freq: 3400, freqEnd: 680, q: 1.8, duration: 0.19, volume: 0.17 });
          break;
        case 4: // Launcher — rocket ignition whoosh
          playTone({ type: 'triangle', freq: 165, freqEnd: 48, duration: 0.17, volume: 0.17 });
          playNoise({ filterType: 'bandpass', freq: 400, freqEnd: 1600, q: 1.2, duration: 0.23, volume: 0.16 });
          break;
        case 5: // Machine Gun — heavy rapid chug
          playTone({ type: 'square', freq: 470, freqEnd: 150, duration: 0.045, volume: 0.095 });
          playNoise({ filterType: 'bandpass', freq: 1550, freqEnd: 620, q: 1.0, duration: 0.042, volume: 0.115 });
          break;
        case 6: // Shotgun — wide scatter blast
          playTone({ type: 'triangle', freq: 215, freqEnd: 45, duration: 0.17, volume: 0.19 });
          playNoise({ filterType: 'lowpass', freq: 2500, freqEnd: 320, duration: 0.20, volume: 0.23 });
          break;
        default:
          playTone({ type: 'square', freq: 720, freqEnd: 280, duration: 0.08, volume: 0.10 });
          break;
      }
    },

    explosion: function () {
      playTone({ type: 'sawtooth', freq: 125, freqEnd: 24, duration: 0.36, volume: 0.20 });
      playTone({ type: 'triangle', freq: 92, freqEnd: 22, duration: 0.38, volume: 0.21 });
      playNoise({ filterType: 'lowpass', freq: 1700, freqEnd: 130, duration: 0.40, volume: 0.25 });
    },

    hit: function (heavy) {
      if (heavy) {
        playTone({ type: 'sawtooth', freq: 230, freqEnd: 58, duration: 0.13, volume: 0.16 });
        playNoise({ filterType: 'lowpass', freq: 1150, freqEnd: 240, duration: 0.10, volume: 0.17 });
      } else {
        playTone({ type: 'square', freq: 330, freqEnd: 110, duration: 0.065, volume: 0.105 });
        playNoise({ filterType: 'bandpass', freq: 1450, duration: 0.048, volume: 0.095 });
      }
    },

    jump: function () {
      playTone({ type: 'square', freq: 250, freqEnd: 560, duration: 0.095, volume: 0.085 });
    },

    doubleJump: function () {
      playTone({ type: 'square', freq: 410, freqEnd: 780, duration: 0.08, volume: 0.085 });
      playTone({ type: 'triangle', freq: 620, freqEnd: 980, duration: 0.08, delay: 0.03, volume: 0.07 });
    },

    dash: function () {
      playNoise({ filterType: 'highpass', freq: 900, freqEnd: 3200, duration: 0.11, volume: 0.11 });
      playTone({ type: 'square', freq: 520, freqEnd: 880, duration: 0.075, volume: 0.08 });
    },

    bellySlide: function () {
      playNoise({ filterType: 'bandpass', freq: 1900, freqEnd: 520, q: 1.1, duration: 0.22, volume: 0.15 });
      playTone({ type: 'triangle', freq: 320, freqEnd: 540, duration: 0.13, volume: 0.09 });
      playTone({ type: 'square', freq: 220, freqEnd: 360, duration: 0.09, delay: 0.04, volume: 0.06 });
    },

    floeScrape: function () {
      // Crisp 16-bit ice-slab shove & frost scrape (~0.16s)
      playNoise({ filterType: 'bandpass', freq: 1850, freqEnd: 520, q: 1.6, duration: 0.16, volume: 0.16 });
      playTone({ type: 'sawtooth', freq: 195, freqEnd: 88, duration: 0.13, volume: 0.11 });
      playTone({ type: 'triangle', freq: 620, freqEnd: 290, duration: 0.09, delay: 0.02, volume: 0.08 });
    },

    bellySlamDive: function () {
      playTone({ type: 'sawtooth', freq: 520, freqEnd: 130, duration: 0.18, volume: 0.10 });
      playNoise({ filterType: 'bandpass', freq: 1400, freqEnd: 350, q: 1.2, duration: 0.16, volume: 0.09 });
    },

    bellySlam: function () {
      playTone({ type: 'sawtooth', freq: 140, freqEnd: 28, duration: 0.28, volume: 0.21 });
      playTone({ type: 'triangle', freq: 98, freqEnd: 24, duration: 0.30, volume: 0.22 });
      playNoise({ filterType: 'lowpass', freq: 1350, freqEnd: 140, duration: 0.26, volume: 0.23 });
    },

    snowballToss: function () {
      playTone({ type: 'triangle', freq: 760, freqEnd: 410, duration: 0.085, volume: 0.10 });
      playNoise({ filterType: 'highpass', freq: 2200, duration: 0.065, volume: 0.09 });
    },

    snowballChill: function () {
      playTone({ type: 'square', freq: 1174.66, duration: 0.07, volume: 0.085 });
      playTone({ type: 'triangle', freq: 1567.98, duration: 0.10, delay: 0.04, volume: 0.095 });
      playTone({ type: 'square', freq: 2093.0, duration: 0.11, delay: 0.08, volume: 0.07 });
      playNoise({ filterType: 'highpass', freq: 2800, duration: 0.13, volume: 0.09 });
    },

    galeDeflect: function () {
      playNoise({ filterType: 'bandpass', freq: 950, freqEnd: 3100, q: 1.4, duration: 0.16, volume: 0.14 });
      playTone({ type: 'square', freq: 587.33, freqEnd: 1318.51, duration: 0.12, volume: 0.11 });
      playTone({ type: 'triangle', freq: 880, freqEnd: 1760, duration: 0.12, delay: 0.03, volume: 0.09 });
    },

    orcaSplash: function () {
      playTone({ type: 'sawtooth', freq: 120, freqMid: 340, freqEnd: 88, midAt: 0.4, duration: 0.42, volume: 0.15 });
      playTone({ type: 'triangle', freq: 240, freqMid: 520, freqEnd: 165, midAt: 0.35, duration: 0.38, delay: 0.03, volume: 0.13 });
      playNoise({ filterType: 'bandpass', freq: 1650, freqEnd: 240, q: 0.8, duration: 0.48, volume: 0.24 });
    },

    blizzardChime: function () {
      playNoise({ filterType: 'bandpass', freq: 650, freqEnd: 1850, q: 2.2, duration: 0.55, volume: 0.15 });
      var notes = [659.25, 783.99, 987.77, 1318.51];
      for (var i = 0; i < notes.length; i++) {
        playTone({ type: 'triangle', freq: notes[i], duration: 0.14, delay: i * 0.065, volume: 0.08 });
      }
    },

    goldenCrate: function () {
      var notes = [523.25, 659.25, 783.99, 1046.5, 1318.51, 1567.98];
      for (var i = 0; i < notes.length; i++) {
        playTone({ type: 'square', freq: notes[i], duration: 0.095, delay: i * 0.048, volume: 0.095 });
        playTone({ type: 'triangle', freq: notes[i] * 0.5, duration: 0.11, delay: i * 0.048, volume: 0.08 });
      }
    },

    iceCrack: function () {
      playTone({ type: 'square', freq: 1950, freqEnd: 780, duration: 0.055, volume: 0.09 });
      playTone({ type: 'square', freq: 1620, freqEnd: 620, duration: 0.06, delay: 0.08, volume: 0.085 });
      playNoise({ filterType: 'highpass', freq: 2600, duration: 0.09, volume: 0.11 });
    },

    iceShatter: function () {
      playNoise({ filterType: 'bandpass', freq: 2800, freqEnd: 520, q: 1.0, duration: 0.28, volume: 0.19 });
      var notes = [1760, 1396.91, 1174.66, 880];
      for (var i = 0; i < notes.length; i++) {
        playTone({ type: 'square', freq: notes[i], freqEnd: notes[i] * 0.7, duration: 0.075, delay: i * 0.032, volume: 0.075 });
      }
    },

    auroraChime: function () {
      var notes = [440, 554.37, 659.25, 880, 1108.73];
      for (var i = 0; i < notes.length; i++) {
        playTone({ type: 'triangle', freq: notes[i], duration: 0.22, delay: i * 0.06, volume: 0.09 });
        playTone({ type: 'sine', freq: notes[i] * 1.5, duration: 0.18, delay: i * 0.06 + 0.02, volume: 0.045 });
      }
    },

    noot: function () {
      var shift = 0.94 + Math.random() * 0.14;
      // Classic nasal retro penguin NOOT! honk
      playTone({
        type: 'sawtooth',
        freq: 430 * shift,
        freqMid: 650 * shift,
        freqEnd: 510 * shift,
        midAt: 0.32,
        duration: 0.14,
        volume: 0.14,
        filterType: 'bandpass',
        filterFreq: 1350 * shift,
        filterQ: 2.8
      });
      playTone({
        type: 'square',
        freq: 860 * shift,
        freqMid: 1220 * shift,
        freqEnd: 940 * shift,
        midAt: 0.30,
        duration: 0.11,
        delay: 0.01,
        volume: 0.065,
        filterType: 'bandpass',
        filterFreq: 1850 * shift,
        filterQ: 2.2
      });
    },

    finalKo: function () {
      playTone({ type: 'sawtooth', freq: 190, freqEnd: 26, duration: 0.52, volume: 0.22 });
      playTone({ type: 'triangle', freq: 110, freqEnd: 22, duration: 0.56, volume: 0.24 });
      playNoise({ filterType: 'lowpass', freq: 2100, freqEnd: 110, duration: 0.54, volume: 0.26 });
      playTone({ type: 'square', freq: 523.25, duration: 0.18, delay: 0.14, volume: 0.09 });
      playTone({ type: 'square', freq: 783.99, duration: 0.28, delay: 0.24, volume: 0.10 });
    },

    crateLand: function () {
      playTone({ type: 'triangle', freq: 185, freqEnd: 75, duration: 0.09, volume: 0.12 });
      playNoise({ filterType: 'lowpass', freq: 720, duration: 0.07, volume: 0.09 });
    },

    cratePickup: function () {
      var notes = [523.25, 659.25, 783.99, 1046.5];
      for (var i = 0; i < notes.length; i++) {
        playTone({
          type: 'square',
          freq: notes[i],
          duration: 0.075,
          delay: i * 0.048,
          volume: 0.095
        });
      }
    },

    splash: function () {
      playNoise({ filterType: 'bandpass', freq: 1400, freqEnd: 260, q: 0.9, duration: 0.42, volume: 0.22 });
      playTone({ type: 'triangle', freq: 340, freqEnd: 90, duration: 0.22, volume: 0.12 });
      playTone({ type: 'sine', freq: 520, freqEnd: 240, duration: 0.12, delay: 0.08, volume: 0.08 });
      playTone({ type: 'sine', freq: 680, freqEnd: 310, duration: 0.10, delay: 0.15, volume: 0.06 });
    },

    ringoutSide: function () {
      playTone({ type: 'sawtooth', freq: 520, freqEnd: 72, duration: 0.30, volume: 0.15 });
      playNoise({ filterType: 'lowpass', freq: 1800, freqEnd: 180, duration: 0.30, volume: 0.22 });
    },

    countdown: function (step) {
      if (step > 0) {
        playTone({ type: 'square', freq: 440, duration: 0.11, volume: 0.10 });
      } else {
        // GO! bright arcade chord
        playTone({ type: 'square', freq: 880, duration: 0.24, volume: 0.10 });
        playTone({ type: 'square', freq: 1108.73, duration: 0.24, delay: 0.02, volume: 0.08 });
        playTone({ type: 'triangle', freq: 1318.51, duration: 0.26, delay: 0.04, volume: 0.09 });
      }
    },

    uiMove: function () {
      playTone({ type: 'square', freq: 660, freqEnd: 740, duration: 0.032, volume: 0.065 });
    },

    uiConfirm: function () {
      playTone({ type: 'square', freq: 587.33, duration: 0.055, volume: 0.08 });
      playTone({ type: 'square', freq: 880, duration: 0.09, delay: 0.045, volume: 0.085 });
    },

    uiCancel: function () {
      playTone({ type: 'square', freq: 440, duration: 0.05, volume: 0.075 });
      playTone({ type: 'square', freq: 293.66, duration: 0.08, delay: 0.04, volume: 0.075 });
    },

    victory: function () {
      var melody = [
        { f: 523.25, d: 0.10, t: 0.00 },
        { f: 659.25, d: 0.10, t: 0.10 },
        { f: 783.99, d: 0.10, t: 0.20 },
        { f: 1046.5, d: 0.18, t: 0.30 },
        { f: 783.99, d: 0.10, t: 0.50 },
        { f: 1046.5, d: 0.36, t: 0.62 }
      ];
      var bass = [
        { f: 261.63, d: 0.28, t: 0.00 },
        { f: 329.63, d: 0.28, t: 0.30 },
        { f: 261.63, d: 0.38, t: 0.62 }
      ];
      for (var i = 0; i < melody.length; i++) {
        playTone({
          type: 'square',
          freq: melody[i].f,
          duration: melody[i].d,
          delay: melody[i].t,
          volume: 0.095
        });
      }
      for (var j = 0; j < bass.length; j++) {
        playTone({
          type: 'triangle',
          freq: bass[j].f,
          duration: bass[j].d,
          delay: bass[j].t,
          volume: 0.11
        });
      }
    }
  };

  window.PenguinAudio = PenguinAudio;
})();
