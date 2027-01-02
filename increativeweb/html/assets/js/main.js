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
        const $headerNote = $('.main-header .header-note');
        if ($headerNote.length) {
            const HIDE_AT = 70;
            const SHOW_AT = 5;
            let isHidden = false;
            let ticking = false;
            function applyState(shouldHide, immediate = false) {
                if (shouldHide === isHidden && !immediate) return;
                isHidden = shouldHide;
                $headerNote.stop(true, false);
                if (immediate) { shouldHide ? $headerNote.hide() : $headerNote.show(); return;}
                shouldHide ? $headerNote.slideUp(250) : $headerNote.slideDown(250);
            }
            function updateOnScroll() {
                const y = $(window).scrollTop();
                if (!isHidden && y > HIDE_AT) {applyState(true);} 
                else if (isHidden && y < SHOW_AT) {applyState(false);}
                ticking = false;
            }
            $(window).on('scroll', function () {
                if (!ticking) {
                    window.requestAnimationFrame(updateOnScroll);
                    ticking = true;
                }
            });
            applyState($(window).scrollTop() > HIDE_AT, true);
        }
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
// document.querySelectorAll('footer').forEach(section => { io.observe(section); });

// Header Bg-Animation
$(window).on('load', function () {
    const pageHeader = document.querySelector('.page-header');
    if (!pageHeader) return;
    const headerContent = pageHeader.querySelector('.header-content-block');
    const container = headerContent?.querySelector('.container');
    if (!headerContent || !container) return;
    let ticking = false;
    let startWidth = 0;
    let maxWidth = 0;
    const scrollDistance = 500;
    function setDimensions() {
        startWidth = Math.min(container.offsetWidth + 180, pageHeader.clientWidth);
        maxWidth = pageHeader.clientWidth;
        headerContent.style.width = startWidth + 'px';
        updateHeaderWidth();
    }
    function updateHeaderWidth() {
        const scrollY = window.scrollY;
        const scrollProgress = Math.min(Math.max(scrollY / scrollDistance, 0), 1);
        const currentWidth = startWidth + (maxWidth - startWidth) * scrollProgress;
        headerContent.style.width = currentWidth + 'px';
    }
    function onScroll() {
        if (ticking) return;
        ticking = true;
        requestAnimationFrame(function () {
            updateHeaderWidth();
            ticking = false;
        });
    }
    setDimensions();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', setDimensions);
});

// Footer Bg-Animation
$(window).on('load', function () {
    const footer = document.querySelector('.main-footer');
    if (!footer) return;
    const wrapper = footer.querySelector('.footer-wrapper');
    const container = wrapper.querySelector('.container');
    if (!wrapper || !container) return;
    let ticking = false;
    function updateFooterWidth() {
        const footerRect = footer.getBoundingClientRect();
        const viewportHeight = window.innerHeight;
        const progress = Math.min(Math.max((viewportHeight - footerRect.top) / footerRect.height,0),1);
        const extraWidth = footer.clientWidth * 0.05;
        const startWidth = Math.min(container.offsetWidth + extraWidth,footer.clientWidth);
        const endWidth = footer.clientWidth;
        const currentWidth = startWidth + (endWidth - startWidth) * progress;
        wrapper.style.width = currentWidth + 'px';
    }
    function onScroll() {
        if (!ticking) {
            window.requestAnimationFrame(function () {
                updateFooterWidth();
                ticking = false;
            });
            ticking = true;
        }
    }
    updateFooterWidth();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', updateFooterWidth);
});

// Case Study Filter Animation
jQuery(function ($) {
    'use strict';
    var $tabs = $('.nav-filter li');
    var $activeBg = $('.nav-filter .active-bg');    
    function moveActiveBg() {
        var tab = $tabs.filter('.active')[0];
        if (!tab || !$activeBg.length) {
            return;
        }
        $activeBg.css({
            left: tab.offsetLeft + 'px',
            width: tab.offsetWidth + 'px'
        });
    }
    $tabs.on('click', function () {
        if ($(this).hasClass('active')) {
            return;
        }
        $tabs.removeClass('active').find('li').removeClass('active');
        $(this).addClass('active').find('li').addClass('active');
        moveActiveBg();
    });    
    moveActiveBg();
    $(window).on('load', moveActiveBg);
    var resizeTimer;
    $(window).on('resize', function () {
        clearTimeout(resizeTimer);
        resizeTimer = setTimeout(moveActiveBg, 100);
    });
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