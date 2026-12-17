// =========================================================================
// BỘ TỔNG HỢP ÂM THANH 8-BIT WEB AUDIO API (KHÔNG CẦN FILE MP3)
// =========================================================================
window.RetroAudio = (function () {
  let audioCtx = null;
  let muted = true;
  let bgTimer = null;
  let bgStep = 0;

  // Giai điệu Happy Birthday phối 8-bit: [tần số Hz, thời lượng ms]
  const MELODY = [
    [262, 220], [262, 180], [294, 400], [262, 400], [349, 400], [330, 700],
    [262, 220], [262, 180], [294, 400], [262, 400], [392, 400], [349, 700],
    [262, 220], [262, 180], [523, 400], [440, 400], [349, 400], [330, 400], [294, 600],
    [466, 220], [466, 180], [440, 400], [349, 400], [392, 400], [349, 800]
  ];

  function ensureContext() {
    if (!audioCtx) {
      const Ctx = window.AudioContext || window.webkitAudioContext;
      if (Ctx) {
        audioCtx = new Ctx();
      }
    }
    if (audioCtx && audioCtx.state === 'suspended') {
      audioCtx.resume();
    }
  }

  function playTone(freq, durMs, type, vol) {
    if (muted || !audioCtx || freq <= 0) return;
    const now = audioCtx.currentTime;
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    osc.type = type || 'square';
    osc.frequency.setValueAtTime(freq, now);
    gain.gain.setValueAtTime(vol || 0.045, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + durMs / 1000);
    osc.connect(gain);
    gain.connect(audioCtx.destination);
    osc.start(now);
    osc.stop(now + durMs / 1000 + 0.02);
  }

  function scheduleNextNote() {
    if (muted) return;
    const note = MELODY[bgStep % MELODY.length];
    playTone(note[0], note[1] * 0.85, 'triangle', 0.035);
    bgStep++;
    bgTimer = setTimeout(scheduleNextNote, note[1]);
  }

  function startBgMusic() {
    stopBgMusic();
    if (muted) return;
    ensureContext();
    scheduleNextNote();
  }

  function stopBgMusic() {
    if (bgTimer) {
      clearTimeout(bgTimer);
      bgTimer = null;
    }
  }

  return {
    isMuted: function () {
      return muted;
    },
    unlock: function () {
      ensureContext();
      if (muted) {
        muted = false;
        startBgMusic();
      }
    },
    toggleMute: function () {
      ensureContext();
      muted = !muted;
      if (!muted) {
        this.select();
        startBgMusic();
      } else {
        stopBgMusic();
      }
      return muted;
    },
    blip: function () {
      playTone(580, 35, 'square', 0.025);
    },
    select: function () {
      playTone(523, 70, 'square', 0.05);
      setTimeout(function () {
        playTone(784, 110, 'square', 0.05);
      }, 65);
    },
    candle: function () {
      playTone(440, 80, 'triangle', 0.06);
      setTimeout(function () {
        playTone(660, 120, 'triangle', 0.05);
      }, 70);
    },
    troll: function () {
      playTone(210, 90, 'sawtooth', 0.04);
      setTimeout(function () {
        playTone(165, 130, 'sawtooth', 0.04);
      }, 85);
    },
    victory: function () {
      const notes = [523, 659, 784, 1046];
      notes.forEach(function (freq, idx) {
        setTimeout(function () {
          playTone(freq, idx === 3 ? 350 : 110, 'square', 0.06);
        }, idx * 115);
      });
    }
  };
})();
