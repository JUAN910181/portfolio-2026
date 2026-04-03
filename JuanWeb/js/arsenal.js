/* ═══════════════════════════════════════════
   ARSENAL — 旋轉卡牌 (Diamond Tool Cards)
   ═══════════════════════════════════════════ */

(function () {
  'use strict';

  var track;

  window.initArsenal = function () {
    track = document.getElementById('arsenalTrack');
    if (!track) return;

    renderCards();
    initDrag();
    initScrollAnimation();
  };

  /* ── Render Tool Cards ── */

  function renderCards() {
    var currentCategory = '';
    var html = '';

    TOOLS_DATA.forEach(function (tool) {
      /* Insert category label when category changes */
      if (tool.category !== currentCategory) {
        currentCategory = tool.category;
        html += '<div class="tool-category-label">' + currentCategory + '</div>';
      }

      html += '<div class="tool-card" data-tool="' + tool.name + '">';
      html += '  <div class="tool-card-inner">';
      html += '    <div class="tool-card-face">';
      html += '      <span class="tool-card-abbr">' + tool.abbr + '</span>';
      html += '      <span class="tool-card-name">' + tool.name + '</span>';
      html += '    </div>';
      html += '  </div>';
      html += '</div>';
    });

    track.innerHTML = html;
  }

  /* ── Drag to Rotate ── */

  function initDrag() {
    var cards = FX.qsa('.tool-card', track);

    cards.forEach(function (card) {
      var inner = card.querySelector('.tool-card-inner');
      var isDragging = false;
      var startX = 0;
      var currentRotation = 0;

      card.addEventListener('pointerdown', function (e) {
        isDragging = true;
        startX = e.clientX;
        card.classList.add('is-dragging');
        card.setPointerCapture(e.pointerId);
        e.preventDefault();
      });

      card.addEventListener('pointermove', function (e) {
        if (!isDragging) return;
        var deltaX = e.clientX - startX;
        var rotation = currentRotation + deltaX * 0.8;
        inner.style.transform = 'rotateY(' + rotation + 'deg)';

        /* Check if front-facing (rotation near 0 or 360 modulo) */
        var normalizedRotation = ((rotation % 360) + 360) % 360;
        var isFront = normalizedRotation < 30 || normalizedRotation > 330 ||
                      (normalizedRotation > 150 && normalizedRotation < 210);

        if (isFront) {
          card.classList.add('is-front');
        } else {
          card.classList.remove('is-front');
        }
      });

      card.addEventListener('pointerup', function (e) {
        if (!isDragging) return;
        isDragging = false;
        card.classList.remove('is-dragging');
        var deltaX = e.clientX - startX;
        currentRotation += deltaX * 0.8;

        /* Snap to nearest flat face */
        var snap = Math.round(currentRotation / 180) * 180;
        currentRotation = snap;
        inner.style.transform = 'rotateY(' + snap + 'deg)';
        inner.style.transition = 'transform 0.4s var(--ease-out-expo)';

        setTimeout(function () {
          inner.style.transition = '';
        }, 400);
      });
    });
  }

  /* ── Scroll Animation ── */

  function initScrollAnimation() {
    if (typeof gsap === 'undefined' || typeof ScrollTrigger === 'undefined') return;

    var cards = FX.qsa('.tool-card', track);
    cards.forEach(function (card, i) {
      gsap.fromTo(card,
        { y: 30, opacity: 0, rotateY: -90 },
        {
          y: 0, opacity: 1, rotateY: 0,
          duration: 0.6,
          delay: i * 0.06,
          ease: 'back.out(1.5)',
          immediateRender: false,
          scrollTrigger: {
            trigger: '#sectionArsenal',
            start: 'top 75%',
            toggleActions: 'play none none none'
          }
        }
      );
    });
  }

})();
