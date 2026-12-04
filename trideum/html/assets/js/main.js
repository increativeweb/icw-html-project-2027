/*-----------------------------------------------------------------------------------*/
/* MAIN
/*-----------------------------------------------------------------------------------*/
var $ = jQuery.noConflict();

jQuery(document).ready(function ($) {
    $('[data-bs-toggle="tooltip"]').tooltip();

    if ($('.main-header').length) {
        $('.navbar-toggler').on('click', function () {
            $(".main-header").toggleClass('is-visible');
            $('body').toggleClass('overflow-hidden');
            $(this).toggleClass('is-visible');
            $('.bg-overlay').toggleClass('is-visible');
        });
        $(document).on('click', function (e) {
            if ($(window).width() >= 1200) return;
            if (!$(e.target).closest('.navbar-collapse, .navbar-toggler').length) {
                $('.main-header, .navbar-toggler').removeClass('is-visible');
                $('.main-header, .navbar-toggler').removeClass('is-visible');
                $('body').removeClass('overflow-hidden');
                $('.bg-overlay').removeClass('is-visible');
            }
        });
        if ($('li.menu-item-has-children').length) {
            $('li.menu-item-has-children > a').after('<i class="arrow"></i>');
        }
        // $('ul.mainMenu li.menu-item-has-children:not(.mega-menu) .arrow, ul.mainMenu li.menu-item-has-children:not(.mega-menu) > a[href="#"][rel]').on('click', function (e) {
        //     // $('.menu-item-has-children .arrow').on('click', function (e) {
        //     e.preventDefault();
        //     e.stopPropagation();

        //     const $li = $(this).closest('.menu-item-has-children');
        //     const $submenu = $li.children('.sub-menu');

        //     $(this).toggleClass('is-active');
        //     $submenu.stop(true, true).slideToggle(300);
        // });

        document.addEventListener('click', function (e) {
            const trigger = e.target.closest(
                'ul.mainMenu li.menu-item-has-children > button, ul.mainMenu li.menu-item-has-children > .arrow'
            );

            if (!trigger) {
                return;
            }

            const $li = $(trigger).parent();
            const $button = $li.children('button[aria-expanded]');
            const $arrow = $li.children('.arrow');
            const $submenu = $li.children('.mega-sub-menu');

            if (!$button.length || !$submenu.length) {
                return;
            }

            e.preventDefault();
            e.stopPropagation(); // prevents other handlers from toggling it again

            // Finish any running animation, then check the real state
            $submenu.stop(true, true);
            const willOpen = !$submenu.is(':visible');

            // console.log('clicked', { willOpen });

            $button.attr('aria-expanded', String(willOpen));
            $arrow.toggleClass('is-active', willOpen);
            $submenu.slideToggle(300);
        }, true); // true = capture phase

  



        $('ul.mainMenu li.menu-item-has-children.mega-menu .arrow').on('click', function (e) {
            e.preventDefault();
            e.stopPropagation();

            const $li = $(this).closest('.menu-item-has-children');
            const $mega_submenu = $li.children('.mega-sub-menu');

            $(this).toggleClass('is-active');
            $mega_submenu.stop(true, true).slideToggle(300);
        });
        $(window).on('resize', function () {
            if ($(window).width() >= 1200) {
                $('.main-header, .navbar-toggler, .bg-overlay').removeClass('is-visible');
                $('body').removeClass('overflow-hidden');
            }
        });

        const $megamenu = $('li.menu-item-object-service');
        if ($megamenu.length) {
            const $link = $megamenu.find('> a').first();
            const $submenu = $megamenu.find('> .mega-sub-menu').first();
            if ($link.length && $submenu.length) {
                const menuId = 'what-we-do-menu';
                $submenu.attr('id', menuId);
                const $button = $('<button>', {
                    type: 'button',
                    class: $link.attr('class'),
                    'aria-expanded': 'false',
                    'aria-controls': menuId
                }).html($link.html());
                $link.replaceWith($button);
            }
        } 
        
        // aria expanded true and false conrol
        const menuItems = document.querySelectorAll('.menu-item-has-children');

        menuItems.forEach((item) => {
        const btn = item.querySelector('button[aria-expanded]');
        if (!btn) return;
        const setExpanded = (state) => {
            btn.setAttribute('aria-expanded', String(state));
        };
        // Sync with CSS :hover on desktop
        item.addEventListener('mouseenter', () => setExpanded(true));
        item.addEventListener('mouseleave', () => setExpanded(false));
        // Sync with CSS :focus and :focus-within
        item.addEventListener('focusin', () => setExpanded(true));
        item.addEventListener('focusout', (e) => {
            // Only collapse if focus moves completely outside this menu item
            if (!item.contains(e.relatedTarget)) {
            setExpanded(false);
            }
        });
        

        // Handle click (useful for mobile or explicit button clicks)
        btn.addEventListener('click', () => {
            const isExpanded = btn.getAttribute('aria-expanded') === 'true';
            setExpanded(!isExpanded);
            item.classList.toggle('is-open', !isExpanded);
        });
        });      

        $('.navbar-toggler').on('click', function () {
            const isExpanded = $(this).attr('aria-expanded') === 'true';
            $(this).attr('aria-expanded', !isExpanded);
        });


    }

    if ($('.icw-progress-goto').length > 0) {
        var progressPath = document.querySelector('.icw-progress-goto path');
        var pathLength = progressPath.getTotalLength();

        progressPath.style.transition = progressPath.style.WebkitTransition = 'none';
        progressPath.style.strokeDasharray = pathLength + ' ' + pathLength;
        progressPath.style.strokeDashoffset = pathLength;
        progressPath.getBoundingClientRect();
        progressPath.style.transition = progressPath.style.WebkitTransition = 'stroke-dashoffset 10ms linear';

        var updateProgress = function () {
            var scroll = $(window).scrollTop();
            var height = $(document).height() - $(window).height();
            var progress = pathLength - (scroll * pathLength / height);
            progressPath.style.strokeDashoffset = progress;
        }

        updateProgress();
        $(window).scroll(updateProgress);

        var offset = 200;
        var duration = 550;

        jQuery(window).on('scroll', function () {
            if (jQuery(this).scrollTop() > offset) {
                jQuery('.icw-progress-goto').addClass('active-progress');
            } else {
                jQuery('.icw-progress-goto').removeClass('active-progress');
            }
        });

        jQuery('.icw-progress-goto').on('click', function (event) {
            event.preventDefault();
            jQuery('html, body').animate({ scrollTop: 0 }, duration);
            return false;
        });
    }

    const $logoBlock = $('.site-logo-block');
    if ($logoBlock.length) {
        $(window).on('scroll', function () {
            const logoBlockTop = $logoBlock.offset().top;
            const windowBottom = $(window).scrollTop() + $(window).height();

            // Toggle class based on footer visibility
            $logoBlock.toggleClass('is-animate', windowBottom >= logoBlockTop);
        });
    }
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

    if ($('.forminator-button.forminator-button-submit').length) {
        $('.forminator-button.forminator-button-submit').attr('type', 'submit');
    }
});


