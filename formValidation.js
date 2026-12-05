$(function () {
    const $form = $("#contactForm");

    if (!$form.length) {
        return;
    }

    const $requiredFields = $form.find("[required]");

    $requiredFields.on("input", function () {
        this.setCustomValidity("");
    });

    $form.on("submit", function (event) {
        $requiredFields.each(function () {
            const value = $(this).val().trim();
            this.value = value;
            this.setCustomValidity(value ? "" : "Please fill out this field.");
        });

        if (!this.checkValidity()) {
            event.preventDefault();
            this.reportValidity();
        }
    });
});
