// Hero Splide Slider
const heroSlider = document.querySelector('.hero-splide');
const heroImages = document.querySelectorAll('.slide-img');
if('.hero-section.with-bg') {
    const slides = heroSlider.querySelectorAll('.splide__slide');
    const slideLength = slides.length;
    var heroSplide = new Splide( '.hero-splide', {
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
    var heroSplideImg = new Splide( '.hero-splide-img', {
        type: 'fade',
        rewind: true,
        pagination: false,
        arrows: false,
    });
    heroSplide.sync( heroSplideImg );
    heroSplide.mount();
    heroSplideImg.mount();
}