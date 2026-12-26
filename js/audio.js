/* ==========================================================================
   LUXEA — OPTIONAL USER-CONTROLLED MUSIC ENGINE
   Never auto-plays before user interaction.
   Supports custom MP3 URLs per customer invitation, and provides gentle,
   culturally tailored ambient Web Audio soundscapes as zero-dependency demos.
   ========================================================================== */

window.LuxeaAudio = (function () {
  let ctx = null;
  let masterGain = null;
  let loopTimer = null;
  let htmlAudio = null;
  let isPlaying = false;
  let isMuted = false;
  let currentStyle = 'modern';
  let currentVolume = 0.28;
  let stepIndex = 0;

  /* Gentle pentatonic / modal frequency sets (Hz) */
  const SCALES = {
    hindu: [220.0, 246.94, 293.66, 329.63, 392.0, 440.0, 523.25],     // Warm Bhupali-inspired
    kerala: [261.63, 293.66, 329.63, 392.0, 440.0, 523.25, 587.33],   // Serene Mohanam-inspired
    muslim: [196.0, 220.0, 246.94, 293.66, 329.63, 392.0, 440.0],     // Calm Hijaz/ambient feel
    sikh: [246.94, 277.18, 329.63, 369.99, 440.0, 493.88, 554.37],    // Uplifting warm drone
    christian: [261.63, 329.63, 392.0, 493.88, 523.25, 659.25],       // Harp Cmaj7 voicings
    modern: [220.0, 261.63, 329.63, 392.0, 440.0, 493.88, 523.25]     // Velvet Am9 piano feel
  };

  function ensureContext() {
    if (!ctx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return false;
      ctx = new AudioCtx();
      masterGain = ctx.createGain();
      masterGain.gain.value = isMuted ? 0 : currentVolume;
      masterGain.connect(ctx.destination);
    }
    if (ctx.state === 'suspended') {
      ctx.resume().catch(() => {});
    }
    return true;
  }

  function playNote(freq, duration, type, peak) {
    if (!ctx || !masterGain || isMuted) return;
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const env = ctx.createGain();
    osc.type = type || 'sine';
    osc.frequency.setValueAtTime(freq, now);

    env.gain.setValueAtTime(0.0001, now);
    env.gain.exponentialRampToValueAtTime(peak || 0.14, now + 0.08);
    env.gain.exponentialRampToValueAtTime(0.0001, now + duration);

    const filter = ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(type === 'triangle' ? 1400 : 1800, now);

    osc.connect(filter);
    filter.connect(env);
    env.connect(masterGain);

    osc.start(now);
    osc.stop(now + duration + 0.05);
  }

  function playPatternTick() {
    if (!isPlaying || isMuted) return;
    const scale = SCALES[currentStyle] || SCALES.modern;
    const pattern = [0, 2, 4, 3, 5, 2, 4, 1];
    const idx = pattern[stepIndex % pattern.length];
    const freq = scale[idx % scale.length];

    // Warm drone bed every 4 beats
    if (stepIndex % 4 === 0) {
      playNote(scale[0] / 2, 4.6, 'sine', 0.10);
      playNote(scale[3 % scale.length] / 2, 4.4, 'triangle', 0.045);
    }

    // Soft plucked melody note
    const wave = currentStyle === 'muslim' ? 'triangle' : 'sine';
    playNote(freq, currentStyle === 'christian' ? 2.6 : 2.1, wave, 0.09);

    // Subtle shimmer harmonic
    if (stepIndex % 3 === 1 && (currentStyle === 'kerala' || currentStyle === 'hindu' || currentStyle === 'christian')) {
      setTimeout(() => {
        if (isPlaying && !isMuted) {
          playNote(freq * 2, 1.5, 'sine', 0.025);
        }
      }, 280);
    }

    stepIndex += 1;
  }

  function stopSynth() {
    if (loopTimer) {
      clearInterval(loopTimer);
      loopTimer = null;
    }
  }

  function stopHtmlAudio() {
    if (htmlAudio) {
      try {
        htmlAudio.pause();
        htmlAudio.currentTime = 0;
      } catch (e) {}
      htmlAudio = null;
    }
  }

  return {
    play(style, customUrl) {
      currentStyle = style || 'modern';
      stopSynth();
      stopHtmlAudio();

      if (customUrl) {
        try {
          htmlAudio = new Audio(customUrl);
          htmlAudio.loop = true;
          htmlAudio.volume = isMuted ? 0 : currentVolume;
          htmlAudio.play().then(() => { isPlaying = true; }).catch(() => { isPlaying = false; });
          return true;
        } catch (e) {}
      }

      if (!ensureContext()) return false;
      isPlaying = true;
      stepIndex = 0;
      playPatternTick();
      const tempoMs = currentStyle === 'sikh' ? 920 : currentStyle === 'muslim' ? 1150 : 1040;
      loopTimer = setInterval(playPatternTick, tempoMs);
      return true;
    },

    pause() {
      isPlaying = false;
      stopSynth();
      if (htmlAudio) {
        try { htmlAudio.pause(); } catch (e) {}
      }
    },

    toggle(style, customUrl) {
      if (isPlaying) {
        this.pause();
        return false;
      }
      return this.play(style || currentStyle, customUrl);
    },

    toggleMute() {
      isMuted = !isMuted;
      if (masterGain && ctx) {
        masterGain.gain.setTargetAtTime(isMuted ? 0 : currentVolume, ctx.currentTime, 0.08);
      }
      if (htmlAudio) htmlAudio.muted = isMuted;
      return isMuted;
    },

    stop() {
      this.pause();
      stopHtmlAudio();
    },

    getState() {
      return { isPlaying, isMuted, currentStyle };
    },

    getLabel(style) {
      const cfg = window.LUXEA_CONFIG?.audio?.soundscapes?.[style || currentStyle];
      return cfg ? cfg.label : 'Soft Instrumental Theme';
    }
  };
})();
