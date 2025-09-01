
document.addEventListener("DOMContentLoaded", function () {
    var hash = window.location.hash;
    var element = document.querySelector(hash);
    if (element) {
        element.style.backgroundColor = "yellow";
    }
});