// icw-anim
function playAnimReveal(section) {
    section.querySelectorAll('.icw-anim').forEach((el, i) => {
        el.classList.remove('animated');
        const delay = i * 150;
        setTimeout(() => { el.classList.add('animated'); }, delay);
    });
}
const io = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) { playAnimReveal(entry.target); observer.unobserve(entry.target); }
    });
}, {
    root: null, rootMargin: '0px 0px -20% 0px'
});
document.querySelectorAll('section').forEach(section => { io.observe(section); });
document.querySelectorAll('footer').forEach(section => { io.observe(section); });

// Disable right-click on IMG, SVG, and Lottie
document.addEventListener('contextmenu', function (e) {

    const target = e.target;

    const imgEl = target.tagName === 'IMG' ? target : null;
    const svgEl = target.closest && target.closest('svg');
    const lottieEl = target.closest && target.closest('lottie-player');

    const el = imgEl || svgEl || lottieEl;

    if (el) {
        e.preventDefault();

        el.classList.add('icw-zigzag-effect');

        setTimeout(() => {
            el.classList.remove('icw-zigzag-effect');
        }, 500); // match animation duration
    }
});

//after each guterburg section add container div
// document.querySelectorAll('section').forEach(function (section) {
//     if (section.querySelector(':scope > .container')) {
//         return;
//     }
//     var container = document.createElement('div');
//     container.classList.add('container');
//     while (section.firstChild) {
//         container.appendChild(section.firstChild);
//     }
//     section.appendChild(container);
// });

