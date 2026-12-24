(function () {
    'use strict';

    const section = document.querySelector('.process-step-block');

    if (!section || typeof Splide === 'undefined') return;

    const sliderElement = section.querySelector('.process-step-splide');
    const imageItems = section.querySelectorAll('.step-image-block .step-img');

    if (!sliderElement || !imageItems.length) return;

    const slides = Array.from(
        sliderElement.querySelectorAll('.splide__slide')
    );

    if (!slides.length) return;

    const AUTOPLAY_DELAY = 3000;
    const MOBILE_WIDTH = 767;

    let isInView = false;
    let animationFrame = null;
    let startTime = 0;
    let elapsed = 0;
    let currentIndex = 0;

    // Progress bars
    slides.forEach(function (slide) {
        const card = slide.querySelector('.step-card');

        if (!card || card.querySelector('.step-progress')) return;

        const progress = document.createElement('div');
        progress.className = 'step-progress';
        progress.innerHTML = '<span class="step-progress-fill"></span>';

        card.appendChild(progress);
    });

    // Splide initialization
    const processStepSplide = new Splide(sliderElement, {
        type: window.innerWidth < MOBILE_WIDTH ? 'loop' :'slide',
        direction: window.innerWidth < MOBILE_WIDTH ? 'ltr' : 'ttb',
        height: window.innerWidth < MOBILE_WIDTH ? undefined : '520px',
        perPage: 1,
        perMove: 1,
        arrows: false,
        pagination: false,
        drag: false,
        keyboard: false,
        wheel: false,
        autoplay: false,
        rewind: true,
        speed: 700,
        waitForTransition: true,
        gap: window.innerWidth < MOBILE_WIDTH ? '20px' : 0,
        autoWidth: window.innerWidth < MOBILE_WIDTH ? true : false
        
    });

    function updateActiveStep(index) {
        currentIndex = index;

        slides.forEach(function (slide, i) {
            slide.classList.toggle('is-active-step', i === index);
        });

        imageItems.forEach(function (item, i) {
            item.classList.toggle('is-active', i === index);
        });
    }

    function bindSlideClick() {
        slides.forEach(function (slide, index) {
            slide.removeEventListener('click', slideClickHandler);
        });

        if (window.innerWidth > MOBILE_WIDTH) {
            slides.forEach(function (slide) {
                slide.addEventListener('click', slideClickHandler);
            });
        }
    }

    function slideClickHandler(event) {
        const slide = event.currentTarget;
        const index = slides.indexOf(slide);

        if (index === -1 || index === currentIndex) return;

        processStepSplide.go(index);
    }

// Initial binding
bindSlideClick();

    function resetProgress() {
        slides.forEach(function (slide) {
            const fill = slide.querySelector('.step-progress-fill');

            if (fill) fill.style.width = '0%';
        });

        elapsed = 0;
        startTime = performance.now();
    }

    function updateProgress(value) {
        const activeSlide = slides[currentIndex];

        if (!activeSlide) return;

        const fill = activeSlide.querySelector('.step-progress-fill');

        if (fill) {
            fill.style.width = value + '%';
        }
    }

    function stopAutoplay() {
        if (animationFrame !== null) {
            cancelAnimationFrame(animationFrame);
            animationFrame = null;
        }
    }

    function animateProgress(now) {
        animationFrame = null;

        if (!isInView) return;

        const progress = Math.min(
            ((now - startTime + elapsed) / AUTOPLAY_DELAY) * 100,
            100
        );

        updateProgress(progress);

        if (progress >= 100) {
            processStepSplide.go('>');
            return;
        }

        animationFrame = requestAnimationFrame(animateProgress);
    }

    function startAutoplay() {
        if (!isInView || animationFrame !== null) return;

        startTime = performance.now();

        animationFrame = requestAnimationFrame(animateProgress);
    }

    function pauseAutoplay() {
        if (animationFrame !== null) {
            elapsed += performance.now() - startTime;
            stopAutoplay();
        }
    }

    // Splide events
    processStepSplide.on('mounted', function () {
        updateActiveStep(processStepSplide.index);
        resetProgress();
    });

    processStepSplide.on('move', function (newIndex) {
        stopAutoplay();
        updateActiveStep(newIndex);
        resetProgress();
    });

    processStepSplide.on('moved', function () {
        startAutoplay();
    });

    processStepSplide.mount();

    // Viewport observer
    const observer = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
            if (entry.isIntersecting) {
                isInView = true;
                startAutoplay();
            } else {
                pauseAutoplay();
                isInView = false;
            }
        });
    }, {
        root: null,
        rootMargin: '-20% 0px -20% 0px',
        threshold: 0
    });

    observer.observe(section);

    // Responsive direction
    let resizeTimer;

    window.addEventListener('resize', function () {
        clearTimeout(resizeTimer);

        resizeTimer = setTimeout(function () {
            const direction = window.innerWidth < MOBILE_WIDTH ? 'ltr' : 'ttb';

            if (processStepSplide.options.direction !== direction) {
                pauseAutoplay();

                processStepSplide.options = {
                    direction: direction,
                    height: direction === 'ltr' ? null : '520px'
                };

                processStepSplide.refresh();

                bindSlideClick();

                resetProgress();
                startAutoplay();
            }
        }, 200);
    });

})();