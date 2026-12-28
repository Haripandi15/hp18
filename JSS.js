
const surpriseBtn = document.getElementById("surpriseBtn");

const welcomePage = document.getElementById("welcome");

const messagePage = document.getElementById("message");

surpriseBtn.addEventListener("click", function () {

    // Hide welcome page
    welcomePage.style.display = "none";

    // Show surprise page
    messagePage.style.display = "block";

    // Scroll to top
    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

});
