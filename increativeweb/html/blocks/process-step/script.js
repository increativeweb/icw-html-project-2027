
(function () {
    'use strict';
    const section = document.querySelector('.process-step-block');
    if (!section || typeof Splide === 'undefined') return;
    const sliderElement = section.querySelector('.process-step-splide');
    const imageItems = section.querySelectorAll('.step-image-block .step-img');
    if (!sliderElement || !imageItems.length) return;
    const slides = Array.from(sliderElement.querySelectorAll('.splide__slide'));
    if (!slides.length) return;
    const AUTOPLAY_DELAY = 3000;
    let isInView = false;
    let animationFrame = null;
    let startTime = 0;
    let elapsed = 0;
    let currentIndex = 0;
    slides.forEach(function (slide) {
        const card = slide.querySelector('.step-card');
        if (!card) return;
        if (card.querySelector('.step-progress')) return;
        const progress = document.createElement('div');
        progress.className = 'step-progress';
        progress.innerHTML = '<span class="step-progress-fill"></span>';
        card.appendChild(progress);
    });
    const processStepSplide = new Splide(sliderElement, {
        type: 'slide',
        direction: 'ttb',
        height: '520px',
        perPage: slides.length,
        perMove: 1,
        gap: 0,
        arrows: false,
        pagination: false,
        drag: false,
        keyboard: false,
        wheel: false,
        autoplay: false,
        rewind: false,
        speed: 0,
        waitForTransition: false,
        trimSpace: false
    });
    function updateActiveStep(index) {
        slides.forEach(function (slide, i) {
            slide.classList.toggle('is-active-step', i === index);
        });
        imageItems.forEach(function (item, i) {
            item.classList.toggle('is-active', i === index);
        });
    }
    function resetProgress() {
        slides.forEach(function (slide) {
            const fill = slide.querySelector('.step-progress-fill');
            if (fill) { fill.style.width = '0%'; }
        });
        elapsed = 0;
        startTime = performance.now();
    }
    function updateProgress(value) {
        const activeSlide = slides[currentIndex];
        if (!activeSlide) return;
        const fill = activeSlide.querySelector('.step-progress-fill');
        if (fill) { fill.style.width = value + '%'; }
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
        const progress = Math.min(((now - startTime + elapsed) / AUTOPLAY_DELAY) * 100,100);
        updateProgress(progress);
        if (progress >= 100) {
            currentIndex = (currentIndex + 1) % slides.length;
            updateActiveStep(currentIndex);
            resetProgress();
            animationFrame = requestAnimationFrame(animateProgress);
            return;
        }
        animationFrame = requestAnimationFrame(animateProgress);
    }
    function startFromFirstSlide() {
        stopAutoplay();
        currentIndex = 0;
        elapsed = 0;
        updateActiveStep(0);
        resetProgress();
        isInView = true;
        startAutoplay();
    }
    function startAutoplay() {
        if (!isInView || animationFrame !== null) return;
        startTime = performance.now();
        animationFrame = requestAnimationFrame(animateProgress);
    }
    function pauseAutoplay() {
        isInView = false;
        stopAutoplay();
        elapsed = 0;
    }
    processStepSplide.mount();
    updateActiveStep(0);
    resetProgress();
    const observer = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
            if (entry.isIntersecting) {startFromFirstSlide();} 
            else {pauseAutoplay();}
        });
    }, {
        root: null,
        rootMargin: '-20% 0px -20% 0px',
        threshold: 0
    });
    observer.observe(section);
    imageItems.forEach(function (img) {
        if (!img.complete) {
            img.addEventListener('load', function () {
                processStepSplide.refresh();
            }, { once: true });
        }
    });
})();
