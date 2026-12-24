
document.addEventListener('DOMContentLoaded', function () {

    const section = document.querySelector('.testimonial-section');
    if (!section || typeof Splide === 'undefined') return;

    const sliderElement = section.querySelector('.testimonial-splide');
    const logoNav = section.querySelector('.testimonial-user-img-nav');

    if (!sliderElement || !logoNav) return;

    // Get original logo buttons
    const originalLogos = Array.from(
        logoNav.querySelectorAll('.testimonial-user-img')
    );

    if (!originalLogos.length) return;

    const totalSlides = originalLogos.length;
    const visibleCount = 7;
    const middleIndex = Math.floor(visibleCount / 2);

    // Create logo navigation track
    const logoTrack = document.createElement('div');
    logoTrack.className = 'testimonial-logo-track';

    logoNav.innerHTML = '';
    logoNav.appendChild(logoTrack);

    // Create 7 logo items
    const logoItems = [];

    for (let i = 0; i < visibleCount; i++) {

        const button = document.createElement('button');
        button.type = 'button';
        button.className = 'testimonial-user-img';

        const img = document.createElement('img');
        button.appendChild(img);

        logoTrack.appendChild(button);

        logoItems.push({
            button: button,
            img: img
        });
    }

    // Update logo navigation
    function updateLogoNav(activeIndex) {

        logoItems.forEach(function (item, position) {

            const offset = position - middleIndex;

            // Repeat logos when less than 7 slides
            const logoIndex =
                (activeIndex + offset + totalSlides) % totalSlides;

            const originalImg = originalLogos[logoIndex].querySelector('img');

            if (originalImg) {
                item.img.src = originalImg.src;
                item.img.alt = originalImg.alt;
            }

            item.button.classList.toggle(
                'is-active',
                offset === 0
            );

            item.button.classList.toggle(
                'is-prev',
                offset === -1
            );

            item.button.classList.toggle(
                'is-next',
                offset === 1
            );

            item.button.setAttribute(
                'aria-label',
                'Go to testimonial ' + (logoIndex + 1)
            );

            item.button.setAttribute(
                'aria-current',
                offset === 0 ? 'true' : 'false'
            );

            // Click navigation
            item.button.onclick = function () {
                testimonialSplide.go(logoIndex);
            };

        });
    }

    // Initialize testimonial slider
    const testimonialSplide = new Splide(sliderElement, {
        type: 'fade',
        rewind: true,
        perPage: 1,
        perMove: 1,
        arrows: false,
        pagination: false,
        drag: true,
        interval: 3000,
        speed: 1000,
        autoplay: true,
        pauseOnHover: true,
        pauseOnFocus: true
    });

    // Update logos when slide changes
    testimonialSplide.on('mounted moved', function () {
        updateLogoNav(testimonialSplide.index);
    });

    testimonialSplide.mount();

});
