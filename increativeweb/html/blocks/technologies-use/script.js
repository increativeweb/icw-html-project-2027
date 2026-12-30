(function ($) {
    'use strict';

    function initRandomLogoFlip() {

        $('.logo-list').each(function () {

            const $list = $(this);
            const $items = $list.find('.logo-item');

            if ($items.length < 2) return;

            let isAnimating = false;

            function randomFlip() {

                if (isAnimating) return;

                const total = $items.length;

                // Randomly select two different logo items
                const firstIndex = Math.floor(Math.random() * total);

                let secondIndex = Math.floor(Math.random() * total);

                while (secondIndex === firstIndex) {
                    secondIndex = Math.floor(Math.random() * total);
                }

                const $first = $items.eq(firstIndex);
                const $second = $items.eq(secondIndex);

                isAnimating = true;

                // Flip both logos
                $first.add($second).addClass('is-flipping');

                setTimeout(function () {

                    // Store original HTML
                    const firstHTML = $first.html();
                    const secondHTML = $second.html();

                    // Exchange logos
                    $first.html(secondHTML);
                    $second.html(firstHTML);

                    // Flip back
                    $first.add($second).removeClass('is-flipping');

                    isAnimating = false;

                }, 350);
            }

            // Random flip every 3 seconds
            setInterval(randomFlip, 3000);

        });
    }

    $(document).ready(function () {
        initRandomLogoFlip();
    });

})(jQuery);