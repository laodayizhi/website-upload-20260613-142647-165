(function () {
  function ready(callback) {
    if (document.readyState !== "loading") {
      callback();
      return;
    }
    document.addEventListener("DOMContentLoaded", callback);
  }

  function escapeHtml(value) {
    return String(value || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function card(movie) {
    var tags = (movie.tags || []).slice(0, 3).map(function (tag) {
      return "<span>" + escapeHtml(tag) + "</span>";
    }).join("");

    return "" +
      "<article class=\"movie-card\">" +
        "<a class=\"poster-frame\" href=\"./" + escapeHtml(movie.file) + "\" aria-label=\"" + escapeHtml(movie.title) + "\">" +
          "<img src=\"" + escapeHtml(movie.cover) + "\" alt=\"" + escapeHtml(movie.title) + "\" loading=\"lazy\">" +
          "<span class=\"poster-glow\"></span>" +
          "<span class=\"poster-type\">" + escapeHtml(movie.type) + "</span>" +
        "</a>" +
        "<div class=\"movie-card__body\">" +
          "<div class=\"movie-card__meta\">" + escapeHtml(movie.region) + " · " + escapeHtml(movie.year) + "</div>" +
          "<h3><a href=\"./" + escapeHtml(movie.file) + "\">" + escapeHtml(movie.title) + "</a></h3>" +
          "<p>" + escapeHtml(movie.oneLine) + "</p>" +
          "<div class=\"movie-tags\">" + tags + "</div>" +
        "</div>" +
      "</article>";
  }

  ready(function () {
    var form = document.querySelector("[data-search-form]");
    var input = form ? form.querySelector("input[name='q']") : null;
    var results = document.querySelector("[data-search-results]");
    var data = window.SEARCH_MOVIES || [];

    if (!form || !input || !results || !data.length) {
      return;
    }

    var params = new URLSearchParams(window.location.search);
    var initialQuery = params.get("q") || "";
    input.value = initialQuery;

    function render(query) {
      var value = query.trim().toLowerCase();
      var list = value ? data.filter(function (movie) {
        return movie.searchText.indexOf(value) !== -1;
      }).slice(0, 120) : data.slice(0, 24);

      results.innerHTML = list.map(card).join("");
    }

    form.addEventListener("submit", function (event) {
      event.preventDefault();
      var value = input.value.trim();
      var url = value ? "./search.html?q=" + encodeURIComponent(value) : "./search.html";
      window.history.replaceState({}, "", url);
      render(value);
    });

    input.addEventListener("input", function () {
      render(input.value);
    });

    render(initialQuery);
  });
})();
