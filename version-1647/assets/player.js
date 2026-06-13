(function () {
  function ready(callback) {
    if (document.readyState !== "loading") {
      callback();
      return;
    }
    document.addEventListener("DOMContentLoaded", callback);
  }

  ready(function () {
    var players = Array.prototype.slice.call(document.querySelectorAll("[data-player]"));

    players.forEach(function (shell) {
      var video = shell.querySelector("video");
      var overlay = shell.querySelector(".player-overlay");
      var source = shell.getAttribute("data-source");
      var started = false;
      var hls = null;

      function attachSource() {
        if (!video || !source) {
          return;
        }

        if (video.canPlayType("application/vnd.apple.mpegurl")) {
          video.src = source;
          return;
        }

        if (window.Hls && window.Hls.isSupported()) {
          hls = new window.Hls({
            enableWorker: true,
            lowLatencyMode: true
          });
          hls.loadSource(source);
          hls.attachMedia(video);
          return;
        }

        video.src = source;
      }

      function play() {
        if (!video) {
          return;
        }

        if (!started) {
          started = true;
          attachSource();
        }

        shell.classList.add("is-playing");
        var request = video.play();

        if (request && typeof request.catch === "function") {
          request.catch(function () {
            shell.classList.remove("is-playing");
          });
        }
      }

      if (overlay) {
        overlay.addEventListener("click", play);
      }

      if (video) {
        video.addEventListener("click", function () {
          if (!started) {
            play();
          }
        });

        video.addEventListener("play", function () {
          shell.classList.add("is-playing");
        });
      }

      window.addEventListener("pagehide", function () {
        if (hls && typeof hls.destroy === "function") {
          hls.destroy();
        }
      });
    });
  });
})();
