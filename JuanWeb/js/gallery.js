/* ═══════════════════════════════════════════
   GALLERY — Glass Matrix 標本盒佈局
   + Overlay fly-out animation from folder
   ═══════════════════════════════════════════ */

(function () {
  'use strict';

  var grid, filtersContainer, labelsLeft, labelsRight, section, closeBtn;
  var activeCategory = 'all';
  var lightbox = {};
  var isOverlayOpen = false;

  window.initGallery = function () {
    grid = document.getElementById('galleryGrid');
    filtersContainer = document.getElementById('galleryFilters');
    labelsLeft = document.getElementById('galleryLabelsLeft');
    labelsRight = document.getElementById('galleryLabelsRight');
    section = document.getElementById('sectionGallery');
    closeBtn = document.getElementById('galleryClose');

    if (!grid) return;

    renderFilters();
    renderSideLabels();
    renderGallery('all');
    initLightbox();

    /* Close button */
    if (closeBtn) {
      closeBtn.addEventListener('click', function () {
        if (window.closeGalleryOverlay) window.closeGalleryOverlay();
      });
    }
  };

  /* ═══════════════════════════════════════════
     OVERLAY — Open (fly-out from folder)
     ═══════════════════════════════════════════ */

  window.openGalleryOverlay = function () {
    if (isOverlayOpen || !section || !grid) return;
    isOverlayOpen = true;
    window.AppState.view = 'gallery';

    var heroFolder = document.getElementById('heroFolder');
    var folderRect = heroFolder ? heroFolder.getBoundingClientRect() : { left: window.innerWidth / 2, top: window.innerHeight / 2, width: 0, height: 0 };
    var cx = folderRect.left + folderRect.width / 2;
    var cy = folderRect.top + folderRect.height / 2;

    /* Step 1: Show overlay with opacity 0 to measure grid positions */
    section.classList.remove('scene--hidden');
    section.classList.add('is-overlay');
    section.style.opacity = '0';

    /* Ensure gallery is rendered */
    if (grid.children.length === 0) {
      renderGallery('all');
    }

    /* Force layout so we can measure */
    section.offsetHeight;

    /* Step 2: Measure each card's final position in the grid */
    var cards = FX.qsa('.gallery-item', grid);
    var finalRects = [];
    cards.forEach(function (card) {
      card.classList.add('is-visible'); // ensure not hidden by entrance animation
      var r = card.getBoundingClientRect();
      finalRects.push({ left: r.left, top: r.top, width: r.width, height: r.height });
    });

    /* Step 3: Set all cards to folder center, stacked */
    var cardSize = 40;
    cards.forEach(function (card, i) {
      var randomRot = (Math.random() - 0.5) * 30;
      card.style.position = 'fixed';
      card.style.left = (cx - cardSize / 2) + 'px';
      card.style.top = (cy - cardSize / 2) + 'px';
      card.style.width = cardSize + 'px';
      card.style.height = cardSize + 'px';
      card.style.opacity = '0.6';
      card.style.transform = 'rotate(' + randomRot + 'deg)';
      card.style.zIndex = '45';
      card.style.borderRadius = '4px';
      card.style.transition = 'none';
    });

    /* Step 4: Show overlay background */
    section.style.opacity = '';

    /* Step 5: After a beat, fly all cards simultaneously to final positions */
    requestAnimationFrame(function () {
      requestAnimationFrame(function () {
        cards.forEach(function (card, i) {
          var f = finalRects[i];
          card.style.transition = 'left 0.8s cubic-bezier(0.16, 1, 0.3, 1), ' +
                                  'top 0.8s cubic-bezier(0.16, 1, 0.3, 1), ' +
                                  'width 0.8s cubic-bezier(0.16, 1, 0.3, 1), ' +
                                  'height 0.8s cubic-bezier(0.16, 1, 0.3, 1), ' +
                                  'opacity 0.8s ease, ' +
                                  'transform 0.8s cubic-bezier(0.16, 1, 0.3, 1)';
          card.style.left = f.left + 'px';
          card.style.top = f.top + 'px';
          card.style.width = f.width + 'px';
          card.style.height = f.height + 'px';
          card.style.opacity = '1';
          card.style.transform = 'rotate(0deg)';
        });

        /* Step 6: After flight, restore grid flow */
        setTimeout(function () {
          cards.forEach(function (card) {
            card.style.position = '';
            card.style.left = '';
            card.style.top = '';
            card.style.width = '';
            card.style.height = '';
            card.style.opacity = '';
            card.style.transform = '';
            card.style.zIndex = '';
            card.style.borderRadius = '';
            card.style.transition = '';
          });

          /* Show header, filters, close button */
          section.classList.add('cards-landed');
          if (closeBtn) closeBtn.classList.add('is-visible');
        }, 850);
      });
    });
  };

  /* ═══════════════════════════════════════════
     OVERLAY — Close (simple fade out)
     ═══════════════════════════════════════════ */

  window.closeGalleryOverlay = function () {
    if (!isOverlayOpen || !section) return;

    /* Hide close button immediately */
    if (closeBtn) closeBtn.classList.remove('is-visible');

    /* Fade out entire overlay */
    section.classList.add('is-fading');

    var onFaded = function () {
      section.removeEventListener('transitionend', onFaded);
      section.classList.remove('is-overlay', 'is-fading', 'cards-landed');
      section.classList.add('scene--hidden');
      isOverlayOpen = false;
      window.AppState.view = 'hero';
    };

    section.addEventListener('transitionend', onFaded);

    /* Fallback timeout in case transitionend doesn't fire */
    setTimeout(function () {
      if (isOverlayOpen) onFaded();
    }, 500);
  };

  /* ── Render Filter Buttons ── */

  function renderFilters() {
    if (!filtersContainer) return;

    var html = '<button class="filter-btn is-active" data-cat="all">All</button>';
    GALLERY_LABELS.forEach(function (cat) {
      var count = (WORKS_DATA[cat.id] || []).length;
      if (count > 0) {
        html += '<button class="filter-btn" data-cat="' + cat.id + '">' +
                cat.zh + ' <span style="opacity:0.4">(' + count + ')</span></button>';
      }
    });
    filtersContainer.innerHTML = html;

    /* Filter click events */
    FX.qsa('.filter-btn', filtersContainer).forEach(function (btn) {
      btn.addEventListener('click', function () {
        var cat = btn.dataset.cat;
        FX.qsa('.filter-btn', filtersContainer).forEach(function (b) {
          b.classList.remove('is-active');
        });
        btn.classList.add('is-active');
        renderGallery(cat);
      });
    });
  }

  /* ── Render Side Labels ── */

  function renderSideLabels() {
    if (!labelsLeft) return;

    var html = '';
    GALLERY_LABELS.forEach(function (cat) {
      html += '<div class="gallery-label" data-cat="' + cat.id + '">' +
              cat.label +
              '<span class="label-zh">' + cat.zh + '</span>' +
              '</div>';
    });
    labelsLeft.innerHTML = html;

    /* Click to filter */
    FX.qsa('.gallery-label', labelsLeft).forEach(function (label) {
      label.addEventListener('click', function () {
        var cat = label.dataset.cat;
        activeCategory = cat;

        /* Update filter buttons */
        FX.qsa('.filter-btn', filtersContainer).forEach(function (b) {
          b.classList.toggle('is-active', b.dataset.cat === cat);
        });

        /* Update side labels */
        FX.qsa('.gallery-label', labelsLeft).forEach(function (l) {
          l.classList.toggle('is-active', l.dataset.cat === cat);
        });

        renderGallery(cat);
      });
    });
  }

  /* ── Render Gallery Items ── */

  function renderGallery(category) {
    activeCategory = category;
    var items = [];

    if (category === 'all') {
      Object.keys(WORKS_DATA).forEach(function (catKey) {
        WORKS_DATA[catKey].forEach(function (work) {
          items.push({ work: work, category: catKey });
        });
      });
    } else {
      (WORKS_DATA[category] || []).forEach(function (work) {
        items.push({ work: work, category: category });
      });
    }

    if (items.length === 0) {
      grid.innerHTML = '<div class="gallery-empty">此分類尚無作品</div>';
      return;
    }

    var html = '';
    items.forEach(function (item, index) {
      var work = item.work;
      var cover = work.images[0] || '';

      html += '<div class="gallery-item" data-index="' + index + '" data-category="' + item.category + '">';
      html += '  <div class="item-image-wrap">';
      html += '    <img class="item-image" src="' + cover + '" alt="' + work.title + '" loading="lazy"';
      html += '         onerror="this.src=\'https://picsum.photos/id/' + (1010 + index) + '/600/400\'">';
      html += '  </div>';
      html += '  <div class="item-frost"></div>';
      html += '  <div class="item-content">';
      html += '    <div class="item-title">' + work.title + '</div>';
      html += '    <div class="item-tags">';
      work.tags.forEach(function (tag) {
        html += '    <span class="item-tag">' + tag + '</span>';
      });
      html += '    </div>';
      html += '  </div>';
      html += '</div>';
    });

    grid.innerHTML = html;

    /* Init interactions for new items */
    initItemInteractions(items);

    /* Entrance animation (only when not in overlay fly-out mode) */
    if (!isOverlayOpen) {
      requestAnimationFrame(function () {
        FX.qsa('.gallery-item', grid).forEach(function (el, i) {
          setTimeout(function () {
            el.classList.add('is-visible');
          }, 60 + i * 80);
        });
      });
    }
  }

  /* ── Item Mouse Interactions ── */

  function initItemInteractions(items) {
    FX.qsa('.gallery-item', grid).forEach(function (item, i) {
      /* Mouse-relative image shift */
      item.addEventListener('mousemove', function (e) {
        var rect = item.getBoundingClientRect();
        var mx = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
        var my = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
        item.style.setProperty('--mx', mx.toFixed(3));
        item.style.setProperty('--my', my.toFixed(3));
      });

      item.addEventListener('mouseleave', function () {
        item.style.setProperty('--mx', '0');
        item.style.setProperty('--my', '0');
      });

      /* Click to open lightbox */
      item.addEventListener('click', function () {
        var idx = parseInt(item.dataset.index, 10);
        openLightbox(items[idx].work);
      });
    });
  }

  /* ═══ LIGHTBOX ═══ */

  function initLightbox() {
    lightbox.el = document.getElementById('lightbox');
    lightbox.img = document.getElementById('lightboxImg');
    lightbox.title = document.getElementById('lightboxTitle');
    lightbox.tags = document.getElementById('lightboxTags');
    lightbox.desc = document.getElementById('lightboxDesc');
    lightbox.dots = document.getElementById('lightboxDots');
    lightbox.close = document.getElementById('lightboxClose');
    lightbox.prev = document.getElementById('lightboxPrev');
    lightbox.next = document.getElementById('lightboxNext');

    if (!lightbox.el) return;

    lightbox.close.addEventListener('click', closeLightbox);
    lightbox.prev.addEventListener('click', function () { navigateLightbox(-1); });
    lightbox.next.addEventListener('click', function () { navigateLightbox(1); });

    lightbox.el.addEventListener('click', function (e) {
      if (e.target === lightbox.el || e.target.classList.contains('lightbox-body')) {
        closeLightbox();
      }
    });

    /* Keyboard navigation */
    document.addEventListener('keydown', function (e) {
      if (!lightbox.el.classList.contains('is-open')) return;
      if (e.key === 'Escape') closeLightbox();
      if (e.key === 'ArrowLeft') navigateLightbox(-1);
      if (e.key === 'ArrowRight') navigateLightbox(1);
    });
  }

  lightbox.currentWork = null;
  lightbox.currentIndex = 0;

  function openLightbox(work) {
    lightbox.currentWork = work;
    lightbox.currentIndex = 0;

    updateLightboxContent();
    lightbox.el.classList.add('is-open');
    lightbox.el.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  }

  function closeLightbox() {
    lightbox.el.classList.remove('is-open');
    lightbox.el.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }

  function navigateLightbox(dir) {
    if (!lightbox.currentWork) return;
    var total = lightbox.currentWork.images.length;
    lightbox.currentIndex = (lightbox.currentIndex + dir + total) % total;
    updateLightboxContent();
  }

  function updateLightboxContent() {
    var work = lightbox.currentWork;
    if (!work) return;

    lightbox.img.src = work.images[lightbox.currentIndex];
    lightbox.title.textContent = work.title;
    lightbox.desc.textContent = work.desc || '';

    /* Tags */
    var tagsHtml = '';
    work.tags.forEach(function (tag) {
      tagsHtml += '<span class="item-tag">' + tag + '</span>';
    });
    lightbox.tags.innerHTML = tagsHtml;

    /* Dots */
    var dotsHtml = '';
    for (var i = 0; i < work.images.length; i++) {
      dotsHtml += '<span class="lightbox-dot' + (i === lightbox.currentIndex ? ' is-active' : '') +
                  '" data-idx="' + i + '"></span>';
    }
    lightbox.dots.innerHTML = dotsHtml;

    /* Dot clicks */
    FX.qsa('.lightbox-dot', lightbox.dots).forEach(function (dot) {
      dot.addEventListener('click', function () {
        lightbox.currentIndex = parseInt(dot.dataset.idx, 10);
        updateLightboxContent();
      });
    });

    /* Hide nav if only one image */
    var single = work.images.length <= 1;
    lightbox.prev.style.display = single ? 'none' : '';
    lightbox.next.style.display = single ? 'none' : '';
    lightbox.dots.style.display = single ? 'none' : '';
  }

})();
