(function () {
  function bindPlayer(stage) {
    const video = stage.querySelector('video');
    const button = stage.querySelector('[data-play-button]');
    const stream = stage.getAttribute('data-stream');
    let initialized = false;
    let hlsInstance = null;

    function initialize() {
      if (initialized || !video || !stream) {
        return;
      }

      initialized = true;

      if (window.Hls && window.Hls.isSupported()) {
        hlsInstance = new window.Hls({
          enableWorker: true,
          lowLatencyMode: true
        });
        hlsInstance.loadSource(stream);
        hlsInstance.attachMedia(video);
      } else if (video.canPlayType('application/vnd.apple.mpegurl')) {
        video.src = stream;
      } else {
        video.src = stream;
      }
    }

    function playVideo() {
      initialize();
      const promise = video.play();
      if (promise && typeof promise.catch === 'function') {
        promise.catch(function () {});
      }
    }

    if (button) {
      button.addEventListener('click', playVideo);
    }

    if (video) {
      video.addEventListener('click', function () {
        if (video.paused) {
          playVideo();
        }
      });
      video.addEventListener('play', function () {
        stage.classList.add('playing');
      });
      video.addEventListener('pause', function () {
        stage.classList.remove('playing');
      });
      video.addEventListener('ended', function () {
        stage.classList.remove('playing');
      });
    }

    window.addEventListener('beforeunload', function () {
      if (hlsInstance) {
        hlsInstance.destroy();
      }
    });
  }

  document.querySelectorAll('[data-stream]').forEach(bindPlayer);
})();
