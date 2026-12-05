$(function () {
    const $slides = $(".gallerySlides");
    const $thumbnails = $(".galleryThumbnail");
    const $caption = $("#caption");
    let activeIndex = 0;

    if (!$slides.length || $slides.length !== $thumbnails.length) {
        return;
    }

    function showSlide(index) {
        activeIndex = (index + $slides.length) % $slides.length;

        $slides.stop(true, true).hide().eq(activeIndex).fadeIn(200);
        $slides.attr("aria-hidden", "true").eq(activeIndex).attr("aria-hidden", "false");

        $thumbnails
            .removeClass("active")
            .attr("aria-pressed", "false")
            .eq(activeIndex)
            .addClass("active")
            .attr("aria-pressed", "true");

        const $slide = $slides.eq(activeIndex);
        $slide.find(".galleryNumberText").text(`${activeIndex + 1} / ${$slides.length}`);
        $caption.text($slide.find("img").attr("alt"));
    }

    $(".galleryPrev").on("click", function () {
        showSlide(activeIndex - 1);
    });

    $(".galleryNext").on("click", function () {
        showSlide(activeIndex + 1);
    });

    $thumbnails.on("click", function () {
        showSlide($thumbnails.index(this));
    });

    showSlide(activeIndex);
});
