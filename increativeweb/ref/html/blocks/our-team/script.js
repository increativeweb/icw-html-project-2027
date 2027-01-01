$(function () {
    var $section = $('.our-team');
    var $title = $section.find('.section-title');
    var $pinned = $section.find('nav, .section-title');
    var $gallery = $section.find('.team-gallery');
    var $bottomImgs = $section.find('.team-col-center').children().slice(1);
    if (!$gallery.length) return;

    var SPEED = 1.6; 
    var HOLD = 350; 
    var smooth = 0;
    var exit = 0;
    var shift = 0;

    var $action = $title.find('.action');
    var titleHeight = $title.outerHeight();

    $(window).on('load resize', function () {
        titleHeight = $title.outerHeight();
    });

    function move($el, y) {
        $el.css('transform', y ? 'translate3d(0, ' + y + 'px, 0)' : '');
    }

    function animate() {
        var isDesktop = window.matchMedia('(min-width: 768px) and (prefers-reduced-motion: no-preference)').matches;
        var scroll = isDesktop ? $(window).scrollTop() : 0;
        smooth += (scroll - smooth) * 0.15;

        var height = $gallery.outerHeight();
        var space = isDesktop ? titleHeight + 60 : 0;
        var open = Math.min(smooth / 200, 1) * space;

        var galleryTop = $gallery.offset().top + exit;
        var titleTop = $title.offset().top - shift;
        var titleBottom = titleTop + titleHeight;

        var release = (galleryTop + height + space - titleTop) / (1 + SPEED) + HOLD;

        exit = Math.min(smooth * SPEED, galleryTop + height + space);
        move($gallery, -exit);
        move($bottomImgs, open);

        var ready = !isDesktop || exit < 2;
        $action.css('pointer-events', ready ? '' : 'none');

        var padBottom = parseFloat($section.css('padding-bottom'));
        var margin = Math.round(release + titleBottom + 40 - (galleryTop + height + padBottom));
        $gallery.css('margin-bottom', isDesktop ? margin : '');

        shift = Math.min(scroll, release);
        move($pinned, shift);

        requestAnimationFrame(animate);
    }

    animate();
});