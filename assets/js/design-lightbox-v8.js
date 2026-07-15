(function () {
  function initDesignLightbox() {
    var modal = document.getElementById('design-lightbox');
    if (!modal) return;

    var modalImage = modal.querySelector('.design-lightbox-image');
    var modalCaption = modal.querySelector('.design-lightbox-caption');
    var closeButton = modal.querySelector('.design-lightbox-close');
    var triggers = document.querySelectorAll('.design-lightbox-trigger');

    function openModal(trigger) {
      var fullImage = trigger.getAttribute('data-full-image');
      var title = trigger.getAttribute('data-title') || '';
      var description = trigger.getAttribute('data-description') || '';
      var coverImage = trigger.querySelector('img');

      if (!fullImage) return;

      modalImage.src = fullImage;
      modalImage.alt = coverImage ? (coverImage.getAttribute('alt') || title || 'Communication design image') : (title || 'Communication design image');

      if (title || description) {
        modalCaption.innerHTML = (title ? '<strong>' + title + '.</strong> ' : '') + description;
      } else {
        modalCaption.innerHTML = '';
      }

      modal.classList.add('is-active');
      modal.setAttribute('aria-hidden', 'false');
      document.body.classList.add('design-lightbox-open');
      if (closeButton) closeButton.focus();
    }

    function closeModal() {
      modal.classList.remove('is-active');
      modal.setAttribute('aria-hidden', 'true');
      document.body.classList.remove('design-lightbox-open');
      modalImage.src = '';
      modalImage.alt = '';
      modalCaption.innerHTML = '';
    }

    Array.prototype.forEach.call(triggers, function (trigger) {
      trigger.addEventListener('click', function (event) {
        event.preventDefault();
        event.stopPropagation();
        openModal(trigger);
      });
    });

    if (closeButton) {
      closeButton.addEventListener('click', function (event) {
        event.preventDefault();
        closeModal();
      });
    }

    modal.addEventListener('click', function (event) {
      if (event.target === modal) {
        closeModal();
      }
    });

    document.addEventListener('keydown', function (event) {
      if (event.key === 'Escape' && modal.classList.contains('is-active')) {
        closeModal();
      }
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initDesignLightbox);
  } else {
    initDesignLightbox();
  }
})();
