(function () {
    function initJobApplication() {
        const section = document.querySelector(".job-application-section");
        if (!section) return;

        const list = section.querySelector(".list-block");
        const cards = Array.from(section.querySelectorAll(".job-card"));
        const progress = section.querySelector(".progress-fill");
        if (!list || !cards.length || !progress) return;

        let ticking = false;

        function update() {
            // Screen centre, measured from the top of the list
            const point = window.innerHeight * 0.5 - list.getBoundingClientRect().top;

            // The last card that starts above that point is the active one
            let activeIndex = 0;
            cards.forEach(function (card, index) {
                if (card.offsetTop <= point) activeIndex = index;
            });

            cards.forEach(function (card, index) {
                card.classList.toggle("is-active", index === activeIndex);
            });

            // Move the purple indicator onto the active card
            progress.style.top = cards[activeIndex].offsetTop + "px";
            progress.style.height = cards[activeIndex].offsetHeight + "px";

            ticking = false;
        }

        function requestUpdate() {
            if (!ticking) {
                ticking = true;
                requestAnimationFrame(update);
            }
        }

        window.addEventListener("scroll", requestUpdate, { passive: true });
        window.addEventListener("resize", requestUpdate);
        window.addEventListener("load", requestUpdate);
        update();
    }

    if (document.readyState === "loading") {
        document.addEventListener("DOMContentLoaded", initJobApplication);
    } else {
        initJobApplication();
    }
})();