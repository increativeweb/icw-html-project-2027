(function () {
    function initPartsSection() {
        const section = document.querySelector(".sticky-scroll-section");
        if (!section) return;
        const list = section.querySelector(".services-list-block");
        const rows = Array.from(section.querySelectorAll(".service-card"));
        const progress = section.querySelector(".progress-fill");
        if (!list || !rows.length || !progress) return;
        let ticking = false;
        function updateParts() {
            const listRect = list.getBoundingClientRect();
            const listTop = window.scrollY + listRect.top;
            // Get first and last card positions
            const firstRect = rows[0].getBoundingClientRect();
            const lastRect = rows[rows.length - 1].getBoundingClientRect();

            const firstCenter = window.scrollY + firstRect.top;

            const lastCenter = window.scrollY + lastRect.bottom;

            // Calculate timeline progress
            const viewportCenter =
                window.scrollY + window.innerHeight * 0.5;

            const progressDistance = Math.max(1, lastCenter - firstCenter);

            const progressValue = Math.min(
                1,
                Math.max(0, (viewportCenter - firstCenter) / progressDistance)
            );

            const fillHeight = Math.max(
                0,
                Math.min(
                    list.offsetHeight,
                    (firstCenter - listTop) +
                    progressDistance * progressValue
                )
            );

            progress.style.height = fillHeight + "px";

            // Active card detection
            let activeIndex = 0;
            let minDistance = Infinity;

            rows.forEach(function (row, index) {
                const rect = row.getBoundingClientRect();
                const rowCenter = rect.top + rect.height / 2;

                const distance = Math.abs(
                    rowCenter - window.innerHeight * 0.5
                );

                if (distance < minDistance) {
                    minDistance = distance;
                    activeIndex = index;
                }
            });

            rows.forEach(function (row, index) {
                row.classList.toggle("is-active", index === activeIndex);
            });

            ticking = false;
        }

        function requestUpdate() {
            if (!ticking) {
                requestAnimationFrame(updateParts);
                ticking = true;
            }
        }

        window.addEventListener("scroll", requestUpdate, {
            passive: true
        });

        window.addEventListener("resize", requestUpdate);

        section.querySelectorAll("img").forEach(function (img) {
            if (!img.complete) {
                img.addEventListener("load", requestUpdate, {
                    once: true
                });
            }
        });

        updateParts();
    }

    if (document.readyState === "loading") {
        document.addEventListener("DOMContentLoaded", initPartsSection);
    } else {
        initPartsSection();
    }
})();