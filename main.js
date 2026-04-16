document.addEventListener('DOMContentLoaded', function() {

  // Sticky nav appears shortly before hero scrolls away.
  var stickyNavEl = document.getElementById('sticky-nav');
  var heroEl = document.querySelector('.hero');
  function updateStickyNav() {
    if (!stickyNavEl || !heroEl) return;
    var heroBottom = heroEl.getBoundingClientRect().bottom;
    stickyNavEl.classList.toggle('is-visible', heroBottom <= 80);
  }
  updateStickyNav();
  window.addEventListener('scroll', updateStickyNav, { passive: true });
  window.addEventListener('resize', updateStickyNav);

  // Parent Work subsection carousel (desktop only)
  var workSectionEl = document.querySelector('.work-section');
  var workSubsections = Array.from(document.querySelectorAll('.work-section .work-subsection'));
  var workParentArrows = [];
  var workParentIndex = 0;
  var workParentMq = window.matchMedia('(min-width: 901px)');

  function showWorkSubsection(index) {
    if (!workSubsections.length) return;
    workParentIndex = (index + workSubsections.length) % workSubsections.length;
    workSubsections.forEach(function(section, i) {
      var isActive = i === workParentIndex;
      section.hidden = !isActive;
      section.classList.toggle('is-active', isActive);
    });
  }

  function syncWorkParentMode() {
    if (!workSectionEl || !workSubsections.length) return;
    if (workParentMq.matches) {
      workSectionEl.classList.add('is-parent-carousel');
      workParentArrows.forEach(function(btn) {
        btn.disabled = false;
      });
      showWorkSubsection(workParentIndex);
      return;
    }

    workSectionEl.classList.remove('is-parent-carousel');
    workSubsections.forEach(function(section) {
      section.hidden = false;
      section.classList.remove('is-active');
    });
    workParentArrows.forEach(function(btn) {
      btn.disabled = btn.dataset.defaultDisabled === 'true';
    });
  }

  workSubsections.forEach(function(section) {
    var titleArrows = Array.from(section.querySelectorAll('.work-subsection-title > .work-arrow'));
    titleArrows.forEach(function(btn) {
      btn.dataset.defaultDisabled = btn.disabled ? 'true' : 'false';
      workParentArrows.push(btn);
      btn.addEventListener('click', function(e) {
        if (!workParentMq.matches) return;
        e.preventDefault();
        var isLeft = !!btn.querySelector('.chevron--left');
        showWorkSubsection(workParentIndex + (isLeft ? -1 : 1));
      });
    });
  });

  syncWorkParentMode();
  workParentMq.addEventListener('change', syncWorkParentMode);

  // Web Design video carousel
  var webVideoEl = document.getElementById('web-video');
  var webCarouselSources = [
    'Website Assets/1-jazz-foundation-scroll.mp4',
    'Website Assets/2-oldetowne-scroll.mp4',
    'Website Assets/3-Beerwerks Combo.mp4',
    'Website Assets/4-MusicMaker-Combo.mp4',
    'Website Assets/5-BeerWineFest-Combo.mp4'
  ];
  var webCarouselIndex = 0;
  var webVideoFadeEl = document.querySelector('.web-video-fade');
  var isWebVideoSwitching = false;
  var webVideoFadeLeadMs = 220;

  function setPlaybackRate() {
    webVideoEl.playbackRate = 1.15;
  }

  if (webVideoEl) {
    webVideoEl.addEventListener('loadedmetadata', setPlaybackRate);
    setPlaybackRate();

    function switchWebVideo(newIndex) {
      if (isWebVideoSwitching || newIndex === webCarouselIndex) return;
      isWebVideoSwitching = true;
      if (webVideoFadeEl) webVideoFadeEl.classList.add('is-active');

      setTimeout(function() {
        webVideoEl.src = webCarouselSources[newIndex];
        webVideoEl.load();
        webVideoEl.addEventListener('loadeddata', function onCanPlay() {
          webVideoEl.removeEventListener('loadeddata', onCanPlay);
          setPlaybackRate();
          webVideoEl.play();
          webCarouselIndex = newIndex;
          if (webVideoFadeEl) webVideoFadeEl.classList.remove('is-active');
          isWebVideoSwitching = false;
        });
      }, webVideoFadeLeadMs);
    }

    var webPrev = document.querySelector('.web-carousel-prev');
    var webNext = document.querySelector('.web-carousel-next');

    if (webPrev) {
      webPrev.addEventListener('click', function() {
        var newIndex = (webCarouselIndex - 1 + webCarouselSources.length) % webCarouselSources.length;
        switchWebVideo(newIndex);
      });
    }
    if (webNext) {
      webNext.addEventListener('click', function() {
        var newIndex = (webCarouselIndex + 1) % webCarouselSources.length;
        switchWebVideo(newIndex);
      });
    }
  }

  // Posters/Flyers carousel
  var posterFiles = [
    '1-RMH-052725-APlaceToBuryStrangers-4x5-NEW.png',
    '2-BB-020324-TenPoundSnail-8_5x11.png',
    '3-Ariel Pink 3x4 V2.png',
    '4-BB-040922-BoyHarsher-4x5.jpg',
    '5-BB 10 Yr Annie 4x5.jpg',
    '6-BB-120724-NoBS-4x5.jpg',
    '7-Geese 4x5.jpg',
    '8-COBRACAB-091023-PiranhaRama-4x5.jpg',
    '9-CBD Vodktoberfest 4x5.jpg',
    '10-Gauche-082623-Warehouse-4x5.jpg',
    '11-flipturn 1080x1350 4x5.jpg',
    '12-Masego-4x5.jpg',
    '13-NightoftheHunter-4x5.jpg',
    '14-Wildmans 4x5.png',
    '15-BaseballProject-4x5.jpg',
    '16-Indigo Girls 1080x1350 4x5.png',
    '17-Jerry Joseph 4x5.jpg',
    '18-Melt 4x5.jpg',
    '19-No BS 4x5.png',
    '20-Pride-in-the-ViBe-2022-4x5-SocialMediaPost.jpg',
    '21-Benet-4x5.jpg',
    '22-PsymonSpine-V2-4x5.jpg',
    '23-TeganAndSara-NATIONAL-4x5.jpg',
    '24-Smino 4x5.jpg',
    '25-TakeMeToTheRiver-4x5.jpg',
    '26-TLC Portrait 4x5.png'
  ];
  var posterIndex = 0;
  var posterStage = document.getElementById('poster-carousel-stage');
  var posterPrevImg = document.getElementById('poster-prev');
  var posterCurrentImg = document.getElementById('poster-current');
  var posterNextImg = document.getElementById('poster-next');
  var posterPrevBtn = document.querySelector('.poster-carousel-prev');
  var posterNextBtn = document.querySelector('.poster-carousel-next');
  var isPosterSwitching = false;
  var posterSwitchMs = 220;

  function toPosterAlt(fileName) {
    return fileName
      .replace(/^\d+-/, '')
      .replace(/\.[^.]+$/, '')
      .replace(/[-_]/g, ' ');
  }

  function getPosterPath(fileName) {
    return 'Website Assets/Poster Carousel/' + fileName;
  }

  function renderPosterState() {
    if (!posterPrevImg || !posterCurrentImg || !posterNextImg || !posterFiles.length) return;
    var total = posterFiles.length;
    var prevIndex = (posterIndex - 1 + total) % total;
    var nextIndex = (posterIndex + 1) % total;

    posterPrevImg.src = getPosterPath(posterFiles[prevIndex]);
    posterCurrentImg.src = getPosterPath(posterFiles[posterIndex]);
    posterNextImg.src = getPosterPath(posterFiles[nextIndex]);

    posterPrevImg.alt = toPosterAlt(posterFiles[prevIndex]);
    posterCurrentImg.alt = toPosterAlt(posterFiles[posterIndex]);
    posterNextImg.alt = toPosterAlt(posterFiles[nextIndex]);
  }

  function shiftPoster(direction) {
    if (isPosterSwitching || !posterFiles.length) return;
    isPosterSwitching = true;
    if (!posterStage) {
      posterIndex = (posterIndex + direction + posterFiles.length) % posterFiles.length;
      renderPosterState();
      isPosterSwitching = false;
      return;
    }

    posterStage.classList.add('is-switching');
    setTimeout(function() {
      posterIndex = (posterIndex + direction + posterFiles.length) % posterFiles.length;
      renderPosterState();
      posterStage.classList.remove('is-switching');
      isPosterSwitching = false;
    }, posterSwitchMs);
  }

  if (posterPrevBtn && posterNextBtn && posterCurrentImg) {
    posterIndex = 0;
    renderPosterState();

    posterPrevBtn.addEventListener('click', function() {
      shiftPoster(-1);
    });
    posterNextBtn.addEventListener('click', function() {
      shiftPoster(1);
    });
  }

  // Contact form AJAX submit + in-page confirmation
  var contactForm = document.querySelector('.contact-form');
  var contactConfirm = document.getElementById('contact-confirm');
  var contactConfirmText = document.getElementById('contact-confirm-text');
  var contactConfirmClose = document.getElementById('contact-confirm-close');

  function setContactConfirmMessage(message) {
    if (contactConfirmText) contactConfirmText.textContent = message;
    if (contactConfirm) contactConfirm.removeAttribute('hidden');
  }

  function closeContactConfirm() {
    if (contactConfirm) contactConfirm.setAttribute('hidden', '');
  }

  if (contactConfirmClose) {
    contactConfirmClose.addEventListener('click', closeContactConfirm);
  }
  if (contactConfirm) {
    var confirmBackdrop = contactConfirm.querySelector('.contact-confirm-backdrop');
    if (confirmBackdrop) confirmBackdrop.addEventListener('click', closeContactConfirm);
  }

  if (contactForm) {
    contactForm.addEventListener('submit', async function(e) {
      e.preventDefault();
      var submitButton = contactForm.querySelector('.contact-submit');
      if (submitButton) submitButton.disabled = true;

      try {
        var response = await fetch(contactForm.action, {
          method: 'POST',
          body: new FormData(contactForm),
          headers: { 'Accept': 'application/json' }
        });

        if (!response.ok) throw new Error('Request failed');

        contactForm.reset();
        setContactConfirmMessage('Thanks! Your message has been sent.');
      } catch (err) {
        setContactConfirmMessage('Message failed to send. Please try again.');
      } finally {
        if (submitButton) submitButton.disabled = false;
      }
    });
  }

  // Work modal
  var modal = document.getElementById('work-modal');
  var modalImg = modal.querySelector('.work-modal-img');
  var modalVideo = modal.querySelector('.work-modal-video');
  var thumbs = Array.from(document.querySelectorAll('#logos-grid .work-thumb'));
  var currentIndex = 0;

  function isVideoSource(src) {
    return /\.(mp4|webm|ogg|mov)$/i.test(src || '');
  }

  function renderModalMedia(thumb) {
    var fullSrc = thumb.dataset.full;
    var altText = thumb.dataset.alt || '';

    if (isVideoSource(fullSrc)) {
      modalImg.style.display = 'none';
      modalImg.src = '';
      modalVideo.style.display = 'block';
      modalVideo.src = fullSrc;
      modalVideo.setAttribute('aria-label', altText);
      modalVideo.play();
      return;
    }

    modalVideo.pause();
    modalVideo.style.display = 'none';
    modalVideo.removeAttribute('aria-label');
    modalVideo.src = '';
    modalImg.style.display = 'block';
    modalImg.src = fullSrc;
    modalImg.alt = altText;
  }

  function openModal(index) {
    currentIndex = index;
    var thumb = thumbs[currentIndex];
    renderModalMedia(thumb);
    modal.removeAttribute('hidden');
    document.body.style.overflow = 'hidden';
  }

  function closeModal() {
    modal.setAttribute('hidden', '');
    document.body.style.overflow = '';
    modalImg.src = '';
    modalVideo.pause();
    modalVideo.src = '';
  }

  function showPrev() {
    currentIndex = (currentIndex - 1 + thumbs.length) % thumbs.length;
    var thumb = thumbs[currentIndex];
    renderModalMedia(thumb);
  }

  function showNext() {
    currentIndex = (currentIndex + 1) % thumbs.length;
    var thumb = thumbs[currentIndex];
    renderModalMedia(thumb);
  }

  thumbs.forEach(function(thumb, i) {
    thumb.addEventListener('click', function() { openModal(i); });
  });

  modal.querySelector('.work-modal-backdrop').addEventListener('click', closeModal);
  modal.querySelector('.work-modal-close').addEventListener('click', closeModal);
  modal.querySelector('.work-modal-prev').addEventListener('click', showPrev);
  modal.querySelector('.work-modal-next').addEventListener('click', showNext);

  document.addEventListener('keydown', function(e) {
    if (modal.hasAttribute('hidden')) return;
    if (e.key === 'Escape') closeModal();
    if (e.key === 'ArrowLeft') showPrev();
    if (e.key === 'ArrowRight') showNext();
  });

});
