/*-----------------------------------------------------------------------------------*/
/* MAIN
/*-----------------------------------------------------------------------------------*/
var $ = jQuery.noConflict();

jQuery(document).ready(function ($) {
    const $header = $('.main-header');
    if (!$header.length) return;

    // 1. Mobile submenu arrow
    $('li.menu-item-has-children > a, li.menu-item-has-children > button').after('<i class="arrow"></i>');

    $('.menu-item-has-children .arrow').on('click', function (e) {
        e.preventDefault();
        e.stopPropagation();
        $(this).toggleClass('is-active')
            .closest('.menu-item-has-children')
            .children('.sub-menu').stop(true, true).slideToggle(300);
    });

    // 2. Logo: har letter ka delay
    $header.find('.logo-text path').each(function () {
        const p = Math.min(Math.max((this.getBBox().x - 47) / 150, 0), 1);
        this.style.setProperty('--in', (p * 0.35).toFixed(2) + 's');
        this.style.setProperty('--out', ((1 - p) * 0.25).toFixed(2) + 's');
    });

    // 3. Sticky header
    const $headerNote = $header.find('.header-note');
    const collapseAt = ($headerNote.outerHeight() || 0) + 40;
    const expandAt = 5;
    let isScrolled = false;

    function onScroll() {
        const y = $(window).scrollTop();
        const next = isScrolled ? y > expandAt : y > collapseAt;
        if (next === isScrolled) return;

        isScrolled = next;
        $header.toggleClass('is-scrolled', next);
        $headerNote.stop(true, true)[next ? 'slideUp' : 'slideDown'](300);
    }

    $(window).on('scroll', onScroll);
    onScroll();
});// icw-anim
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

// Blog Detail Table of Contents (TOC) Scrollspy & Indicator
document.addEventListener('DOMContentLoaded', function () {
    const nav = document.querySelector('#single-nav-post');
    if (!nav) return;

    const links = [...nav.querySelectorAll('.nav-link')];
    const indicator = nav.querySelector('.toc-indicator');
    const sections = links.map(link =>
        document.querySelector(link.getAttribute('href'))
    ).filter(Boolean);

    if (!links.length || !sections.length) return;

    function setActive(link) {
        links.forEach(item => item.classList.remove('active'));
        link.classList.add('active');

        if (indicator) {
            indicator.style.top = link.offsetTop + 'px';
            indicator.style.height = link.offsetHeight + 'px';
        }
    }

    function updateActive() {
        const atBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2;
        const section = atBottom
            ? sections[sections.length - 1]
            : (sections.filter(
                item => item.getBoundingClientRect().top <= window.innerHeight * 0.2
            ).pop() || sections[0]);

        const link = links.find(item => item.getAttribute('href') === '#' + section.id);
        if (link) setActive(link);
    }

    links.forEach(link => {
        link.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (!target) return;

            window.scrollTo({
                top: target.getBoundingClientRect().top + window.scrollY - 120,
                behavior: 'smooth'
            });

            setActive(this);
        });
    });

    window.addEventListener('scroll', updateActive, { passive: true });
    window.addEventListener('resize', updateActive);

    updateActive();
});
// search bar
document.querySelectorAll('.ajax-post-search').forEach(search => {
    const input = search.querySelector('input');
    const button = search.querySelector('.q-search-btn');
    if (!input || !button) return;

    search.querySelector('form')?.addEventListener('submit', e => e.preventDefault());

    button.addEventListener('click', () => {
        if (search.classList.toggle('open')) return input.focus();
        input.value = '';
        input.dispatchEvent(new Event('input', { bubbles: true }));
    });
});
// glightbox
document.addEventListener("DOMContentLoaded", function () {
    GLightbox({
        selector: ".glightbox",
        touchNavigation: true,
        loop: true,
        zoomable: true
    });
});

// blog-fliter
document.addEventListener('DOMContentLoaded', () => {
    const ul = document.querySelector('.posts-archive-categories .nav-filter');
    if (!ul) return;

    const pill = document.createElement('li');
    pill.className = 'pill';
    pill.setAttribute('aria-hidden', 'true');
    ul.appendChild(pill);
    ul.classList.add('has-pill');

    function movePill() {
        const link = ul.querySelector('.active a');
        if (!link) return;
        pill.style.left = link.offsetLeft + 'px';
        pill.style.top = link.offsetTop + 'px';
        pill.style.width = link.offsetWidth + 'px';
        pill.style.height = link.offsetHeight + 'px';
    }

    ul.addEventListener('click', e => {
        const link = e.target.closest('a');
        if (!link) return;
        e.preventDefault();
        const href = link.getAttribute('href');
        if (href.startsWith('#')) history.replaceState(null, '', href);
        ul.querySelectorAll('li').forEach(li => li.classList.remove('active'));
        link.parentElement.classList.add('active');
        movePill();
    });

    window.addEventListener('load', movePill);
    window.addEventListener('resize', movePill);
    movePill();
});

// arrow cursor
const cursor = document.getElementById('cursor');

if (cursor && matchMedia('(hover: hover) and (pointer: fine)').matches) {
  document.querySelectorAll('[data-cursor]').forEach((item) => {
    item.classList.add('has-image-cursor');

    item.addEventListener('mouseenter', () => {
      cursor.textContent = item.dataset.cursor || 'View';
      cursor.classList.toggle('is-light', !!item.closest('.dark-section'));
      cursor.classList.add('is-visible');
    });
    item.addEventListener('mouseleave', () => cursor.classList.remove('is-visible'));
  });

  document.addEventListener('mousemove', (e) => {
    cursor.style.translate = `${e.clientX}px ${e.clientY}px`;
  });
}