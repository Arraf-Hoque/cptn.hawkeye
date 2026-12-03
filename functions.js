function sayHello() {
    alert("Hello, welcome to our drink menu!");
}
function logMessage() {
    console.log("This is a log message.");
}

function validateForm() {
    const form = document.forms["contactForm"];
    const name = form["name"].value.trim();
    const email = form["email"].value.trim();
    const message = form["message"].value.trim();

    if (name === "") { // check if name is empty
        alert("Name must be filled out");
        return false; // if so create pop up and fail send proc
    }
    if (email === "") {
        alert("Email must be filled out");
        return false;
    }
    if (message === "") {
        alert("Message must be filled out");
        return false;
    }

    alert("Form submitted successfully!");
    return true;
}

// photo Gallery FUnctions\

let slideIndex = 1;
showSlides(slideIndex);

function plusSlides(n){
    showSlides(slideIndex += n);
}

function currentSlide(n){
    showSlides(slideIndex = n);
}

function showSlides(n){
    let i;
    let slides = document.getElementsByClassName("gallerySlides");
    let dots = document.getElementsByClassName("demo");
    let captionText = document.getElementById("caption");
    if (n > slides.length) {slideIndex = 1};
    if (n < 1) {slideIndex = slides.length};
    for (i=0; i < slides.length; i++){
        slides[i].style.display = "none";
    }
    for (i= 0; i < dots.length; i++){
        dots[i].className = dots[i].className.replace("active","");
    }
    slides[slideIndex-1].style.display = "block";
    dots[slideIndex-1].className += "active";
    captionText.innerHTML = dots[slideIndex-1].alt;
}