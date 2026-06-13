(function () {
    function onReady(callback) {
        if (document.readyState === 'loading') {
            document.addEventListener('DOMContentLoaded', callback);
        } else {
            callback();
        }
    }

    function setupMenu() {
        var button = document.querySelector('[data-menu-button]');
        var nav = document.querySelector('[data-site-nav]');
        if (!button || !nav) {
            return;
        }
        button.addEventListener('click', function () {
            nav.classList.toggle('is-open');
        });
    }

    function setupHero() {
        var root = document.querySelector('[data-hero]');
        if (!root) {
            return;
        }
        var slides = Array.prototype.slice.call(root.querySelectorAll('[data-hero-slide]'));
        var dots = Array.prototype.slice.call(root.querySelectorAll('[data-hero-dot]'));
        if (slides.length < 2) {
            return;
        }
        var current = 0;
        function show(index) {
            current = (index + slides.length) % slides.length;
            slides.forEach(function (slide, slideIndex) {
                slide.classList.toggle('is-active', slideIndex === current);
            });
            dots.forEach(function (dot, dotIndex) {
                dot.classList.toggle('is-active', dotIndex === current);
            });
        }
        dots.forEach(function (dot) {
            dot.addEventListener('click', function () {
                var index = parseInt(dot.getAttribute('data-hero-dot'), 10);
                show(index);
            });
        });
        window.setInterval(function () {
            show(current + 1);
        }, 5200);
    }

    function setupSearch() {
        var root = document.querySelector('[data-search-page]');
        if (!root) {
            return;
        }
        var input = root.querySelector('[data-search-input]');
        var region = root.querySelector('[data-region-filter]');
        var type = root.querySelector('[data-type-filter]');
        var category = root.querySelector('[data-category-filter]');
        var reset = root.querySelector('[data-search-reset]');
        var count = root.querySelector('[data-result-count]');
        var cards = Array.prototype.slice.call(root.querySelectorAll('[data-search-card]'));

        function valueOf(element) {
            return element ? element.value.trim().toLowerCase() : '';
        }

        function filter() {
            var q = valueOf(input);
            var selectedRegion = valueOf(region);
            var selectedType = valueOf(type);
            var selectedCategory = valueOf(category);
            var visible = 0;
            cards.forEach(function (card) {
                var haystack = card.getAttribute('data-search') || '';
                var matchesQuery = !q || haystack.indexOf(q) !== -1;
                var matchesRegion = !selectedRegion || (card.getAttribute('data-region') || '').toLowerCase() === selectedRegion;
                var matchesType = !selectedType || (card.getAttribute('data-type') || '').toLowerCase() === selectedType;
                var matchesCategory = !selectedCategory || (card.getAttribute('data-category') || '').toLowerCase() === selectedCategory;
                var isVisible = matchesQuery && matchesRegion && matchesType && matchesCategory;
                card.classList.toggle('is-hidden', !isVisible);
                if (isVisible) {
                    visible += 1;
                }
            });
            if (count) {
                count.textContent = '共 ' + visible + ' 部影片';
            }
        }

        [input, region, type, category].forEach(function (element) {
            if (element) {
                element.addEventListener('input', filter);
                element.addEventListener('change', filter);
            }
        });
        if (reset) {
            reset.addEventListener('click', function () {
                if (input) {
                    input.value = '';
                }
                if (region) {
                    region.value = '';
                }
                if (type) {
                    type.value = '';
                }
                if (category) {
                    category.value = '';
                }
                filter();
            });
        }
        window.addEventListener('site-search-ready', filter);
        filter();
    }

    window.setupMoviePlayer = function (config) {
        onReady(function () {
            var video = document.getElementById(config.videoId);
            var button = document.getElementById(config.buttonId);
            var source = config.source;
            var bound = false;
            var hlsInstance = null;

            function bind() {
                if (bound || !video || !source) {
                    return;
                }
                bound = true;
                if (window.Hls && window.Hls.isSupported()) {
                    hlsInstance = new window.Hls({
                        lowLatencyMode: true,
                        backBufferLength: 90
                    });
                    hlsInstance.loadSource(source);
                    hlsInstance.attachMedia(video);
                } else if (video.canPlayType('application/vnd.apple.mpegurl')) {
                    video.src = source;
                } else {
                    video.src = source;
                }
            }

            function play() {
                bind();
                if (button) {
                    button.classList.add('is-hidden');
                }
                var action = video.play();
                if (action && typeof action.catch === 'function') {
                    action.catch(function () {
                        if (button) {
                            button.classList.remove('is-hidden');
                        }
                    });
                }
            }

            if (button) {
                button.addEventListener('click', play);
            }
            if (video) {
                video.addEventListener('click', function () {
                    if (video.paused) {
                        play();
                    }
                });
                video.addEventListener('play', function () {
                    if (button) {
                        button.classList.add('is-hidden');
                    }
                });
                window.addEventListener('pagehide', function () {
                    if (hlsInstance) {
                        hlsInstance.destroy();
                    }
                });
            }
        });
    };

    onReady(function () {
        setupMenu();
        setupHero();
        setupSearch();
    });
})();
