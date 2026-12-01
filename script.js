
// Welcome message
window.addEventListener("load", function() {
    console.log("Welcome to Dreamland International School!");
});

// Navigation active effect
document.querySelectorAll("nav a").forEach(function(link) {
    link.addEventListener("click", function() {
        console.log("Opening: " + link.textContent);
    });
});

// Current year in footer
const year = new Date().getFullYear();
console.log("Website Year: " + year);
