/* ═══════════════════════════════════════════
   ABOUT — Bio Overlay + Timeline
   + Profile Overlay (Arsenal + Timeline)
   ═══════════════════════════════════════════ */

(function () {
  'use strict';

  var bioOverlay, bioContent, avatarTrigger;
  var bioTimeout = null;
  var isOpen = false;

  /* Profile overlay elements */
  var profileOverlay, profileClose, profileContent;

  window.initAbout = function () {
    initBio();
    initTimeline();
    initProfileOverlay();
  };

  /* ═══ BIO OVERLAY ═══ */

  function initBio() {
    bioOverlay  = document.getElementById('bioOverlay');
    bioContent  = document.getElementById('bioContent');
    avatarTrigger = document.getElementById('avatarTrigger');

    if (!bioOverlay || !avatarTrigger) return;

    /* Build bio content */
    var lines = BIO_TEXT.split('\n').filter(function (l) { return l.trim(); });
    var html = '<div class="bio-text">';
    lines.forEach(function (line) {
      html += '<p class="bio-line">' + line + '</p>';
    });
    html += '</div>';
    html += '<div class="bio-close-hint">click to view profile</div>';
    bioContent.innerHTML = html;

    /* Events — click: open profile directly */
    avatarTrigger.addEventListener('click', function () {
      if (window.openProfileOverlay) window.openProfileOverlay();
    });
  }

  function toggleBio() {
    if (isOpen) {
      closeBio();
    } else {
      openBio();
    }
  }

  function openBio() {
    if (isOpen) return;
    isOpen = true;
    bioOverlay.classList.add('is-active');
    bioOverlay.classList.remove('is-dissolving');
    bioOverlay.setAttribute('aria-hidden', 'false');

    /* Stagger bio lines */
    var lines = FX.qsa('.bio-line', bioOverlay);
    lines.forEach(function (line, i) {
      line.classList.remove('is-visible');
      setTimeout(function () {
        line.classList.add('is-visible');
      }, 300 + i * 200);
    });

    /* Auto-dismiss after 8 seconds */
    clearTimeout(bioTimeout);
    bioTimeout = setTimeout(function () {
      if (isOpen) closeBio();
    }, 8000);
  }

  function closeBio() {
    if (!isOpen) return;
    isOpen = false;
    clearTimeout(bioTimeout);

    /* Smoke dissolve */
    bioOverlay.classList.add('is-dissolving');

    setTimeout(function () {
      bioOverlay.classList.remove('is-active');
      bioOverlay.classList.remove('is-dissolving');
      bioOverlay.setAttribute('aria-hidden', 'true');

      /* Reset lines */
      FX.qsa('.bio-line', bioOverlay).forEach(function (line) {
        line.classList.remove('is-visible');
      });

    }, 1200);
  }

  /* ═══ PROFILE OVERLAY (Arsenal + Timeline) ═══ */

  function initProfileOverlay() {
    profileOverlay = document.getElementById('profileOverlay');
    profileClose = document.getElementById('profileClose');
    profileContent = document.getElementById('profileContent');

    if (!profileOverlay) return;

    /* Close button */
    if (profileClose) {
      profileClose.addEventListener('click', function () {
        if (window.closeProfileOverlay) window.closeProfileOverlay();
      });
    }

    /* Click overlay background to close */
    profileOverlay.addEventListener('click', function (e) {
      if (e.target === profileOverlay) {
        if (window.closeProfileOverlay) window.closeProfileOverlay();
      }
    });
  }

  window.openProfileOverlay = function () {
    if (!profileOverlay || !profileContent) return;
    window.AppState.view = 'profile';

    /* Build content: Arsenal + Timeline */
    var html = '';

    /* Arsenal section — infinite loop carousel */
    html += '<div class="profile-section">';
    html += '  <div class="arsenal-header" style="text-align:center; margin-bottom:40px;">';
    html += '    <span class="section-label">Professional Tools</span>';
    html += '    <h2 class="section-title">擅長工具</h2>';
    html += '  </div>';
    html += '  <div id="arsenalCarousel" style="position:relative; display:flex; align-items:center; justify-content:center; gap:24px; height:160px; cursor:grab; user-select:none; overflow:hidden;">';
    /* 5 visible slots will be rendered by JS */
    for (var s = 0; s < 5; s++) {
      var slotW = (s === 2) ? '100px' : '77px'; /* center slot wider to fit scale(1.3) */
      var slotH = (s === 2) ? '100px' : '77px';
      html += '<div class="carousel-slot" data-slot="' + s + '" style="flex-shrink:0; width:' + slotW + '; height:' + slotH + '; display:flex; align-items:center; justify-content:center;"></div>';
    }
    html += '  </div>';
    html += '</div>';

    /* Timeline section */
    html += '<div class="profile-section" style="margin-top:80px;">';
    html += '  <div class="about-header" style="text-align:center; margin-bottom:60px;">';
    html += '    <span class="section-label">Work Experience</span>';
    html += '    <h2 class="section-title">工作歷程</h2>';
    html += '  </div>';
    html += '  <div class="timeline-container" style="position:relative; max-width:800px; margin:0 auto; padding-left:40px;">';
    html += '    <div class="timeline-rail"></div>';

    TIMELINE_DATA.forEach(function (ch) {
      html += '<div class="timeline-chapter">';
      html += '  <div class="timeline-node">';
      html += '    <div class="timeline-dot is-active"></div>';
      html += '  </div>';
      html += '  <div class="timeline-card glass-panel">';
      html += '    <div class="chapter-number">Chapter ' + String(ch.chapter).padStart(2, '0') + '</div>';
      html += '    <h3 class="chapter-title">' + ch.title + '</h3>';
      html += '    <div class="chapter-company">' + ch.company + '</div>';
      html += '    <p class="chapter-desc">' + ch.desc + '</p>';
      html += '    <div class="chapter-skills">';
      ch.skills.forEach(function (skill) {
        html += '    <span class="chapter-skill">' + skill + '</span>';
      });
      html += '    </div>';
      html += '  </div>';
      html += '</div>';
    });

    html += '  </div>';
    html += '</div>';

    profileContent.innerHTML = html;

    /* Top-left avatar — appended to body so position:fixed works (backdrop-filter breaks fixed in overlay) */
    var avatarDiv = document.createElement('div');
    avatarDiv.id = 'profileHomeAvatar';
    avatarDiv.style.cssText = 'position:fixed; top:24px; left:24px; z-index:99999; width:48px; height:48px; cursor:pointer; perspective:400px;';
    avatarDiv.innerHTML = '<img src="image/姓名logo設計_白.png" alt="Back to Home" style="width:100%; height:100%; object-fit:contain; border-radius:50%; transition:transform 0.3s ease;">';
    document.body.appendChild(avatarDiv);

    /* Bottom-right scroll-to-top — appended to body so position:fixed works */
    var scrollBtn = document.createElement('button');
    scrollBtn.id = 'profileScrollTop';
    scrollBtn.setAttribute('aria-label', 'Scroll to top');
    scrollBtn.style.cssText = 'position:fixed; bottom:32px; right:32px; z-index:99999; width:44px; height:44px; border-radius:50%; border:1px solid rgba(255,255,255,0.15); background:rgba(255,255,255,0.06); backdrop-filter:blur(12px); -webkit-backdrop-filter:blur(12px); cursor:pointer; display:flex; align-items:center; justify-content:center; transition:all 0.3s ease; color:rgba(255,255,255,0.7);';
    scrollBtn.innerHTML = '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="18 15 12 9 6 15"></polyline></svg>';
    document.body.appendChild(scrollBtn);

    /* Infinite loop carousel for arsenal */
    var carousel = document.getElementById('arsenalCarousel');
    if (carousel) {
      var totalItems = TOOLS_DATA.length; /* 7 */
      var visibleCount = 5;
      var centerIdx = 0; /* index of center item in TOOLS_DATA */
      var slots = carousel.querySelectorAll('.carousel-slot');
      var dragStartX = 0, dragDeltaX = 0, carouselDragging = false;
      var carouselMomentum = 0, carouselAccum = 0, carouselAnimFrame = null;

      function wrapIdx(i) {
        return ((i % totalItems) + totalItems) % totalItems;
      }

      function renderCarousel() {
        var half = Math.floor(visibleCount / 2); /* 2 */
        for (var s = 0; s < visibleCount; s++) {
          var offset = s - half; /* -2, -1, 0, 1, 2 */
          var dataIdx = wrapIdx(centerIdx + offset);
          var tool = TOOLS_DATA[dataIdx];
          var dist = Math.abs(offset);
          var scale = dist === 0 ? 1.3 : 1;
          var opacity = dist === 0 ? 1 : 0.8;
          var zIdx = 10 - dist * 3;

          var slot = slots[s];
          var nudgeClass = (dist === 0) ? ' carousel-center-nudge' : '';
          var faceContent = tool.icon
            ? '<img src="' + tool.icon + '" alt="' + tool.name + '" style="width:100%; height:100%; object-fit:cover; border-radius:50%; pointer-events:none;">'
            : '<span class="tool-card-abbr">' + tool.abbr + '</span>' +
              '<span class="tool-card-name">' + tool.name + '</span>';
          slot.innerHTML =
            '<div class="tool-card' + nudgeClass + '" style="transform:scale(' + scale + '); opacity:' + opacity + '; z-index:' + zIdx + '; transition:transform 0.3s ease, opacity 0.3s ease;">' +
            '  <div class="tool-card-inner">' +
            '    <div class="tool-card-face">' + faceContent + '</div>' +
            '  </div>' +
            '</div>';
        }
      }

      renderCarousel();

      /* Drag handling */
      carousel.addEventListener('mousedown', function (e) {
        carouselDragging = true;
        dragStartX = e.pageX;
        carouselAccum = 0;
        carouselMomentum = 0;
        carousel.style.cursor = 'grabbing';
        if (carouselAnimFrame) cancelAnimationFrame(carouselAnimFrame);
        e.preventDefault();
      });

      function carouselStopDrag() {
        if (!carouselDragging) return;
        carouselDragging = false;
        carousel.style.cursor = 'grab';

        /* Momentum coast */
        var mom = carouselMomentum;
        function coast() {
          if (Math.abs(mom) < 0.3) return;
          carouselAccum += mom;
          var threshold = 200;
          if (carouselAccum > threshold) {
            centerIdx = wrapIdx(centerIdx - 1);
            carouselAccum -= threshold;
            renderCarousel();
          } else if (carouselAccum < -threshold) {
            centerIdx = wrapIdx(centerIdx + 1);
            carouselAccum += threshold;
            renderCarousel();
          }
          mom *= 0.82;
          carouselAnimFrame = requestAnimationFrame(coast);
        }
        coast();
      }

      carousel.addEventListener('mouseup', carouselStopDrag);
      carousel.addEventListener('mouseleave', carouselStopDrag);

      carousel.addEventListener('mousemove', function (e) {
        if (!carouselDragging) return;
        e.preventDefault();
        var dx = e.pageX - dragStartX;
        carouselMomentum = e.pageX - (dragStartX + carouselAccum);
        carouselMomentum = dx - carouselAccum; /* delta since last shift */

        var threshold = 200; /* px to shift one item — very slow */
        if (dx - carouselAccum > threshold) {
          centerIdx = wrapIdx(centerIdx - 1);
          carouselAccum += threshold;
          renderCarousel();
        } else if (dx - carouselAccum < -threshold) {
          centerIdx = wrapIdx(centerIdx + 1);
          carouselAccum -= threshold;
          renderCarousel();
        }
      });

      /* Touch support */
      carousel.addEventListener('touchstart', function (e) {
        carouselDragging = true;
        dragStartX = e.touches[0].pageX;
        carouselAccum = 0;
      }, { passive: true });

      carousel.addEventListener('touchmove', function (e) {
        if (!carouselDragging) return;
        var dx = e.touches[0].pageX - dragStartX;
        var threshold = 200;
        if (dx - carouselAccum > threshold) {
          centerIdx = wrapIdx(centerIdx - 1);
          carouselAccum += threshold;
          renderCarousel();
        } else if (dx - carouselAccum < -threshold) {
          centerIdx = wrapIdx(centerIdx + 1);
          carouselAccum -= threshold;
          renderCarousel();
        }
      }, { passive: true });

      carousel.addEventListener('touchend', function () {
        carouselDragging = false;
      });
    }

    /* Scroll-to-top button */
    var scrollTopBtn = document.getElementById('profileScrollTop');
    if (scrollTopBtn) {
      scrollTopBtn.addEventListener('click', function () {
        profileOverlay.scrollTo({ top: 0, behavior: 'smooth' });
      });
      scrollTopBtn.addEventListener('mouseenter', function () {
        this.style.background = 'rgba(255,255,255,0.12)';
        this.style.borderColor = 'rgba(57,255,20,0.4)';
        this.style.color = 'rgba(57,255,20,0.9)';
      });
      scrollTopBtn.addEventListener('mouseleave', function () {
        this.style.background = 'rgba(255,255,255,0.06)';
        this.style.borderColor = 'rgba(255,255,255,0.15)';
        this.style.color = 'rgba(255,255,255,0.7)';
      });
    }

    /* Home avatar — click to close profile and return to cover */
    var homeAvatar = document.getElementById('profileHomeAvatar');
    if (homeAvatar) {
      homeAvatar.addEventListener('click', function () {
        if (window.closeProfileOverlay) window.closeProfileOverlay();
      });
      homeAvatar.addEventListener('mouseenter', function () {
        this.querySelector('img').style.transform = 'rotateY(-30deg) rotateX(10deg)';
      });
      homeAvatar.addEventListener('mouseleave', function () {
        this.querySelector('img').style.transform = 'none';
      });
    }

    /* Show overlay — delay to ensure transition triggers */
    setTimeout(function () {
      profileOverlay.classList.add('is-open');
      profileOverlay.setAttribute('aria-hidden', 'false');
      if (profileClose) profileClose.classList.add('is-visible');
    }, 50);
  };

  window.closeProfileOverlay = function () {
    if (!profileOverlay) return;

    if (profileClose) profileClose.classList.remove('is-visible');
    profileOverlay.classList.add('is-fading');

    setTimeout(function () {
      profileOverlay.classList.remove('is-open', 'is-fading');
      profileOverlay.setAttribute('aria-hidden', 'true');
      window.AppState.view = 'hero';
      /* Clean up fixed elements appended to overlay */
      var avatar = document.getElementById('profileHomeAvatar');
      var scrollTop = document.getElementById('profileScrollTop');
      if (avatar) avatar.remove();
      if (scrollTop) scrollTop.remove();
    }, 400);
  };

  /* ═══ TIMELINE (original section — kept for non-overlay use) ═══ */

  function initTimeline() {
    var container = document.getElementById('timelineChapters');
    var progressBar = document.getElementById('timelineProgress');
    if (!container) return;

    /* Render chapters */
    var html = '';
    TIMELINE_DATA.forEach(function (ch, i) {
      html += '<div class="timeline-chapter" data-chapter="' + i + '">';
      html += '  <div class="timeline-node">';
      html += '    <div class="timeline-dot"></div>';
      html += '  </div>';
      html += '  <div class="timeline-card glass-panel">';
      html += '    <div class="chapter-number">Chapter ' + String(ch.chapter).padStart(2, '0') + '</div>';
      html += '    <h3 class="chapter-title">' + ch.title + '</h3>';
      html += '    <div class="chapter-company">' + ch.company + '</div>';
      html += '    <p class="chapter-desc">' + ch.desc + '</p>';
      html += '    <div class="chapter-skills">';
      ch.skills.forEach(function (skill) {
        html += '    <span class="chapter-skill">' + skill + '</span>';
      });
      html += '    </div>';
      html += '  </div>';
      html += '</div>';
    });
    container.innerHTML = html;
  }

})();
