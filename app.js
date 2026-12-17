// =========================================================================
// LOGIC CHÍNH CHO THIỆP MỜI BIRTHDAY QUEST
// =========================================================================
(function () {
  const cfg = window.PARTY_CONFIG;
  const audio = window.RetroAudio;
  const fx = window.PixelEffects;

  // Khởi tạo hiệu ứng nền & Dress Code Showcase
  fx.initStarfield(document.getElementById('starfield'), 28);
  fx.initFireworks(document.getElementById('fxCanvas'));
  if (window.DressCodeGallery) {
    window.DressCodeGallery.init(document.getElementById('dressCodeGallery'), audio, fx);
  }

  function setText(id, value) {
    const el = document.getElementById(id);
    if (el) el.textContent = value;
  }

  // Nạp dữ liệu từ config.js vào giao diện
  document.title = 'Birthday Party — Sinh Nhật ' + cfg.hostName + ' LV.' + cfg.level;
  setText('editionBadge', cfg.badgeText);
  setText('titleHost', 'LEVEL UP! ' + cfg.hostName);
  setText('titleLevel', '— LV. ' + cfg.level + ' —');
  setText('dialogHostTag', 'CHỦ TIỆC: ' + cfg.hostName);
  setText('questTime', cfg.displayTime);
  setText('questVenue', cfg.venueName);
  setText('questDress', cfg.dressCode);
  setText('cardTitle', 'BIỆT ĐỘI SINH NHẬT ' + cfg.hostName + ' LV.' + cfg.level);
  setText('cardTime', '📅 ' + cfg.displayTime);
  setText('cardVenue', '📍 ' + cfg.venueName);

  // Render lộ trình 4 chặng & 3 chặng ẩn
  const timelineEl = document.getElementById('questTimeline');
  const secretTimelineEl = document.getElementById('secretTimeline');
  const btnUnlockSecret = document.getElementById('btnUnlockSecret');
  const schedule = Array.isArray(cfg.schedule) ? cfg.schedule : [];
  const secretSchedule = Array.isArray(cfg.secretSchedule) ? cfg.secretSchedule : [];

  function appendTimelineItems(targetEl, items, isSecret) {
    if (!targetEl) return;
    items.forEach(function (item) {
      const row = document.createElement('div');
      row.className = isSecret ? 'timeline-item secret-item' : 'timeline-item';

      const badge = document.createElement('span');
      badge.className = isSecret ? 'timeline-badge secret-badge' : 'timeline-badge';
      badge.textContent = item.step;

      const title = document.createElement('p');
      title.className = 'timeline-title';
      title.textContent = item.icon + ' ' + item.title;

      const detail = document.createElement('p');
      detail.className = 'timeline-detail';
      detail.textContent = item.detail;

      row.appendChild(badge);
      row.appendChild(title);
      row.appendChild(detail);
      targetEl.appendChild(row);
    });
  }

  appendTimelineItems(timelineEl, schedule, false);
  appendTimelineItems(secretTimelineEl, secretSchedule, true);

  let secretUnlocked = false;
  if (btnUnlockSecret && secretSchedule.length > 0) {
    btnUnlockSecret.addEventListener('click', function () {
      const isHidden = secretTimelineEl.classList.contains('hidden');
      if (isHidden) {
        secretTimelineEl.classList.remove('hidden');
        btnUnlockSecret.textContent = '🔓 XUYÊN MÀN ĐÊM';
        if (!secretUnlocked) {
          secretUnlocked = true;
          audio.candle();
          const rect = btnUnlockSecret.getBoundingClientRect();
          fx.spawnBurst(rect.left + rect.width / 2, rect.top + rect.height / 2, 22);
        } else {
          audio.select();
        }
      } else {
        secretTimelineEl.classList.add('hidden');
        btnUnlockSecret.textContent = '(??? • XUYÊN ĐÊM)';
        audio.select();
      }
    });
  }

  const cardRouteEl = document.getElementById('cardRoute');
  if (cardRouteEl && schedule.length > 0) {
    cardRouteEl.textContent =
      '⚔️ ' +
      schedule
        .map(function (item) {
          return item.icon + ' ' + item.title;
        })
        .join(' → ') +
      (secretSchedule.length > 0 ? ' + 🌙 3 Chặng Ẩn' : '');
  }

  // HUD Controls: CRT, Audio, Reset
  const crtOverlay = document.getElementById('crtOverlay');
  const btnCrt = document.getElementById('btnCrt');
  const btnAudio = document.getElementById('btnAudio');
  const btnReset = document.getElementById('btnReset');

  if (!cfg.enableCrtByDefault) {
    crtOverlay.classList.remove('active');
    btnCrt.classList.remove('active');
  }

  btnCrt.addEventListener('click', function () {
    crtOverlay.classList.toggle('active');
    btnCrt.classList.toggle('active');
  });

  function syncAudioButton() {
    const muted = audio.isMuted();
    btnAudio.textContent = muted ? '🔇' : '🔊';
    btnAudio.classList.toggle('active', !muted);
  }

  btnAudio.addEventListener('click', function () {
    audio.toggleMute();
    syncAudioButton();
  });

  // Quản lý chuyển màn hình
  const stages = {
    1: document.getElementById('stage1'),
    2: document.getElementById('stage2'),
    3: document.getElementById('stage3'),
    4: document.getElementById('stage4')
  };
  let currentStage = 1;

  function showStage(num) {
    currentStage = num;
    Object.keys(stages).forEach(function (k) {
      stages[k].classList.remove('active');
    });
    stages[num].classList.add('active');
  }

  // Stage 1 -> Stage 2
  function startQuest() {
    audio.unlock();
    syncAudioButton();
    audio.select();
    showStage(2);
    startDialog();
  }

  document.getElementById('btnStart').addEventListener('click', startQuest);

  // Stage 2: Typewriter RPG Dialog
  const dialogText = document.getElementById('dialogText');
  const dialogProgress = document.getElementById('dialogProgress');
  const dialogBox = document.getElementById('dialogBox');
  let lineIndex = 0;
  let charIndex = 0;
  let typeTimer = null;
  let isTyping = false;

  function renderLine() {
    clearInterval(typeTimer);
    charIndex = 0;
    isTyping = true;
    dialogText.textContent = '';
    dialogProgress.textContent = (lineIndex + 1) + ' / ' + cfg.dialogLines.length;

    const target = cfg.dialogLines[lineIndex];
    typeTimer = setInterval(function () {
      charIndex++;
      dialogText.textContent = target.slice(0, charIndex);
      if (charIndex % 3 === 0) audio.blip();
      if (charIndex >= target.length) {
        clearInterval(typeTimer);
        isTyping = false;
      }
    }, 28);
  }

  function startDialog() {
    lineIndex = 0;
    renderLine();
  }

  function advanceDialog() {
    if (isTyping) {
      clearInterval(typeTimer);
      dialogText.textContent = cfg.dialogLines[lineIndex];
      isTyping = false;
      return;
    }
    audio.select();
    if (lineIndex < cfg.dialogLines.length - 1) {
      lineIndex++;
      renderLine();
    } else {
      showStage(3);
    }
  }

  dialogBox.addEventListener('click', advanceDialog);
  document.getElementById('btnSkipDialog').addEventListener('click', function () {
    clearInterval(typeTimer);
    isTyping = false;
    audio.select();
    showStage(3);
  });

  // Hỗ trợ phím Enter / Space trên máy tính cho Stage 1 & 2
  document.addEventListener('keydown', function (e) {
    if (e.key !== 'Enter' && e.key !== ' ') return;
    if (currentStage === 1) {
      e.preventDefault();
      startQuest();
    } else if (currentStage === 2) {
      e.preventDefault();
      advanceDialog();
    }
  });

  // Stage 3: Countdown
  const targetMs = new Date(cfg.eventDateISO).getTime();
  const countdownGrid = document.getElementById('countdownGrid');
  const countdownLive = document.getElementById('countdownLive');

  function updateCountdown() {
    const diff = targetMs - Date.now();
    if (isNaN(diff) || diff <= 0) {
      countdownGrid.classList.add('hidden');
      countdownLive.classList.remove('hidden');
      return;
    }
    countdownGrid.classList.remove('hidden');
    countdownLive.classList.add('hidden');

    const d = Math.floor(diff / (1000 * 60 * 60 * 24));
    const h = Math.floor((diff / (1000 * 60 * 60)) % 24);
    const m = Math.floor((diff / (1000 * 60)) % 60);
    const s = Math.floor((diff / 1000) % 60);

    setText('cdDays', String(d).padStart(2, '0'));
    setText('cdHours', String(h).padStart(2, '0'));
    setText('cdMins', String(m).padStart(2, '0'));
    setText('cdSecs', String(s).padStart(2, '0'));
  }

  updateCountdown();
  setInterval(updateCountdown, 1000);

  // Mở bản đồ Google Maps
  document.getElementById('btnMap').addEventListener('click', function () {
    audio.select();
    window.open(cfg.mapsUrl, '_blank', 'noopener');
  });

  // Bánh kem thổi nến tương tác
  let candlesLit = true;
  const cakeFlames = document.getElementById('cakeFlames');
  const cakeSmoke = document.getElementById('cakeSmoke');
  const cakeStatus = document.getElementById('cakeStatus');
  const btnCake = document.getElementById('btnCake');

  if (btnCake) {
    btnCake.addEventListener('click', function () {
      candlesLit = !candlesLit;
      audio.candle();
      const rect = btnCake.getBoundingClientRect();
      fx.spawnBurst(rect.left + rect.width / 2, rect.top + 24, 18);

      if (!candlesLit) {
        if (cakeFlames) cakeFlames.style.display = 'none';
        if (cakeSmoke) cakeSmoke.style.display = 'block';
        if (cakeStatus) cakeStatus.textContent = 'Phù! Ước một điều cho chủ tiệc nào ✨ (Chạm lại để đốt nến)';
      } else {
        if (cakeFlames) cakeFlames.style.display = 'block';
        if (cakeSmoke) cakeSmoke.style.display = 'none';
        if (cakeStatus) cakeStatus.textContent = 'Nến đã cháy lại rồi! Chạm để thổi tắt nhé.';
      }
    });
  }

  // Chốt kèo -> mở khung nhập lời thầm kín, nút Từ chối né người dùng
  const btnAccept = document.getElementById('btnAccept');
  const btnDecline = document.getElementById('btnDecline');
  const choiceArea = document.getElementById('choiceArea');
  const trollMsg = document.getElementById('trollMsg');
  const secretFormBox = document.getElementById('secretFormBox');
  const secretSender = document.getElementById('secretSender');
  const secretMessage = document.getElementById('secretMessage');
  const secretFormStatus = document.getElementById('secretFormStatus');
  const btnSendSecret = document.getElementById('btnSendSecret');
  const btnSkipSecret = document.getElementById('btnSkipSecret');
  const victoryTitle = document.getElementById('victoryTitle');
  const STORAGE_KEY = 'birthday_secret_messages';
  let declineClicks = 0;

  function loadLocalSecrets() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      return raw ? JSON.parse(raw) : [];
    } catch (e) {
      return [];
    }
  }

  function saveLocalSecret(entry) {
    try {
      const list = loadLocalSecrets();
      list.unshift(entry);
      localStorage.setItem(STORAGE_KEY, JSON.stringify(list));
    } catch (e) {
      // Bỏ qua nếu trình duyệt chặn localStorage
    }
  }

  function openSecretForm() {
    audio.select();
    choiceArea.classList.add('hidden');
    trollMsg.classList.add('hidden');
    secretFormBox.classList.remove('hidden');
    secretFormStatus.classList.add('hidden');
    secretMessage.focus();
  }

  function finishToVictory(titleText) {
    if (victoryTitle && titleText) {
      victoryTitle.textContent = titleText;
    }
    audio.victory();
    showStage(4);
    fx.launchFireworks();
  }

  btnAccept.addEventListener('click', openSecretForm);

  btnDecline.addEventListener('click', function () {
    declineClicks++;
    if (declineClicks === 1) {
      audio.troll();
      trollMsg.textContent = cfg.trollMessages[0];
      trollMsg.classList.remove('hidden');
      btnDecline.style.transform = 'translate(48px, -8px)';
    } else if (declineClicks === 2) {
      audio.troll();
      trollMsg.textContent = cfg.trollMessages[1];
      btnDecline.style.transform = 'translate(-48px, 6px)';
    } else if (declineClicks === 3) {
      audio.select();
      trollMsg.classList.add('hidden');
      btnDecline.style.transform = 'translate(0, 0)';
      btnDecline.textContent = '▶ THÔI ĐƯỢC RỒI, CÓ MỘT CHÚT 😳';
      btnDecline.classList.remove('btn-cream');
      btnDecline.classList.add('btn-gold');
    } else {
      openSecretForm();
    }
  });

  btnSendSecret.addEventListener('click', function () {
    const text = secretMessage.value.trim();
    if (!text) {
      audio.troll();
      secretFormStatus.textContent = '⚠ Bạn chưa viết gì hết kìa, nhập vài chữ đi nha!';
      secretFormStatus.classList.remove('hidden');
      secretMessage.focus();
      return;
    }

    const entry = {
      sender: secretSender.value.trim() || 'Ẩn danh 🕵️',
      message: text,
      sentAt: new Date().toLocaleString('vi-VN')
    };

    saveLocalSecret(entry);

    if (cfg.secretEndpoint && cfg.secretEndpoint.trim() !== '') {
      btnSendSecret.disabled = true;
      btnSendSecret.textContent = '⏳ ĐANG GỬI...';
      secretFormStatus.classList.add('hidden');

      fetch(cfg.secretEndpoint.trim(), {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json'
        },
        body: JSON.stringify(entry)
      })
        .then(function (res) {
          if (!res.ok) throw new Error('HTTP ' + res.status);
          btnSendSecret.disabled = false;
          btnSendSecret.textContent = '📨 GỬI BÍ MẬT';
          finishToVictory('ĐÃ GỬI LỜI THẦM KÍN! 💌');
        })
        .catch(function () {
          audio.troll();
          btnSendSecret.disabled = false;
          btnSendSecret.textContent = '📨 THỬ GỬI LẠI';
          secretFormStatus.textContent = '⚠ Mạng hơi chập chờn, bấm gửi lại giúp tớ nhé!';
          secretFormStatus.classList.remove('hidden');
        });
    } else {
      finishToVictory('ĐÃ GỬI LỜI THẦM KÍN! 💌');
    }
  });

  btnSkipSecret.addEventListener('click', function () {
    finishToVictory('HẸN TỚI TIỆC NÓI NHA! 💌');
  });

  // Stage 4: Mở Google Calendar tạo sẵn lịch
  function formatGCalDate(dateObj) {
    return dateObj.toISOString().replace(/[-:]/g, '').replace(/\.\d{3}Z$/, 'Z');
  }

  document.getElementById('btnCalendar').addEventListener('click', function () {
    audio.select();
    const start = new Date(cfg.eventDateISO);
    const end = new Date(start.getTime() + (cfg.eventDurationHours || 3) * 60 * 60 * 1000);
    const allStages = schedule.concat(secretSchedule);
    const scheduleText = allStages
      .map(function (item) {
        return item.step + ': ' + item.title + ' (' + item.detail + ')';
      })
      .join('\n');
    const params = new URLSearchParams({
      action: 'TEMPLATE',
      text: 'Sinh nhật ' + cfg.hostName + ' (LV.' + cfg.level + ')',
      dates: formatGCalDate(start) + '/' + formatGCalDate(end),
      location: cfg.venueName,
      details: 'Tiệc sinh nhật ' + cfg.hostName + ' LV.' + cfg.level + '!\n' + scheduleText + '\n\nDress code: ' + cfg.dressCode
    });
    window.open('https://calendar.google.com/calendar/render?' + params.toString(), '_blank', 'noopener');
  });

  // Chơi lại từ đầu
  function resetAll() {
    audio.select();
    clearInterval(typeTimer);
    isTyping = false;

    candlesLit = true;
    if (cakeFlames) cakeFlames.style.display = 'block';
    if (cakeSmoke) cakeSmoke.style.display = 'none';
    if (cakeStatus) cakeStatus.textContent = 'Nến đang cháy rực rỡ! Chạm để thổi tắt nhé.';

    declineClicks = 0;
    if (trollMsg) trollMsg.classList.add('hidden');
    if (choiceArea) choiceArea.classList.remove('hidden');
    if (secretFormBox) secretFormBox.classList.add('hidden');
    if (secretFormStatus) secretFormStatus.classList.add('hidden');
    if (secretSender) secretSender.value = '';
    if (secretMessage) secretMessage.value = '';
    if (btnSendSecret) {
      btnSendSecret.disabled = false;
      btnSendSecret.textContent = '📨 GỬI BÍ MẬT';
    }
    if (btnDecline) {
      btnDecline.style.transform = 'translate(0, 0)';
      btnDecline.textContent = 'KHÔNG CÓ GÌ ĐÂU';
      btnDecline.classList.add('btn-cream');
      btnDecline.classList.remove('btn-gold');
    }

    if (secretTimelineEl && btnUnlockSecret) {
      secretTimelineEl.classList.add('hidden');
      btnUnlockSecret.textContent = '(??? • XUYÊN ĐÊM)';
      secretUnlocked = false;
    }

    showStage(1);
  }

  const btnReplay = document.getElementById('btnReplay');
  if (btnReplay) btnReplay.addEventListener('click', resetAll);
  if (btnReset) btnReset.addEventListener('click', resetAll);

  // Hộp thư chủ tiệc (?admin=1 hoặc chạm ★ BIRTHDAY PARTY 5 lần)
  const adminModal = document.getElementById('adminModal');
  const adminNote = document.getElementById('adminNote');
  const adminList = document.getElementById('adminList');
  const btnCloseAdmin = document.getElementById('btnCloseAdmin');
  const btnClearSecrets = document.getElementById('btnClearSecrets');
  const hudTitle = document.querySelector('.hud-title');

  function renderAdminList() {
    const items = loadLocalSecrets();
    if (cfg.secretEndpoint && cfg.secretEndpoint.trim() !== '') {
      adminNote.textContent =
        '✔ Đã kết nối gửi online. Danh sách dưới đây là các tin đã lưu trên trình duyệt này:';
    } else {
      adminNote.textContent =
        'ℹ Chế độ lưu tại trình duyệt này. Để nhận tin từ điện thoại bạn bè gửi về, hãy dán link Formspree vào secretEndpoint trong config.js.';
    }

    adminList.innerHTML = '';
    if (items.length === 0) {
      const empty = document.createElement('p');
      empty.className = 'admin-empty';
      empty.textContent = 'Chưa có lời thầm kín nào được lưu trên máy này.';
      adminList.appendChild(empty);
      return;
    }

    items.forEach(function (item) {
      const card = document.createElement('div');
      card.className = 'admin-item';

      const meta = document.createElement('p');
      meta.className = 'admin-item-meta';
      meta.textContent = item.sender + ' • ' + item.sentAt;

      const body = document.createElement('p');
      body.className = 'admin-item-body';
      body.textContent = item.message;

      card.appendChild(meta);
      card.appendChild(body);
      adminList.appendChild(card);
    });
  }

  function openAdminModal() {
    renderAdminList();
    adminModal.classList.remove('hidden');
  }

  btnCloseAdmin.addEventListener('click', function () {
    adminModal.classList.add('hidden');
  });

  btnClearSecrets.addEventListener('click', function () {
    localStorage.removeItem(STORAGE_KEY);
    renderAdminList();
  });

  if (new URLSearchParams(window.location.search).get('admin') === '1') {
    openAdminModal();
  }

  let hudTaps = 0;
  let hudTapTimer = null;
  if (hudTitle) {
    hudTitle.style.cursor = 'pointer';
    hudTitle.addEventListener('click', function () {
      hudTaps++;
      clearTimeout(hudTapTimer);
      hudTapTimer = setTimeout(function () {
        hudTaps = 0;
      }, 2500);
      if (hudTaps >= 5) {
        hudTaps = 0;
        openAdminModal();
      }
    });
  }
})();
