document.addEventListener('DOMContentLoaded', function () {
  document.querySelectorAll('[data-external-kind]').forEach(function (container) {
    var button = container.querySelector('button');
    if (!button) return;

    button.addEventListener('click', function () {
      var kind = container.dataset.externalKind;
      var media;

      if (kind === 'youtube' && /^[A-Za-z0-9_-]{11}$/.test(container.dataset.videoId || '')) {
        media = document.createElement('iframe');
        media.src = 'https://www.youtube-nocookie.com/embed/' + container.dataset.videoId;
        media.title = container.dataset.title || 'YouTube';
        media.allow = 'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share';
        media.allowFullscreen = true;
        media.referrerPolicy = 'strict-origin-when-cross-origin';
      } else if (kind === 'giphy') {
        var source;
        try { source = new URL(container.dataset.source); } catch (error) { return; }
        if (source.protocol !== 'https:' || !/^media\d+\.giphy\.com$/.test(source.hostname)) return;
        media = document.createElement('img');
        media.src = source.href;
        media.alt = container.dataset.title || 'GIF de Giphy';
        media.referrerPolicy = 'strict-origin-when-cross-origin';
      } else {
        return;
      }

      media.className = 'external-media__content';
      container.replaceChildren(media);
    });
  });
});
