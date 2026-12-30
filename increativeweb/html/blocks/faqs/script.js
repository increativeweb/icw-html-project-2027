if ($('.faq-item').length) {
    $(document).on("click", ".faq-item .faq-title", function () {
        var $this = $(this).closest(".faq-item");        
        if ($this.hasClass("is-open")) {
            $this.removeClass("is-open");
            $this.find(".faq-body").stop(true, true).slideUp(300);
        } else {
            $(".faq-item").removeClass("is-open");
            $(".faq-item").find(".faq-body").stop(true, true).slideUp(300);
            $this.addClass("is-open");
            $this.find(".faq-body").stop(true, true).slideDown(300); 
        }
        return false;
    });
}