console.log("Welcome to Praveena's Portfolio!");

const links = document.querySelectorAll("nav a");

links.forEach(function(link) {
    link.addEventListener("click", function() {
        console.log("You selected: " + link.textContent);
    });
});