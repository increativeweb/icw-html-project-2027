
document.addEventListener("DOMContentLoaded", function () {

    const section = document.querySelector(".flow-slider-section");
    const sticky = section?.querySelector(".flow-slider-sticky");
    const track = section?.querySelector(".flow-slider-track");
    const viewport = section?.querySelector(".flow-slider-viewport");

    if (!section || !sticky || !track || !viewport) return;

    const stickyTop = 150;
    const extraOffset = 300;

    let horizontalDistance = 0;

    function updateSlider() {

        // Exact distance required to show the complete last card
        horizontalDistance = Math.max(
            0,
            track.scrollWidth - viewport.clientWidth
        );
        console.log(sticky.offsetHeight + 200);
        
        // Total vertical scroll distance
        section.style.height =
            ((sticky.offsetHeight + 200) + horizontalDistance) + "px";

        animate();
    }

    function animate() {

        const sectionTop =
            section.getBoundingClientRect().top + extraOffset;

        // Start horizontal movement after sticky position
        const scrollProgress = Math.max(
            0,
            stickyTop - sectionTop
        );

        // Stop exactly when the last card is fully visible
        const translateX = Math.min(
            scrollProgress,
            horizontalDistance
        );

        track.style.transform =
            `translate3d(-${translateX}px, 0, 0)`;
    }

    window.addEventListener("scroll", animate, {
        passive: true
    });

    window.addEventListener("resize", updateSlider);

    updateSlider();

});
