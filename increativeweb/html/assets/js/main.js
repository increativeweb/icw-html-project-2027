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
                const shouldHide = $(window).scrollTop() > 10;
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
