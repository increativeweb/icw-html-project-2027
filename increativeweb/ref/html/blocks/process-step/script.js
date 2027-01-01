
(function ($) {
    'use strict';
    $('.process-step-block').each(function () {
        const section = $(this);
        const cards = section.find('.step-card');
        const images = section.find('.step-image-block .step-img[data-step-img]');
        const content = section.find('.process-step-content');
        if (!cards.length || !content.length) return;
        const container = content[0];
        const delay = 3000;
        let activeIndex = Math.max(0, cards.index(cards.filter('.is-active').first()));
        let autoplayTimer;
        let scrollTimer;
        let isProgrammaticScroll = false;
        let lastManualIndex = 0;
        function updateActive(index) {
            if (index < 0 || index >= cards.length) return;
            activeIndex = index;
            const step = cards[index].dataset.step;
            cards.removeClass('is-active');
            images.removeClass('is-active');
            $(cards[index]).addClass('is-active');
            images.filter('[data-step-img="' + step + '"]').addClass('is-active');
        }
        function moveCard(index) {
            if (window.innerWidth >= 767) return;
            const card = cards[index];
            const left = card.getBoundingClientRect().left - container.getBoundingClientRect().left + container.scrollLeft;
            isProgrammaticScroll = true;
            container.scrollTo({
                left: left,
                behavior: 'smooth'
            });
            setTimeout(function () {
                isProgrammaticScroll = false;
            }, 600);
        }
        function goToStep(index) {
            updateActive(index);
            moveCard(index);
        }
        function nextStep() {
            const nextIndex = (activeIndex + 1) % cards.length;
            lastManualIndex = nextIndex;
            goToStep(nextIndex);
        }
        function startAutoplay() {
            clearInterval(autoplayTimer);
            autoplayTimer = setInterval(nextStep, delay);
        }
        section.on('click', '.step-card', function () {
            const index = cards.index(this);
            goToStep(index);
            startAutoplay();
        });
        section.on('mouseenter', '.step-card', function () {
            goToStep(cards.index(this));
            startAutoplay();
        });
        section.on('focusin', '.step-card', function () {
            goToStep(cards.index(this));
            startAutoplay();
        });
        function detectActiveCard() {
            const containerRect = container.getBoundingClientRect();
            let closestIndex = 0;
            let minDistance = Infinity;
            cards.each(function (index) {
                const rect = this.getBoundingClientRect();
                if (rect.right <= containerRect.left ||
                    rect.left >= containerRect.right) return;
                const distance = Math.abs(rect.left - containerRect.left);
                if (distance < minDistance) {
                    minDistance = distance;
                    closestIndex = index;                  
                }
            });
            return closestIndex;
        }
        content.on('scroll', function () {
            if (window.innerWidth >= 767) return;
            if (isProgrammaticScroll) {
                isProgrammaticScroll = false;
            }
            clearTimeout(scrollTimer);
            scrollTimer = setTimeout(function () {
                const index = detectActiveCard();
                updateActive(index);
                startAutoplay();
            }, 100);
        });
        updateActive(activeIndex);
        startAutoplay();
    });
})(jQuery);