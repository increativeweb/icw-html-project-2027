document.addEventListener("DOMContentLoaded", function () {
    const cards = document.querySelectorAll(".info-list-card");
    const toggleLink = document.querySelector(".show-more");
    const defaultCount = 7;

    if (!toggleLink || cards.length <= defaultCount) return;

    function updateCards(showAll) {
        cards.forEach((card, index) => {
            card.style.display = showAll || index < defaultCount ? "" : "none";
        });

        if (showAll) {
            toggleLink.classList.remove("show-more");
            toggleLink.classList.add("show-less");
            toggleLink.textContent = "Show Less";
        } else {
            toggleLink.classList.remove("show-less");
            toggleLink.classList.add("show-more");
            toggleLink.textContent = "Show More";
        }
    }

    updateCards(false);

    toggleLink.addEventListener("click", function (e) {
        e.preventDefault();

        const isExpanded = toggleLink.classList.contains("show-less");
        updateCards(!isExpanded);
    });
});