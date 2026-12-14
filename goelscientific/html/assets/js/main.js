/*-----------------------------------------------------------------------------------*/
/* MAIN
/*-----------------------------------------------------------------------------------*/
var $ = jQuery.noConflict();

jQuery(document).ready(function ($) {
    if ($('.main-header').length) {
        if ($('li.menu-item-has-children').length) {
            $('li.menu-item-has-children > a, li.menu-item-has-children > button').after('<i class="arrow"></i>');
        }
        $('.menu-item-has-children .arrow').on('click', function (e) {
            e.preventDefault();
            e.stopPropagation();

            const $li = $(this).closest('.menu-item-has-children');
            const $submenu = $li.children('.sub-menu');

            $(this).toggleClass('is-active');
            $submenu.stop(true, true).slideToggle(300);
        });
    }
});

// Multiple Img Splide Slider 
if ($('.multiple-img-splide').length) {
    $('.multiple-img-splide').each(function () {
        const $slider = $(this);
        const slideLength = $slider.find('.splide__slide').length;
        const multiImgSplide = new Splide(this, {
            type: 'fade',
            rewind: true,
            arrows: false,
            pagination: slideLength > 1,
            drag: slideLength > 1,
            autoplay: slideLength > 1,
            interval: 5000,
            speed: 1000,
            pauseOnHover: true,
            pauseOnFocus: false,
            updateOnMove: true,
            perPage: 1,
            perMove: 1,
            classes: {
                pagination: 'splide__pagination is-light',
            },
        });
        multiImgSplide.on('mounted resize', function () {
            if (slideLength <= 1) {
                multiImgSplide.options = {
                    ...multiImgSplide.options,
                    drag: false,
                    arrows: false,
                    pagination: false,
                    autoplay: false,
                };
                $slider.addClass('slider-disabled');
            } else {
                multiImgSplide.options = {
                    ...multiImgSplide.options,
                    drag: true,
                    pagination: true,
                    autoplay: true,
                };
                $slider.removeClass('slider-disabled');
            }
            multiImgSplide.refresh();
        });
        multiImgSplide.mount();
    });
}

// Autoplay video
if ($('.media-block.is-video').length > 0) {
    $('.media-block.is-video:not(:has(.glightbox))').each(function () {
        const $block = $(this);
        const video = $block.find('video').get(0);
        const $icon = $block.find('.play-icon');
        if (!video) return;
        const playVideo = () => {
            video.play().then(() => { $block.addClass('video-playing'); $icon.addClass('d-none'); }).catch(() => {});
        };
        const pauseVideo = () => { video.pause(); $block.removeClass('video-playing'); $icon.removeClass('d-none'); };
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => { entry.isIntersecting ? playVideo() : pauseVideo(); });
        }, {
            threshold: 0.9
        });
        observer.observe(video);
    });
}

(function () {
    var d = document;
    var w = window;
    var html = d.documentElement;
    var reduceMotion = w.matchMedia('(prefers-reduced-motion: reduce)').matches;
    var EASE = 'cubic-bezier(0.22, 1, 0.36, 1)';
    function vh() {return w.innerHeight || html.clientHeight;}
    function maskTarget(el) {
        if (el.matches('.img-frame')) return el;
        return el.querySelector('.img-frame') || el;
    }
    function revealMask(el) {
        var target = maskTarget(el);
        var img = target.querySelector('img');
        var dir = el.getAttribute('data-mask') || 'up';
        var duration = parseInt(el.getAttribute('data-mask-duration'), 10) || (el.classList.contains('hero-section') ? 1500 : 1150);
        var delay = parseInt(el.getAttribute('data-mask-delay'), 10) || 0;
        var masks = {
            up: 'inset(100% 0 0 0)',
            down: 'inset(0 0 100% 0)',
            left: 'inset(0 100% 0 0)',
            right: 'inset(0 0 0 100%)'
        };
        var from = masks[dir] || masks.up;
        var revealed = 'inset(0 0 0 0)';
        var trigger = target === el ? (el.parentElement || el) : el;
        var finished = false;
        function animate() {
            if (finished) return;
            finished = true;
            if (reduceMotion) {
                target.style.clipPath = revealed;
                el.dispatchEvent(new CustomEvent('se:revealed'));
                return;
            }
            if (!target.animate) {
                target.style.clipPath = revealed;
                el.dispatchEvent(new CustomEvent('se:revealed'));
                return;
            }
            target.style.clipPath = revealed;
            var animation = target.animate(
                [
                    { clipPath: from },
                    { clipPath: revealed }
                ],
                {
                    duration: duration,
                    delay: delay,
                    easing: EASE,
                    fill: 'backwards'
                }
            );
            if (img) {
                img.animate(
                    [
                        { scale: '1.16' },
                        { scale: '1' }
                    ],
                    {
                        duration: duration + 500,
                        delay: delay,
                        easing: EASE,
                        fill: 'both'
                    }
                );
            }
            animation.onfinish = function () {
                target.style.clipPath = '';
                el.dispatchEvent(new CustomEvent('se:revealed'));
            };
        }
        if (reduceMotion) {
            animate();
            return;
        }
        // Keep the image hidden until it enters the viewport.
        target.style.clipPath = from;
        if (!('IntersectionObserver' in w)) {
            animate();
            return;
        }
        var observer = new IntersectionObserver(function (entries) {
            entries.forEach(function (entry) {
                if (entry.isIntersecting) {
                    observer.disconnect();
                    animate();
                }
            });
        }, {
            threshold: 0,
            rootMargin: '0px 0px -40% 0px'
        });
        observer.observe(trigger);
        // Immediately reveal elements already visible on page load.
        if (trigger.getBoundingClientRect().top < vh() * 0.4 &&
            trigger.getBoundingClientRect().bottom > 0) {
            observer.disconnect();
            animate();
        }
    }
    d.querySelectorAll('[data-mask]').forEach(function (el) {
        revealMask(el);
    });
})();


(function () {
    var w = window;
    var elements = document.querySelectorAll('.f-img-anim');

    if (!elements.length) return;

    var ticking = false;
    var reduceMotion = w.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (reduceMotion) return;

    var items = Array.prototype.map.call(elements, function (el) {
        return {
            el: el,
            current: 0,
            target: 0
        };
    });

    function updateTargets() {
        var vh = w.innerHeight;

        items.forEach(function (item) {
            var rect = item.el.getBoundingClientRect();
            var start = vh * 1;
            var end = vh * 0.50;
            var progress = (start - rect.top) / (start - end);
            progress = Math.max(0, Math.min(1, progress));
            item.target = progress;
        });
        if (!ticking) {
            ticking = true;
            w.requestAnimationFrame(animate);
        }
    }
    function animate() {
        var moving = false;
        items.forEach(function (item) {
            item.current += (item.target - item.current) * 0.12;
            if (Math.abs(item.target - item.current) > 0.001) {moving = true;} else {item.current = item.target;}
            var progress = item.current;
            var scale = 0.90 + (progress * 0.10);
            var translateY = 28 * (1 - progress);
            var rotateX = 8 * (1 - progress);
            item.el.style.transform = 'perspective(1400px) ' + 'translate3d(0, ' + translateY + 'px, 0) ' + 'scale(' + scale + ') ' + 'rotateX(' + rotateX + 'deg)';
        });
        if (moving) {w.requestAnimationFrame(animate);} 
        else {ticking = false;}
    }
    w.addEventListener('scroll', updateTargets, { passive: true });
    w.addEventListener('resize', updateTargets);
    updateTargets();
})();
