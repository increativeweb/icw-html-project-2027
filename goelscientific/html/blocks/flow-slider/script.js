
(function () {

    function setupFlow(section) {

        const block = section.querySelector('.flow-slider-block');
        const viewport = section.querySelector('.flow-slider-viewport');
        const track = section.querySelector('.flow-slider-track');

        if (!block || !viewport || !track) return;

        const stickyTop = 80;
        const mobile = window.matchMedia('(max-width: 767px)');

        let scrollDistance = 0;
        let ticking = false;

        function resetSlider() {
            track.style.transform = 'translate3d(0,0,0)';
            section.style.paddingBottom = '0px';
        }

        function calculateSlider() {

            if (mobile.matches) {
                resetSlider();
                return;
            }

            // Total horizontal movement
            scrollDistance = Math.max(
                0,
                track.scrollWidth - viewport.clientWidth
            );

            // Add vertical scroll runway equal to horizontal distance
            section.style.paddingBottom = scrollDistance + 'px';

            updateSlider();
        }

        function updateSlider() {

            if (mobile.matches || scrollDistance <= 0) {
                resetSlider();
                return;
            }

            const rect = block.getBoundingClientRect();

            // Start when sticky block reaches 80px
            const scrolled = stickyTop - rect.top;

            // Calculate scroll progress
            const progress = Math.max(
                0,
                Math.min(1, scrolled / scrollDistance)
            );

            // Move only the horizontal track
            const translateX = scrollDistance * progress;

            track.style.transform =
                `translate3d(-${translateX}px, 0, 0)`;
        }

        function onScroll() {

            if (!ticking) {
                requestAnimationFrame(function () {
                    updateSlider();
                    ticking = false;
                });

                ticking = true;
            }
        }

        // Desktop vertical scroll
        window.addEventListener('scroll', onScroll, {
            passive: true
        });

        // Recalculate on resize
        window.addEventListener('resize', calculateSlider);

        // Recalculate when images finish loading
        const images = track.querySelectorAll('img');

        images.forEach(function (img) {

            if (!img.complete) {
                img.addEventListener('load', calculateSlider);
                img.addEventListener('error', calculateSlider);
            }

        });

        // Initial setup
        calculateSlider();

    }

    // Initialize all flow slider sections
    document.querySelectorAll('.flow-slider-section').forEach(function (section) {
        setupFlow(section);
    });

})();
