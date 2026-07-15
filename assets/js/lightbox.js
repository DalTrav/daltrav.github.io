(function () {
  const lightbox = document.getElementById('image-lightbox');
  if (!lightbox) return;

  const image = lightbox.querySelector('.image-lightbox-img');
  const caption = lightbox.querySelector('.image-lightbox-caption');
  const closeButton = lightbox.querySelector('.image-lightbox-close');
  const links = document.querySelectorAll('.lightbox-link');

  function openLightbox(link) {
    const thumb = link.querySelector('img');
    const figure = link.closest('figure');
    const figcaption = figure ? figure.querySelector('figcaption') : null;

    // Cover image and overlay image are intentionally separate.
    // The overlay image comes from data-lightbox-src first, then href as fallback.
    const overlaySrc =
      link.getAttribute('data-lightbox-src') ||
      link.getAttribute('data-overlay-src') ||
      link.getAttribute('href');

    const overlayCaption =
      link.getAttribute('data-lightbox-caption') ||
      link.getAttribute('data-overlay-caption') ||
      (figcaption ? figcaption.innerHTML : '');

    if (!overlaySrc) return;

    image.setAttribute('src', overlaySrc);
    image.setAttribute('alt', thumb ? (thumb.getAttribute('alt') || overlayCaption || '') : '');
    caption.innerHTML = figcaption ? figcaption.innerHTML : overlayCaption;

    lightbox.classList.add('active');
    lightbox.setAttribute('aria-hidden', 'false');
    document.body.classList.add('lightbox-open');

    if (closeButton) closeButton.focus();
  }

  function closeLightbox() {
    lightbox.classList.remove('active');
    lightbox.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('lightbox-open');

    image.setAttribute('src', '');
    image.setAttribute('alt', '');
    caption.innerHTML = '';
  }

  links.forEach(function (link) {
    link.addEventListener('click', function (event) {
      event.preventDefault();
      openLightbox(link);
    });
  });

  if (closeButton) {
    closeButton.addEventListener('click', closeLightbox);
  }

  lightbox.addEventListener('click', function (event) {
    if (event.target === lightbox) {
      closeLightbox();
    }
  });

  document.addEventListener('keydown', function (event) {
    if (event.key === 'Escape' && lightbox.classList.contains('active')) {
      closeLightbox();
    }
  });
})();
