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
            let isHidden = false;
            function headerNoteScroll() {
                const shouldHide = $(window).scrollTop() > 100;
                if (shouldHide === isHidden) return;
                isHidden = shouldHide;
                if (shouldHide) {
                    $headerNote.stop(true, true).slideUp(300);                
                } else {
                    $headerNote.stop(true, true).slideDown(300);
                }
            }
            $(window).on('scroll', headerNoteScroll);
            headerNoteScroll();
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