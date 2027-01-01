document.addEventListener('DOMContentLoaded', function () {
    const section = document.querySelector('.testimonial-section');
    if (!section || typeof Splide === 'undefined') return;
    const slider = section.querySelector('.testimonial-splide');
    const logos = section.querySelectorAll('.testimonial-user-img');
    if (!slider || !logos.length) return;
    const testimonialSplide = new Splide(slider, {
        type: 'loop',
        perPage: 1,
        perMove: 1,
        arrows: false,
        pagination: false,
        speed: 1000,
        autoplay: true,
        interval: 3000,
        pauseOnHover: true,
        pauseOnFocus: true
    });
    function updateActiveLogo(index) {
        logos.forEach(function (logo, i) {
            logo.classList.toggle('is-active', i === index);
        });
    }
    testimonialSplide.on('mounted', function () {
        updateActiveLogo(testimonialSplide.index);
    });
    testimonialSplide.on('move', function (newIndex) {
        updateActiveLogo(newIndex);
    });
    logos.forEach(function (logo, index) {
        logo.addEventListener('click', function () {
            testimonialSplide.go(index);
        });
    });
    testimonialSplide.mount();
});