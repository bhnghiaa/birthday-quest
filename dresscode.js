// =========================================================================
// STREETWEAR DRESS CODE SHOWCASE — 4 SUB-STYLE ĐƯỜNG PHỐ (NAM / NỮ)
// =========================================================================
window.DressCodeGallery = (function () {
  const STYLES = [
    {
      id: 'cyber-techwear',
      name: 'CYBER TECHWEAR',
      tagline: 'Áo khoác techwear đen-neon, túi chéo tactical, quần cargo & chunky sneaker.',
      tags: {
        male: ['🧥 Tech Hoodie', '🎒 Túi Chéo Tactical', '👟 Chunky Sneaker'],
        female: ['🧥 Tech Jacket', '🕶️ Kính Visor Neon', '👖 Quần Cargo Túi Hộp']
      },
      sprites: {
        male:
          '<svg width="112" height="128" viewBox="0 0 24 28" shape-rendering="crispEdges" aria-label="Nam Cyber Techwear">' +
          '<g class="px-char-idle">' +
          '<rect x="7" y="2" width="10" height="3" fill="#181333"/>' +
          '<rect x="6" y="3" width="12" height="2" fill="#4ecdc4" class="px-char-glow"/>' +
          '<rect x="7" y="5" width="10" height="6" fill="#ffd4b2"/>' +
          '<rect x="7" y="6" width="10" height="3" fill="#120f24"/>' +
          '<rect x="8" y="7" width="8" height="1" fill="#4ecdc4" class="px-char-glow"/>' +
          '<rect x="10" y="10" width="4" height="1" fill="#3b2820"/>' +
          '<rect x="5" y="11" width="14" height="8" fill="#1a1632"/>' +
          '<rect x="6" y="11" width="12" height="2" fill="#4ecdc4"/>' +
          '<rect x="7" y="13" width="2" height="6" fill="#2b2452"/>' +
          '<rect x="9" y="14" width="6" height="3" fill="#120f24"/>' +
          '<rect x="10" y="15" width="4" height="1" fill="#ff5c77" class="px-char-glow"/>' +
          '<rect x="7" y="19" width="4" height="6" fill="#120f24"/>' +
          '<rect x="13" y="19" width="4" height="6" fill="#120f24"/>' +
          '<rect x="6" y="21" width="2" height="2" fill="#2b2452"/>' +
          '<rect x="16" y="21" width="2" height="2" fill="#2b2452"/>' +
          '<rect x="6" y="25" width="5" height="2" fill="#4ecdc4"/>' +
          '<rect x="13" y="25" width="5" height="2" fill="#4ecdc4"/>' +
          '</g>' +
          '<g class="px-char-acc">' +
          '<rect x="3" y="12" width="2" height="6" fill="#1a1632"/>' +
          '<rect x="3" y="17" width="2" height="2" fill="#ffd4b2"/>' +
          '<rect x="19" y="11" width="2" height="6" fill="#4ecdc4"/>' +
          '<rect x="19" y="9" width="2" height="2" fill="#ffd4b2"/>' +
          '</g>' +
          '</svg>',
        female:
          '<svg width="112" height="128" viewBox="0 0 24 28" shape-rendering="crispEdges" aria-label="Nữ Cyber Techwear">' +
          '<g class="px-char-idle">' +
          '<rect x="6" y="2" width="12" height="4" fill="#181333"/>' +
          '<rect x="5" y="4" width="2" height="7" fill="#4ecdc4"/>' +
          '<rect x="17" y="4" width="2" height="7" fill="#ff5c77"/>' +
          '<rect x="8" y="5" width="8" height="6" fill="#ffd4b2"/>' +
          '<rect x="7" y="6" width="10" height="3" fill="#120f24"/>' +
          '<rect x="8" y="7" width="8" height="1" fill="#ff5c77" class="px-char-glow"/>' +
          '<rect x="11" y="10" width="2" height="1" fill="#ff5c77"/>' +
          '<rect x="6" y="11" width="12" height="5" fill="#1a1632"/>' +
          '<rect x="8" y="12" width="8" height="3" fill="#4ecdc4"/>' +
          '<rect x="9" y="16" width="6" height="2" fill="#ffd4b2"/>' +
          '<rect x="7" y="18" width="10" height="7" fill="#1a1632"/>' +
          '<rect x="11" y="18" width="2" height="7" fill="#120f24"/>' +
          '<rect x="7" y="21" width="3" height="2" fill="#ff5c77"/>' +
          '<rect x="14" y="21" width="3" height="2" fill="#4ecdc4"/>' +
          '<rect x="6" y="25" width="5" height="2" fill="#ffd166"/>' +
          '<rect x="13" y="25" width="5" height="2" fill="#ffd166"/>' +
          '</g>' +
          '<g class="px-char-acc">' +
          '<rect x="4" y="12" width="2" height="5" fill="#1a1632"/>' +
          '<rect x="4" y="16" width="2" height="2" fill="#ffd4b2"/>' +
          '<rect x="18" y="10" width="2" height="5" fill="#4ecdc4"/>' +
          '<rect x="18" y="8" width="2" height="2" fill="#ffd4b2"/>' +
          '</g>' +
          '</svg>'
      }
    },
    {
      id: 'skate-oversize',
      name: 'SKATE OVERSIZE',
      tagline: 'Tee oversize layer tay dài, mũ beanie/cap ngược, quần baggy rộng & giày skate.',
      tags: {
        male: ['🧢 Cap Ngược', '👕 Tee Layer Oversize', '👖 Quần Baggy Jeans'],
        female: ['🧶 Mũ Beanie', '👕 Áo Phông Rộng', '👟 Giày Skate Classic']
      },
      sprites: {
        male:
          '<svg width="112" height="128" viewBox="0 0 24 28" shape-rendering="crispEdges" aria-label="Nam Skate Oversize">' +
          '<g class="px-char-idle">' +
          '<rect x="7" y="2" width="10" height="3" fill="#ff5c77"/>' +
          '<rect x="15" y="3" width="5" height="2" fill="#ffd166"/>' +
          '<rect x="7" y="5" width="10" height="6" fill="#ffd4b2"/>' +
          '<rect x="9" y="7" width="2" height="2" fill="#120f24"/>' +
          '<rect x="13" y="7" width="2" height="2" fill="#120f24"/>' +
          '<rect x="10" y="10" width="4" height="1" fill="#3b2820"/>' +
          '<rect x="4" y="11" width="16" height="8" fill="#fff4d6"/>' +
          '<rect x="8" y="13" width="8" height="4" fill="#ff5c77"/>' +
          '<rect x="10" y="14" width="4" height="2" fill="#ffd166"/>' +
          '<rect x="6" y="19" width="5" height="6" fill="#2b4c7e"/>' +
          '<rect x="13" y="19" width="5" height="6" fill="#2b4c7e"/>' +
          '<rect x="5" y="25" width="6" height="2" fill="#120f24"/>' +
          '<rect x="13" y="25" width="6" height="2" fill="#120f24"/>' +
          '<rect x="6" y="26" width="5" height="1" fill="#fff4d6"/>' +
          '<rect x="13" y="26" width="5" height="1" fill="#fff4d6"/>' +
          '</g>' +
          '<g class="px-char-acc">' +
          '<rect x="2" y="12" width="2" height="6" fill="#4ecdc4"/>' +
          '<rect x="2" y="17" width="2" height="2" fill="#ffd4b2"/>' +
          '<rect x="20" y="10" width="2" height="6" fill="#4ecdc4"/>' +
          '<rect x="20" y="8" width="2" height="2" fill="#ffd4b2"/>' +
          '</g>' +
          '</svg>',
        female:
          '<svg width="112" height="128" viewBox="0 0 24 28" shape-rendering="crispEdges" aria-label="Nữ Skate Oversize">' +
          '<g class="px-char-idle">' +
          '<rect x="7" y="1" width="10" height="3" fill="#ffd166"/>' +
          '<rect x="6" y="3" width="12" height="2" fill="#ff5c77"/>' +
          '<rect x="6" y="5" width="2" height="6" fill="#3b2820"/>' +
          '<rect x="16" y="5" width="2" height="6" fill="#3b2820"/>' +
          '<rect x="8" y="5" width="8" height="6" fill="#ffd4b2"/>' +
          '<rect x="9" y="7" width="2" height="2" fill="#120f24"/>' +
          '<rect x="13" y="7" width="2" height="2" fill="#120f24"/>' +
          '<rect x="11" y="10" width="2" height="1" fill="#ff5c77"/>' +
          '<rect x="5" y="11" width="14" height="8" fill="#4ecdc4"/>' +
          '<rect x="9" y="13" width="6" height="4" fill="#fff4d6"/>' +
          '<rect x="11" y="14" width="2" height="2" fill="#ff5c77"/>' +
          '<rect x="6" y="19" width="5" height="6" fill="#1a1632"/>' +
          '<rect x="13" y="19" width="5" height="6" fill="#1a1632"/>' +
          '<rect x="6" y="25" width="5" height="2" fill="#ff5c77"/>' +
          '<rect x="13" y="25" width="5" height="2" fill="#ff5c77"/>' +
          '</g>' +
          '<g class="px-char-acc">' +
          '<rect x="3" y="12" width="2" height="5" fill="#fff4d6"/>' +
          '<rect x="3" y="16" width="2" height="2" fill="#ffd4b2"/>' +
          '<rect x="19" y="10" width="2" height="5" fill="#fff4d6"/>' +
          '<rect x="19" y="8" width="2" height="2" fill="#ffd4b2"/>' +
          '</g>' +
          '</svg>'
      }
    },
    {
      id: 'hiphop-y2k',
      name: 'HIP-HOP Y2K',
      tagline: 'Áo Varsity / Jersey phối màu nổi, dây chuyền bạc, kính râm & quần parachute.',
      tags: {
        male: ['🧥 Áo Varsity Jacket', '⛓️ Dây Chuyền Bạc', '🕶️ Kính Râm Pixel'],
        female: ['🏀 Áo Jersey Số', '🎧 Tai Nghe Cổ Điển', '👖 Quần Parachute']
      },
      sprites: {
        male:
          '<svg width="112" height="128" viewBox="0 0 24 28" shape-rendering="crispEdges" aria-label="Nam Hip-Hop Y2K">' +
          '<g class="px-char-idle">' +
          '<rect x="7" y="2" width="10" height="3" fill="#120f24"/>' +
          '<rect x="7" y="5" width="10" height="6" fill="#ffd4b2"/>' +
          '<rect x="8" y="7" width="8" height="2" fill="#120f24"/>' +
          '<rect x="9" y="7" width="2" height="1" fill="#fff4d6"/>' +
          '<rect x="13" y="7" width="2" height="1" fill="#fff4d6"/>' +
          '<rect x="10" y="10" width="4" height="1" fill="#3b2820"/>' +
          '<rect x="5" y="11" width="14" height="8" fill="#ff5c77"/>' +
          '<rect x="10" y="11" width="4" height="8" fill="#fff4d6"/>' +
          '<rect x="9" y="12" width="6" height="2" fill="#ffd166" class="px-char-glow"/>' +
          '<rect x="6" y="19" width="5" height="6" fill="#d9e2ec"/>' +
          '<rect x="13" y="19" width="5" height="6" fill="#d9e2ec"/>' +
          '<rect x="6" y="25" width="5" height="2" fill="#ffd166"/>' +
          '<rect x="13" y="25" width="5" height="2" fill="#ffd166"/>' +
          '</g>' +
          '<g class="px-char-acc">' +
          '<rect x="3" y="12" width="2" height="6" fill="#fff4d6"/>' +
          '<rect x="3" y="17" width="2" height="2" fill="#ffd4b2"/>' +
          '<rect x="19" y="10" width="2" height="6" fill="#fff4d6"/>' +
          '<rect x="19" y="8" width="2" height="2" fill="#ffd4b2"/>' +
          '</g>' +
          '</svg>',
        female:
          '<svg width="112" height="128" viewBox="0 0 24 28" shape-rendering="crispEdges" aria-label="Nữ Hip-Hop Y2K">' +
          '<g class="px-char-idle">' +
          '<rect x="6" y="2" width="12" height="2" fill="#4ecdc4"/>' +
          '<rect x="5" y="4" width="2" height="5" fill="#ffd166" class="px-char-glow"/>' +
          '<rect x="17" y="4" width="2" height="5" fill="#ffd166" class="px-char-glow"/>' +
          '<rect x="7" y="3" width="10" height="4" fill="#3b2820"/>' +
          '<rect x="8" y="5" width="8" height="6" fill="#ffd4b2"/>' +
          '<rect x="9" y="7" width="2" height="2" fill="#120f24"/>' +
          '<rect x="13" y="7" width="2" height="2" fill="#120f24"/>' +
          '<rect x="10" y="10" width="4" height="1" fill="#ff5c77"/>' +
          '<rect x="6" y="11" width="12" height="7" fill="#ffd166"/>' +
          '<rect x="10" y="12" width="4" height="4" fill="#ff5c77"/>' +
          '<rect x="6" y="18" width="12" height="7" fill="#fff4d6"/>' +
          '<rect x="11" y="18" width="2" height="7" fill="#1a1632"/>' +
          '<rect x="6" y="25" width="5" height="2" fill="#4ecdc4"/>' +
          '<rect x="13" y="25" width="5" height="2" fill="#4ecdc4"/>' +
          '</g>' +
          '<g class="px-char-acc">' +
          '<rect x="4" y="12" width="2" height="5" fill="#ffd166"/>' +
          '<rect x="4" y="16" width="2" height="2" fill="#ffd4b2"/>' +
          '<rect x="18" y="10" width="2" height="5" fill="#ffd166"/>' +
          '<rect x="18" y="8" width="2" height="2" fill="#ffd4b2"/>' +
          '</g>' +
          '</svg>'
      }
    },
    {
      id: 'dark-grunge',
      name: 'DARK GRUNGE',
      tagline: 'Streetwear tối màu nổi loạn với áo khoác da/denim, xích quần & boots hầm hố.',
      tags: {
        male: ['🖤 Áo Khoác Da Đen', '⛓️ Xích Quần Bạc', '🥾 Boots Cổ Cao'],
        female: ['🖤 Crop Top Đen-Đỏ', '🧣 Váy Caro Phá Cách', '🥾 Combat Boots']
      },
      sprites: {
        male:
          '<svg width="112" height="128" viewBox="0 0 24 28" shape-rendering="crispEdges" aria-label="Nam Dark Grunge">' +
          '<g class="px-char-idle">' +
          '<rect x="7" y="1" width="2" height="3" fill="#120f24"/>' +
          '<rect x="10" y="0" width="3" height="4" fill="#ff5c77"/>' +
          '<rect x="14" y="1" width="3" height="3" fill="#120f24"/>' +
          '<rect x="6" y="3" width="12" height="3" fill="#120f24"/>' +
          '<rect x="8" y="5" width="8" height="6" fill="#ffd4b2"/>' +
          '<rect x="9" y="7" width="2" height="2" fill="#120f24"/>' +
          '<rect x="13" y="7" width="2" height="2" fill="#120f24"/>' +
          '<rect x="10" y="10" width="4" height="1" fill="#3b2820"/>' +
          '<rect x="5" y="11" width="14" height="8" fill="#181333"/>' +
          '<rect x="9" y="11" width="6" height="7" fill="#ff5c77"/>' +
          '<rect x="7" y="12" width="2" height="4" fill="#d9e2ec" class="px-char-glow"/>' +
          '<rect x="6" y="18" width="12" height="2" fill="#3b2820"/>' +
          '<rect x="10" y="18" width="4" height="2" fill="#d9e2ec"/>' +
          '<rect x="7" y="20" width="4" height="5" fill="#120f24"/>' +
          '<rect x="13" y="20" width="4" height="5" fill="#120f24"/>' +
          '<rect x="6" y="21" width="1" height="3" fill="#d9e2ec"/>' +
          '<rect x="6" y="25" width="5" height="2" fill="#3b2820"/>' +
          '<rect x="13" y="25" width="5" height="2" fill="#3b2820"/>' +
          '</g>' +
          '<g class="px-char-acc">' +
          '<rect x="3" y="12" width="2" height="6" fill="#181333"/>' +
          '<rect x="3" y="17" width="2" height="2" fill="#ffd4b2"/>' +
          '<rect x="19" y="11" width="2" height="5" fill="#181333"/>' +
          '<rect x="19" y="9" width="2" height="2" fill="#ffd4b2"/>' +
          '</g>' +
          '</svg>',
        female:
          '<svg width="112" height="128" viewBox="0 0 24 28" shape-rendering="crispEdges" aria-label="Nữ Dark Grunge">' +
          '<g class="px-char-idle">' +
          '<rect x="6" y="2" width="12" height="4" fill="#120f24"/>' +
          '<rect x="5" y="4" width="3" height="8" fill="#ff5c77"/>' +
          '<rect x="16" y="4" width="3" height="8" fill="#ff5c77"/>' +
          '<rect x="8" y="5" width="8" height="6" fill="#ffd4b2"/>' +
          '<rect x="9" y="7" width="2" height="2" fill="#120f24"/>' +
          '<rect x="13" y="7" width="2" height="2" fill="#120f24"/>' +
          '<rect x="11" y="10" width="2" height="1" fill="#ff5c77"/>' +
          '<rect x="7" y="11" width="10" height="5" fill="#120f24"/>' +
          '<rect x="9" y="12" width="6" height="2" fill="#ffd166" class="px-char-glow"/>' +
          '<rect x="6" y="16" width="12" height="4" fill="#ff5c77"/>' +
          '<rect x="8" y="16" width="2" height="4" fill="#120f24"/>' +
          '<rect x="12" y="16" width="2" height="4" fill="#120f24"/>' +
          '<rect x="16" y="16" width="2" height="4" fill="#120f24"/>' +
          '<rect x="8" y="20" width="3" height="4" fill="#ffd4b2"/>' +
          '<rect x="13" y="20" width="3" height="4" fill="#ffd4b2"/>' +
          '<rect x="7" y="24" width="4" height="3" fill="#120f24"/>' +
          '<rect x="13" y="24" width="4" height="3" fill="#120f24"/>' +
          '</g>' +
          '<g class="px-char-acc">' +
          '<rect x="4" y="12" width="2" height="5" fill="#120f24"/>' +
          '<rect x="4" y="16" width="2" height="2" fill="#ffd4b2"/>' +
          '<rect x="18" y="10" width="2" height="5" fill="#120f24"/>' +
          '<rect x="18" y="8" width="2" height="2" fill="#ffd4b2"/>' +
          '</g>' +
          '</svg>'
      }
    }
  ];

  function createEl(tag, className, text) {
    const el = document.createElement(tag);
    if (className) el.className = className;
    if (text !== undefined) el.textContent = text;
    return el;
  }

  return {
    init: function (containerEl, audio, fx) {
      if (!containerEl) return;

      let gender = 'male';
      let styleIdx = 0;

      // Header + Gender Toggle
      const header = createEl('div', 'dc-header');
      const title = createEl('p', 'dc-heading', '🔥 GỢI Ý DRESS CODE');
      const toggle = createEl('div', 'dc-gender-toggle');
      const btnMale = createEl('button', 'dc-gender-btn active', '♂ NAM');
      btnMale.type = 'button';
      const btnFemale = createEl('button', 'dc-gender-btn', '♀ NỮ');
      btnFemale.type = 'button';
      toggle.appendChild(btnMale);
      toggle.appendChild(btnFemale);
      header.appendChild(title);
      header.appendChild(toggle);

      // Character Stage
      const stage = createEl('div', 'dc-stage');
      const btnPrev = createEl('button', 'pixel-btn btn-cream dc-nav-btn', '◀');
      btnPrev.type = 'button';
      btnPrev.setAttribute('aria-label', 'Style trước');

      const spriteWrap = createEl('div', 'dc-sprite-wrap');
      const sparkleA = createEl('span', 'dc-sparkle dc-sparkle-a', '✦');
      const sparkleB = createEl('span', 'dc-sparkle dc-sparkle-b', '✦');
      const spriteSlot = createEl('div', 'dc-sprite-slot');
      const pedestal = createEl('div', 'dc-pedestal');
      spriteWrap.appendChild(sparkleA);
      spriteWrap.appendChild(sparkleB);
      spriteWrap.appendChild(spriteSlot);
      spriteWrap.appendChild(pedestal);

      const btnNext = createEl('button', 'pixel-btn btn-cream dc-nav-btn', '▶');
      btnNext.type = 'button';
      btnNext.setAttribute('aria-label', 'Style tiếp theo');

      stage.appendChild(btnPrev);
      stage.appendChild(spriteWrap);
      stage.appendChild(btnNext);

      // Style Pills + Random
      const controlsBar = createEl('div', 'dc-controls-bar');
      const pillsWrap = createEl('div', 'dc-style-pills');
      const pillButtons = STYLES.map(function (st, idx) {
        const pill = createEl('button', 'dc-pill', String(idx + 1));
        pill.type = 'button';
        pill.setAttribute('aria-label', 'Chọn style ' + st.name);
        pill.addEventListener('click', function () {
          styleIdx = idx;
          if (audio) audio.select();
          render();
        });
        pillsWrap.appendChild(pill);
        return pill;
      });

      const btnRandom = createEl('button', 'pixel-btn btn-gold dc-random-btn', '🎲 RANDOM');
      btnRandom.type = 'button';
      controlsBar.appendChild(pillsWrap);
      controlsBar.appendChild(btnRandom);

      // Style Info Panel
      const info = createEl('div', 'dc-info');
      const styleName = createEl('p', 'dc-style-name');
      const styleTagline = createEl('p', 'dc-style-tagline');
      const tagsWrap = createEl('div', 'dc-tags');
      info.appendChild(styleName);
      info.appendChild(styleTagline);

      containerEl.innerHTML = '';
      containerEl.appendChild(header);
      containerEl.appendChild(stage);
      containerEl.appendChild(controlsBar);
      containerEl.appendChild(info);

      function render() {
        const current = STYLES[styleIdx];
        btnMale.classList.toggle('active', gender === 'male');
        btnFemale.classList.toggle('active', gender === 'female');

        spriteSlot.innerHTML = current.sprites[gender];
        styleName.textContent =
          '[' + (styleIdx + 1) + '/' + STYLES.length + '] ' + current.name;
        styleTagline.textContent = current.tagline;

        pillButtons.forEach(function (btn, idx) {
          btn.classList.toggle('active', idx === styleIdx);
        });

        tagsWrap.innerHTML = '';
        current.tags[gender].forEach(function (tagText) {
          tagsWrap.appendChild(createEl('span', 'dc-tag', tagText));
        });
      }

      btnMale.addEventListener('click', function () {
        if (gender === 'male') return;
        gender = 'male';
        if (audio) audio.select();
        render();
      });

      btnFemale.addEventListener('click', function () {
        if (gender === 'female') return;
        gender = 'female';
        if (audio) audio.select();
        render();
      });

      btnPrev.addEventListener('click', function () {
        styleIdx = (styleIdx - 1 + STYLES.length) % STYLES.length;
        if (audio) audio.select();
        render();
      });

      btnNext.addEventListener('click', function () {
        styleIdx = (styleIdx + 1) % STYLES.length;
        if (audio) audio.select();
        render();
      });

      btnRandom.addEventListener('click', function () {
        let nextIdx = Math.floor(Math.random() * STYLES.length);
        if (nextIdx === styleIdx && STYLES.length > 1) {
          nextIdx = (styleIdx + 1) % STYLES.length;
        }
        styleIdx = nextIdx;
        if (audio) audio.candle();
        if (fx) {
          const rect = spriteWrap.getBoundingClientRect();
          fx.spawnBurst(rect.left + rect.width / 2, rect.top + rect.height / 2, 16);
        }
        render();
      });

      render();
    }
  };
})();
