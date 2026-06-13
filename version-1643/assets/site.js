(function () {
  const menuButton = document.querySelector('[data-menu-button]');
  const mobileMenu = document.querySelector('[data-mobile-menu]');

  if (menuButton && mobileMenu) {
    menuButton.addEventListener('click', function () {
      mobileMenu.classList.toggle('open');
    });
  }

  const hero = document.querySelector('[data-hero]');
  if (hero) {
    const slides = Array.from(hero.querySelectorAll('[data-hero-slide]'));
    const dots = Array.from(hero.querySelectorAll('[data-hero-dot]'));
    const thumbs = Array.from(document.querySelectorAll('[data-hero-thumb]'));
    let current = 0;

    function showSlide(index) {
      current = (index + slides.length) % slides.length;
      slides.forEach(function (slide, slideIndex) {
        slide.classList.toggle('active', slideIndex === current);
      });
      dots.forEach(function (dot, dotIndex) {
        dot.classList.toggle('active', dotIndex === current);
      });
      thumbs.forEach(function (thumb, thumbIndex) {
        thumb.classList.toggle('active', thumbIndex === current);
      });
    }

    dots.forEach(function (dot) {
      dot.addEventListener('click', function () {
        showSlide(Number(dot.dataset.heroDot || 0));
      });
    });

    thumbs.forEach(function (thumb) {
      thumb.addEventListener('mouseenter', function () {
        showSlide(Number(thumb.dataset.heroThumb || 0));
      });
    });

    if (slides.length > 1) {
      setInterval(function () {
        showSlide(current + 1);
      }, 5200);
    }
  }

  const filterForm = document.querySelector('[data-filter-form]');
  if (filterForm) {
    const keywordInput = filterForm.querySelector('[data-filter-keyword]');
    const yearSelect = filterForm.querySelector('[data-filter-year]');
    const regionSelect = filterForm.querySelector('[data-filter-region]');
    const cards = Array.from(document.querySelectorAll('[data-title]'));
    const emptyState = document.querySelector('[data-empty-state]');

    function applyFilter() {
      const keyword = (keywordInput && keywordInput.value || '').trim().toLowerCase();
      const year = yearSelect && yearSelect.value || '';
      const region = regionSelect && regionSelect.value || '';
      let visibleCount = 0;

      cards.forEach(function (card) {
        const searchable = [
          card.dataset.title || '',
          card.dataset.genre || '',
          card.dataset.year || '',
          card.dataset.region || '',
          card.dataset.tags || ''
        ].join(' ').toLowerCase();
        const matchesKeyword = !keyword || searchable.includes(keyword);
        const matchesYear = !year || card.dataset.year === year;
        const matchesRegion = !region || card.dataset.region === region;
        const isVisible = matchesKeyword && matchesYear && matchesRegion;

        card.style.display = isVisible ? '' : 'none';
        if (isVisible) {
          visibleCount += 1;
        }
      });

      if (emptyState) {
        emptyState.classList.toggle('show', visibleCount === 0);
      }
    }

    filterForm.addEventListener('submit', function (event) {
      event.preventDefault();
      applyFilter();
    });
    filterForm.addEventListener('input', applyFilter);
    filterForm.addEventListener('change', applyFilter);
    applyFilter();
  }

  const searchRoot = document.querySelector('[data-search-results]');
  if (searchRoot && Array.isArray(window.SiteMovieIndex)) {
    const params = new URLSearchParams(window.location.search);
    const keyword = (params.get('q') || '').trim();
    const input = document.querySelector('[data-search-input]');
    const title = document.querySelector('[data-search-title]');

    if (input) {
      input.value = keyword;
    }

    function movieCard(movie) {
      return [
        '<article class="movie-card" data-title="' + escapeHtml(movie.title) + '" data-genre="' + escapeHtml(movie.genre) + '" data-year="' + escapeHtml(movie.year) + '" data-region="' + escapeHtml(movie.region) + '" data-tags="' + escapeHtml(movie.tags.join(' ')) + '">',
        '  <a class="card-cover" href="' + escapeHtml(movie.url) + '">',
        '    <img src="' + escapeHtml(movie.cover) + '" alt="' + escapeHtml(movie.title) + '" loading="lazy">',
        '    <span class="card-badge">' + escapeHtml(movie.genre) + '</span>',
        '    <span class="card-duration">' + escapeHtml(movie.duration) + '</span>',
        '  </a>',
        '  <div class="card-body">',
        '    <h3><a href="' + escapeHtml(movie.url) + '">' + escapeHtml(movie.title) + '</a></h3>',
        '    <p>' + escapeHtml(movie.oneLine) + '</p>',
        '    <div class="card-meta">',
        '      <span>' + escapeHtml(movie.year) + '</span>',
        '      <span>' + escapeHtml(movie.region) + '</span>',
        '    </div>',
        '  </div>',
        '</article>'
      ].join('\n');
    }

    function escapeHtml(value) {
      return String(value)
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&#039;');
    }

    const normalized = keyword.toLowerCase();
    const results = normalized
      ? window.SiteMovieIndex.filter(function (movie) {
        const searchable = [
          movie.title,
          movie.oneLine,
          movie.genre,
          movie.year,
          movie.region,
          movie.tags.join(' ')
        ].join(' ').toLowerCase();
        return searchable.includes(normalized);
      })
      : window.SiteMovieIndex.slice(0, 96);

    if (title) {
      title.textContent = keyword ? '搜索：' + keyword : '片库推荐';
    }

    searchRoot.innerHTML = results.map(movieCard).join('\n');

    const emptyState = document.querySelector('[data-empty-state]');
    if (emptyState) {
      emptyState.classList.toggle('show', results.length === 0);
    }
  }
})();
