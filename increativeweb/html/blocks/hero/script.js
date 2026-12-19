// Hero Splide Slider
const heroSlider = document.querySelector('.hero-splide');
const heroImages = document.querySelectorAll('.splide-hero-img .slide-img');
if (heroSlider) {
    const slides = heroSlider.querySelectorAll('.splide__slide');
    const slideLength = slides.length;
    const heroSplide = new Splide(heroSlider, {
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
    // Change hero image according to active slide
    function updateHeroImage(index) {
        heroImages.forEach((img, i) => {
            img.classList.toggle('is-active', i === index);
        });
    }
    heroSplide.on('mounted', function () {
        updateHeroImage(heroSplide.index);
    });
    heroSplide.on('move', function (newIndex) {
        updateHeroImage(newIndex);
    });
    heroSplide.mount();
    heroSlider.classList.toggle('slider-disabled', slideLength <= 1);
}