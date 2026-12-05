$(function () {
    const $header = $("#topNav");

    if ($header.hasClass("headerMain")) {
        $header.animate({ width: "100%" }, 2000, "swing", function () {
            $header.find(".row-container").animate({ opacity: 1 }, 1000);
        });
    } else {
        $header.fadeIn();
    }

    const $info = $("#info");
    if ($info.length) {
        $info.animate({ opacity: 1 }, 2000, "swing", function () {
            $info.find(".box-right").animate({ opacity: 1 }, 1000);
        });
    }
});
